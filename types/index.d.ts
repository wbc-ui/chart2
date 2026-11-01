import {
  DefineComponent,
  Plugin,
  type MethodOptions,
  type ComponentOptionsMixin,
} from 'vue';
import type {
  EChartsInitOpts,
  EChartsOption,
  EChartsType,
  ResizeOpts,
  SetOptionOpts,
} from 'echarts';

export interface WBChartAutoResizeOptions {
  throttle?: number;
  onResize?: (chart: EChartsType | null) => void;
}

export interface WBChartProps {
  /** Chart data source — an ECharts option object, a JSON string, or a URL. */
  src?: Record<string, unknown> | string;
  /** ECharts option object (used when `src` is not provided). */
  options?: EChartsOption | null;
  /** ECharts theme name or theme object. */
  theme?: string | object | null;
  /** Options passed to echarts.init(). */
  initOptions?: EChartsInitOpts;
  /** Options passed to chart.setOption(). */
  updateOptions?: SetOptionOpts;
  /** Observe the chart container and resize automatically. */
  autoresize?: boolean | WBChartAutoResizeOptions;
  /** Display the ECharts loading overlay. */
  loading?: boolean;
  /** Options passed to the default ECharts loading effect. */
  loadingOptions?: Record<string, unknown>;
  /** RequestInit options used when src is a URL. */
  fetchOptions?: RequestInit;
  /** Accessible name applied to the chart container. */
  ariaLabel?: string | null;
  /**
   * WBC composition object. Additional keys render around the built-in
   * `default_main` chart; supplying `default_main` replaces the chart slot.
   * Effective only when WBC Core is registered.
   */
  wbcObj?: Record<string, unknown>;
}

export interface WBChartEmits {
  click: [params: unknown];
  dblclick: [params: unknown];
  contextmenu: [params: unknown];
  mousedown: [params: unknown];
  mouseup: [params: unknown];
  mouseover: [params: unknown];
  mouseout: [params: unknown];
  mousemove: [params: unknown];
  globalout: [params: unknown];
  highlight: [params: unknown];
  downplay: [params: unknown];
  selectChanged: [params: unknown];
  legendSelected: [params: unknown];
  legendUnselected: [params: unknown];
  legendSelectAll: [params: unknown];
  legendInverseSelect: [params: unknown];
  legendScroll: [params: unknown];
  dataZoom: [params: unknown];
  dataRangeSelected: [params: unknown];
  graphRoam: [params: unknown];
  geoRoam: [params: unknown];
  treeRoam: [params: unknown];
  sankeyRoam: [params: unknown];
  treeExpandAndCollapse: [params: unknown];
  timelineChanged: [params: unknown];
  timelinePlayChanged: [params: unknown];
  restore: [params: unknown];
  dataViewChanged: [params: unknown];
  magicTypeChanged: [params: unknown];
  geoSelectChanged: [params: unknown];
  geoSelected: [params: unknown];
  geoUnselected: [params: unknown];
  brush: [params: unknown];
  brushEnd: [params: unknown];
  brushSelected: [params: unknown];
  showTip: [params: unknown];
  hideTip: [params: unknown];
  updateAxisPointer: [params: unknown];
  globalCursorTaken: [params: unknown];
  rendered: [params: unknown];
  finished: [params: unknown];
  legendSelectChanged: [params: unknown];
  ready: [chart: EChartsType];
  load: [source: Record<string, unknown>];
  error: [error: unknown];
}

export interface WBChartExposed {
  readonly chartInstance: EChartsType | null;
  getChartInstance(): EChartsType | null;
  setOption(option: EChartsOption, updateOptions?: SetOptionOpts): void;
  getOption(): EChartsOption | undefined;
  resize(options?: ResizeOpts): void;
  clear(): void;
  dispatchAction(action: Record<string, unknown>): void;
  showLoading(type?: string, options?: Record<string, unknown>): void;
  hideLoading(): void;
}

export declare const WBChart: DefineComponent<
  WBChartProps,
  WBChartExposed,
  {},
  {},
  MethodOptions,
  ComponentOptionsMixin,
  ComponentOptionsMixin,
  WBChartEmits
>;

export declare function install(app: import('vue').App, options?: Record<string, unknown>): void;

declare module '@vue/runtime-core' {
  export interface GlobalComponents {
    WBChart: typeof WBChart;
  }
}

declare const plugin: Plugin;
export default plugin;
