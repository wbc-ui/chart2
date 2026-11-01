<p align="center">
  <strong>WBChart · Source-first Apache ECharts for Vue 3</strong><br/>
  <em>Objects, remote JSON and GeoJSON in. Responsive charts out. The complete ECharts option API remains available.</em>
</p>

<p align="center">
<a href="https://www.npmjs.com/package/@wbc-ui/chart/v/3.0.0-rc.1"><img src="https://img.shields.io/badge/npm-3.0.0--rc.1-1976D2" alt="npm version"></a>
<img src="https://img.shields.io/badge/license-MIT-blue" alt="license">
<img src="https://img.shields.io/badge/vue-3.5%2B-42b883" alt="vue">
<a href="https://chart.wbc-ui.com"><img src="https://img.shields.io/badge/docs-Interactive_Lab-0F766E" alt="documentation"></a>
</p>

---

> **Release candidate:** `3.0.0-rc.1` is ready for public evaluation. Review
> the [release gates](https://chart.wbc-ui.com/release/readiness) before adopting
> it as an unreviewed production dependency.

WBChart is a source-first Apache ECharts component for Vue 3 that turns objects,
remote JSON and GeoJSON into responsive charts while preserving the complete
ECharts option API. It works as a standalone Vue component. Optional
`@wbc-ui/core` integration adds declarative layout composition later, without
changing the first-use path.

## Quick start

```bash
npm install @wbc-ui/chart echarts vue
```

```js
import { createApp } from 'vue';
import WBChart from '@wbc-ui/chart';
import App from './App.vue';

createApp(App).use(WBChart).mount('#app');
```

```vue
<WBChart :src="{ Mon: 120, Tue: 200, Wed: 150 }" />
```

That is the complete first chart: no axis or series scaffolding is required.

**Next:** [Interactive Lab](https://chart.wbc-ui.com/demo/lab) ·
[Examples](https://chart.wbc-ui.com/demo/cases) ·
[API](https://chart.wbc-ui.com/api) ·
[Migration](https://chart.wbc-ui.com/release/migration)

## Why WBChart?

### Start with plain data

```vue
<WBChart :src="{ Mon: 120, Tue: 200, Wed: 150 }" />
```

WBChart resolves a sensible chart. No axis wiring or series scaffolding.

### Point it at a file or a URL

```vue
<WBChart src="./sales.json" />
<WBChart src="https://api.example.com/metrics" />
```

`src` accepts an object, a JSON string, a GeoJSON object, or a URL to fetch — resolution happens inside the component.

### Or hand it a full ECharts config when you need control

```vue
<WBChart :options="{
  title: { text: 'Sales Overview' },
  xAxis: { type: 'category', data: ['Mon','Tue','Wed','Thu','Fri'] },
  yAxis: { type: 'value' },
  series: [{ type: 'bar', data: [120, 200, 150, 80, 70] }]
}" />
```

`options` is passed through to **Apache ECharts** unchanged. Nothing is abstracted away from you.

## Choose it deliberately

| Choose | When it fits best |
|---|---|
| **WBChart** | Remote JSON, GeoJSON, source-first defaults, full ECharts options, or optional WBC composition matter |
| **Vue ECharts** | Modular ECharts imports, mature smart-update behavior, and the largest Vue/ECharts wrapper ecosystem are the priority |
| **vue-chartjs** | The application needs conventional lightweight Chart.js charts and typed chart components |
| **Direct ECharts** | The application deliberately owns initialization, updates, resizing, loading, and disposal |

WBChart is not positioned as a universal replacement. It is designed for
Vue applications that want both low-friction data sources and an unrestricted
ECharts escape hatch.

---

## What is WBChart?

A source-first **Vue 3 plugin**, distributed as `@wbc-ui/chart`, that registers
one component, **`<WBChart>`**, wrapping **Apache ECharts**. WBChart works
standalone and gains WBC layout composition when `@wbc-ui/core` is present.

| Piece | Role |
|---|---|
| `<WBChart :src="…">` | Data in — chart out |
| `<WBChart :options="…">` | Full ECharts option object, passed straight through |
| `theme` | ECharts theme name or theme definition object |
| Resize observer | The chart re-fits its container automatically |

The instance is created on mount, disposed on unmount, and re-initialised when `theme` changes — so it does not leak canvases across route changes.

---

## Usage Examples

### Level 1 — Key-value → chart

```html
<WBChart :src="{ Mon: 120, Tue: 200, Wed: 150, Thu: 80, Fri: 70 }" />
```

### Level 2 — A full ECharts config

```html
<WBChart
  :options="{
    tooltip: {},
    xAxis: { type: 'category', data: ['A','B','C'] },
    yAxis: { type: 'value' },
    series: [{ type: 'line', data: [5, 20, 36], smooth: true }]
  }"
  theme="dark"
/>
```

### Level 3 — Inside a WBC tree, styled

```javascript
{
  comp: 'VCard',
  options: { props: { elevation: 2 }, class: 'pa-4' },
  items: [
    'h3__Quarterly revenue',
    { comp: 'WBChart', options: { props: { src: './revenue.json' } } }
  ]
}
```

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `src` | Object \| String | `{}` | Data source — object, JSON string, GeoJSON object, or a URL to fetch. |
| `options` | Object | `null` | ECharts option configuration, passed through unmodified. |
| `theme` | String \| Object | `null` | ECharts theme name or theme definition. Changing it re-initialises the chart. |
| `initOptions` | Object | `{}` | Initialization options such as `renderer: 'svg'`. |
| `updateOptions` | Object | merge | Options forwarded to `setOption`. |
| `autoresize` | Boolean \| Object | `true` | Resize observation with optional throttle and callback. |
| `loading` | Boolean | `false` | Controls the ECharts loading overlay. |
| `loadingOptions` | Object | `{}` | Loading-effect customization. |
| `fetchOptions` | Object | `{}` | Request options for URL sources. |
| `ariaLabel` | String | `null` | Explicit accessible chart name; the container otherwise receives a safe fallback. |
| `wbcObj` | Object | `{}` | WBC composition merged after the built-in `default_main` chart slot. Extra keys decorate it; `default_main` replaces it. |

### Compose the chart with `wbcObj`

When `@wbc-ui/core` is registered before WBChart, `wbcObj` can render WBC
content around the ECharts container:

```vue
<WBChart
  :src="{ Jan: 120, Feb: 180, Mar: 155 }"
  :wbc-obj="{
    default_0: '<~VCard,pa-5 bg-blue-lighten-5>',
    default_1: 'h3__Revenue overview|text-primary',
    default_z: 'p__The chart is the default_main item.|text-caption'
  }"
/>
```

WBChart builds `{ default_main: chartVNode, ...wbcObj }`. Therefore an explicit
`wbcObj.default_main` intentionally replaces the chart with any WBC-renderable
string, descriptor, array, or component. In replacement mode ECharts is not
initialized and `getChartInstance()` returns `null`. Without WBC Core, WBChart
uses its standalone chart path and ignores `wbcObj`.

> **GeoJSON point data and the `world` map:** When `src` is a GeoJSON FeatureCollection containing Point features, the component renders a scatter series on a `geo` chart with `map: 'world'`. ECharts does not bundle map data — the host application must register the map before mounting the component:
> ```js
> import * as echarts from 'echarts';
> import worldGeoJSON from './assets/world.json';
> echarts.registerMap('world', worldGeoJSON);
> ```
> Without this, the geo background will render empty.

---

## Installation

### Prerequisites

- **Node.js** ≥ 18
- **Vue 3.5+** and **Apache ECharts 6.1+** — peer dependencies

### npm

```bash
npm install @wbc-ui/chart echarts

# Vue is also a peer dependency
npm install vue@^3.5.0
```

### Yarn / pnpm

```bash
yarn add @wbc-ui/chart echarts vue@^3.5.0
pnpm add @wbc-ui/chart echarts vue@^3.5.0
```

### Peer dependencies

| Package | Required? | Notes |
|---|---|---|
| `@wbc-ui/core` (`^3.0.0-rc.1`) | optional | Enables `wbcObj` composition and WBC-aware local-file resolution. |
| `echarts` (`^6.1.0`) | **required** | Visualization engine controlled by the host. |
| `vue` (`^3.5.0`) | **required** | Vue 3 runtime. |

Externalized, not bundled: `echarts` — a UMD consumer must provide a global `echarts`.

### Vue 3 plugin registration

```javascript
import { createApp } from 'vue';
import WBChart from '@wbc-ui/chart';
import App from './App.vue';

const app = createApp(App);
app.use(WBChart);
app.mount('#app');
```

`install` is idempotent per app.

For WBC layouts, install `@wbc-ui/core` and call `app.use(WBCCore)` before
`app.use(WBChart)`.

### Named imports

```javascript
import { WBChart } from '@wbc-ui/chart';
```

### Troubleshooting common install errors

| Symptom | Cause | Fix |
|---|---|---|
| `<WBChart>` renders as an unknown element | Plugin not installed on this app | Call `app.use(WBChart)`. |
| Chart doesn't resize with the window | The observed element was replaced after mount | Re-key the component so it remounts with its new container. |
| Data loads but nothing draws | `src` resolved to a shape the resolver can't map | Pass an explicit `options` object instead. |

---

## ⚡ The Component Under the Hood

- Registers exactly one component: **`WBChart`**
- Inherits `WBC.methods` from the installed core component when present
- Creates the ECharts instance on **mount**, disposes it on **unmount**
- A **ResizeObserver** keeps the chart fitted to its container
- Changing `theme` disposes and re-initialises — themes are baked at instance creation in ECharts

---

## 🌐 Ecosystem

| Package | What it adds |
|---|---|
| `@wbc-ui/core` | Optional declarative WBC layout composition |
| `@wbc-ui/code` | Code editor + Prism highlighting |
| `@wbc-ui/latex` | KaTeX math rendering |
| `@wbc-ui/mermaid` | Diagram-as-code rendering |
| `@wbc-ui/alert` | Floating debug / alert panel |
| `@wbc-ui/dataviewer` | JSON / data-table explorer |

---

## Build artifacts

| Field | Path |
|---|---|
| `module` (ESM) | `dist/chart3.es.js` |
| `main` (UMD/CJS) | `dist/chart3.umd.cjs` |

Published files: `dist/`, declarations, release notes, `README.md`, and `LICENSE`.

---

## Exports

| Export | Kind | Purpose |
|---|---|---|
| `WBChart` | component | The ECharts rendering component. |

Default export: `{ install }`.

---

## 🛡️ B1 non-regression guard

A test in `src/tests/B1_guard.test.js` walks every source file and fails on any **bare `h('Capitalized')` call** — the Vue 3 inert-element trap:

```javascript
h('WBC', { ... })       // emit <wbc>, component never mounts — BUG
h(resolveDynamicComponent('WBC'), { ... })  // correct
```

The guard runs as part of `npm test` (vitest). The allow-list is EMPTY — wb-chart's sole B1 site (WBChart.vue:350) was live and is now fixed. Any new bare `h('Capitalized')` call in this package is a regression. If a future change needs one, **add an entry to `ALLOW_LIST` in the test file with the reason inline.**

## Documentation

Visit [chart.wbc-ui.com](https://chart.wbc-ui.com) for the Vue 3 documentation,
live demos, usage cases, and the Interactive Lab.

- [Interactive Lab safety](https://chart.wbc-ui.com/guide/lab-safety)
- [Release readiness](https://chart.wbc-ui.com/release/readiness)
- [Issues and feedback](https://github.com/wbc-ui/chart/issues)

## 📄 License

MIT © [Wissem Boughamoura](https://github.com/wissemb11) · [wi-bg.com](https://www.wi-bg.com) · [wbc-ui.com](https://wbc-ui.com)
