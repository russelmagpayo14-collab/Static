# WebOS isolated Linux runtime — architecture notes

## Status

This document defines the next-stage architecture. **A real Linux runtime is not implemented in WebOS 0.10.** The current Terminal remains a JavaScript simulation backed by the browser's virtual filesystem.

A static site cannot safely create Linux processes or expose a host shell. Do not implement a command endpoint that passes arbitrary user input to a host shell.

## Target architecture

```text
WebOS browser UI
  ├── desktop, windows, Files, Settings
  └── Terminal UI
        │ authenticated WebSocket / HTTPS
        ▼
Runtime gateway
  ├── authentication and session authorization
  ├── rate limits and session lifecycle
  ├── resource quotas and audit events
  └── runtime adapter
        │
        ▼
Ephemeral isolated Linux container
  ├── unprivileged user
  ├── PTY-backed shell
  ├── per-session writable workspace
  └── enforced CPU, memory, process, disk and time limits
```

## Security requirements

- Run each user session in an isolated container or microVM; never on the web server host.
- Run as a non-root user and do not mount the host filesystem, Docker socket, or sensitive host paths.
- Apply seccomp plus the host's mandatory access-control profile (for example, AppArmor or SELinux).
- Enforce CPU, memory, process-count, storage, network-egress, and session-duration limits.
- Use short-lived credentials, authenticated WebSocket upgrades, origin checks, and per-user authorization.
- Keep session data in a dedicated quota-limited volume. Define retention and deletion behavior explicitly.
- Destroy idle or expired compute sessions and record security-relevant lifecycle events.
- Do not expose a generic unauthenticated endpoint that accepts shell commands.

## Frontend integration contract

The desktop should depend on a small runtime adapter rather than directly invoking a shell:

- `mode`: `simulated` or `remote`
- `createSession()`: create or resume an authorized session
- `connect(sessionId)`: attach a terminal stream
- `write(data)`: send terminal input to the PTY
- `resize(columns, rows)`: update PTY dimensions
- `closeSession(sessionId)`: terminate the session

The existing simulated Terminal remains the default and must continue to work when no runtime service is configured. Remote mode should only be enabled after the gateway, container isolation, authentication, quotas, and cleanup have been deployed and tested.

## Deployment boundary

GitHub Pages, InfinityFree-style static hosting, and a static Vercel deployment can serve the WebOS frontend, but they do not provide the isolated long-running Linux container required by this design. The runtime must be deployed as a separate service on infrastructure that supports isolated containers or microVMs and persistent terminal sessions.

## Acceptance criteria for a real-Linux milestone

1. A user can create and terminate an isolated session.
2. Terminal input and output stream through a PTY-backed authenticated connection.
3. Session filesystem persistence and deletion follow documented retention rules.
4. Resource limits, network restrictions, and container isolation are verified.
5. One user's session cannot inspect or affect another user's session or the host.
6. Disconnects, idle timeouts, expired credentials, and service failures are handled safely.
7. The simulated Terminal remains available as a fallback.
