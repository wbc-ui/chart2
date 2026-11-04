# Compatibility

| Dependency or platform | Supported version |
|---|---|
| Node.js | 18 or later for build tooling |
| Vue | 3.5 or later |
| Apache ECharts | 6.1 or compatible 6.x |
| `@wbc-ui/core` | Optional, `3.0.0-rc.3` or compatible 3.x |
| Browsers | Current Chromium, Firefox, and Safari releases |

The component initializes ECharts only after Vue mounts it in a browser. SSR can
render the container, but the chart itself is client-side. Consumers remain
responsible for registering optional ECharts maps and modules used by their
configuration.

