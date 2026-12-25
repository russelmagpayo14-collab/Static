import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../js/filesystem.js", import.meta.url), "utf8");

function boot(initial = {}) {
  const data = new Map(Object.entries(initial));
  const localStorage = {
    getItem(key) { return data.has(key) ? data.get(key) : null; },
    setItem(key, value) { data.set(key, String(value)); }
  };
  const window = {};
  runInNewContext(source, { window, localStorage });
  return { fs: window.WFS, data };
}

test("starts with the guest home directory", () => {
  const { fs } = boot();
  assert.equal(fs.isDir("/home/guest"), true);
});

test("preserves files saved by the previous v2 storage namespace", () => {
  const { fs } = boot({
    "webos.v2.files": JSON.stringify({ "/home/guest/kept.txt": "keep me" }),
    "webos.v2.dirs": JSON.stringify(["/", "/home", "/home/guest"])
  });
  assert.equal(fs.read("/home/guest/kept.txt"), "keep me");
});

test("creates, copies, moves, and reads files", () => {
  const { fs } = boot();
  fs.mkdir("/home/guest/work");
  fs.write("/home/guest/work/note.txt", "hello");
  fs.copy("/home/guest/work/note.txt", "/home/guest/work/copy.txt");
  fs.move("/home/guest/work/copy.txt", "/home/guest/copy.txt");
  assert.equal(fs.read("/home/guest/copy.txt"), "hello");
  assert.equal(fs.exists("/home/guest/work/copy.txt"), false);
});

test("reports UTF-8 file size and file metadata", () => {
  const { fs } = boot();
  fs.write("/home/guest/unicode.txt", "你好");
  assert.deepEqual(
    { type: fs.info("/home/guest/unicode.txt").type, size: fs.info("/home/guest/unicode.txt").size },
    { type: "Text file", size: 6 }
  );
});

test("moves a deleted file to Trash and restores it", () => {
  const { fs } = boot();
  fs.write("/home/guest/deleted.txt", "recoverable");
  fs.trash("/home/guest/deleted.txt");
  const [item] = fs.listTrash();
  assert.equal(item.path, "/home/guest/deleted.txt");
  fs.restoreTrash(item.id);
  assert.equal(fs.read("/home/guest/deleted.txt"), "recoverable");
  assert.equal(fs.listTrash().length, 0);
});

test("restores a trashed directory and its nested files", () => {
  const { fs } = boot();
  fs.mkdir("/home/guest/folder/subfolder");
  fs.write("/home/guest/folder/subfolder/file.txt", "nested");
  fs.trash("/home/guest/folder");
  const [item] = fs.listTrash();
  assert.equal(item.isDirectory, true);
  fs.restoreTrash(item.id);
  assert.equal(fs.read("/home/guest/folder/subfolder/file.txt"), "nested");
});

test("restore conflicts do not partially mutate the filesystem", () => {
  const { fs } = boot();
  fs.mkdir("/home/guest/folder/subfolder");
  fs.write("/home/guest/folder/subfolder/file.txt", "nested");
  fs.trash("/home/guest/folder");
  const [item] = fs.listTrash();
  fs.mkdir("/home/guest/folder");
  const before = Array.from(fs.dirs);
  assert.throws(() => fs.restoreTrash(item.id), /already exists|overwrite/);
  assert.deepEqual(Array.from(fs.dirs), before);
});

test("rejects moving or copying a directory into itself", () => {
  const { fs } = boot();
  fs.mkdir("/home/guest/folder");
  assert.throws(() => fs.move("/home/guest/folder", "/home/guest/folder/child"), /itself/);
  assert.throws(() => fs.copy("/home/guest/folder", "/home/guest/folder/child"), /itself/);
});

test("empty Trash permanently removes its entries", () => {
  const { fs } = boot();
  fs.write("/home/guest/deleted.txt", "gone");
  fs.trash("/home/guest/deleted.txt");
  fs.emptyTrash();
  assert.equal(fs.listTrash().length, 0);
});
