# Migration to 3.x

## Vue 3

Register the plugin on a Vue application:

```js
import WBChart from '@wbc-ui/chart';

app.use(WBChart);
```

`@wbc-ui/core` is optional. Register it first only when WBC layout composition
is required.

## Update behavior

Updates now use merge semantics by default. Use `updateOptions` when a chart
requires replacement behavior:

```vue
<WBChart :options="options" :update-options="{ notMerge: true }" />
```

## Events

Use idiomatic Vue camel-case listener props or kebab-case template listeners:

```vue
<WBChart @legend-select-changed="onLegend" @data-zoom="onZoom" />
```

## Instance access

Use a template ref and call `getChartInstance()`, `setOption()`, `resize()`,
`clear()`, `getOption()`, or `dispatchAction()`.

