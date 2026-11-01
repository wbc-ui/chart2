(function(){"use strict";try{if(typeof document<"u"){var e=document.createElement("style");e.appendChild(document.createTextNode(".wb-chart-container[data-v-93d559ca]{overflow:hidden}")),document.head.appendChild(e)}}catch(t){console.error("vite-plugin-css-injected-by-js",t)}})();
import { h as g, resolveDynamicComponent as C, markRaw as f } from "vue";
import * as m from "echarts";
const w = (e, r) => {
  const t = e.__vccOpts || e;
  for (const [o, s] of r)
    t[o] = s;
  return t;
}, b = 64, v = "wbGeoJsonMap", h = /* @__PURE__ */ new Map(), A = Array.from({ length: b }, (e, r) => `${v}_${r}`);
function u(e) {
  return Array.isArray(e) ? `[${e.map(u).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map((r) => `${JSON.stringify(r)}:${u(e[r])}`).join(",")}}` : JSON.stringify(e);
}
function R(e) {
  let r = 2166136261;
  for (let t = 0; t < e.length; t += 1)
    r ^= e.charCodeAt(t), r = Math.imul(r, 16777619);
  return (r >>> 0).toString(36);
}
function O(e) {
  return R(u(e));
}
function z(e) {
  const r = O(e), t = h.get(r);
  if (t)
    return t.refs += 1, t.lastUsed = Date.now(), t;
  const o = new Set([...h.values()].map((a) => a.name));
  let s = A.find((a) => !o.has(a));
  if (!s) {
    let a = null, i = null;
    for (const [c, l] of h.entries())
      l.refs > 0 || (!i || l.lastUsed < i.lastUsed) && (a = c, i = l);
    if (i)
      s = i.name, h.delete(a);
    else
      return console.warn(`[WBChart] GeoJSON map registry is full (${b} active maps). Clearing chart state instead of registering another global map.`), null;
  }
  const n = {
    key: r,
    name: s,
    refs: 1,
    lastUsed: Date.now()
  };
  return h.set(r, n), m.registerMap(s, e), n;
}
function N(e) {
  const r = h.get(e);
  r && (r.refs = Math.max(r.refs - 1, 0), r.lastUsed = Date.now());
}
function x() {
  h.clear();
}
const j = {
  name: "WBChart",
  inheritAttrs: !1,
  __resetGeoJSONMapRegistryForTests: x,
  emits: [
    "click",
    "dblclick",
    "mousedown",
    "mouseup",
    "mouseover",
    "mouseout",
    "globalout",
    "contextmenu",
    "mousemove",
    "highlight",
    "downplay",
    "selectChanged",
    "legendSelectChanged",
    "legendSelected",
    "legendUnselected",
    "legendSelectAll",
    "legendInverseSelect",
    "legendScroll",
    "dataZoom",
    "dataRangeSelected",
    "graphRoam",
    "geoRoam",
    "treeRoam",
    "sankeyRoam",
    "treeExpandAndCollapse",
    "timelineChanged",
    "timelinePlayChanged",
    "restore",
    "dataViewChanged",
    "magicTypeChanged",
    "geoSelectChanged",
    "geoSelected",
    "geoUnselected",
    "brush",
    "brushEnd",
    "brushSelected",
    "showTip",
    "hideTip",
    "updateAxisPointer",
    "globalCursorTaken",
    "rendered",
    "finished",
    "ready",
    "load",
    "error"
  ],
  // Vue public event → ECharts wire event.
  // ECharts uses all-lowercase names (e.g. 'legendselectchanged'), while the
  // documented Vue API preserves camelCase ('legendSelectChanged'). Events not
  // listed here are forwarded with the same name (identity mapping).
  echartsEventMap: {
    legendSelectChanged: "legendselectchanged",
    selectChanged: "selectchanged",
    legendSelected: "legendselected",
    legendUnselected: "legendunselected",
    legendSelectAll: "legendselectall",
    legendInverseSelect: "legendinverseselect",
    legendScroll: "legendscroll",
    dataZoom: "datazoom",
    dataRangeSelected: "datarangeselected",
    graphRoam: "graphroam",
    geoRoam: "georoam",
    treeRoam: "treeroam",
    sankeyRoam: "sankeyroam",
    treeExpandAndCollapse: "treeexpandandcollapse",
    timelineChanged: "timelinechanged",
    timelinePlayChanged: "timelineplaychanged",
    dataViewChanged: "dataviewchanged",
    magicTypeChanged: "magictypechanged",
    geoSelectChanged: "geoselectchanged",
    geoSelected: "geoselected",
    geoUnselected: "geounselected",
    brushEnd: "brushend",
    brushSelected: "brushselected",
    showTip: "showtip",
    hideTip: "hidetip",
    updateAxisPointer: "updateaxispointer",
    globalCursorTaken: "globalcursortaken"
  },
  props: {
    src: {
      type: [Object, String],
      default: () => ({})
    },
    options: {
      type: Object,
      default: null
    },
    theme: {
      type: [String, Object],
      default: null
    },
    initOptions: { type: Object, default: () => ({}) },
    updateOptions: {
      type: Object,
      default: () => ({ notMerge: !1, lazyUpdate: !1 })
    },
    autoresize: { type: [Boolean, Object], default: !0 },
    loading: { type: Boolean, default: !1 },
    loadingOptions: { type: Object, default: () => ({}) },
    fetchOptions: { type: Object, default: () => ({}) },
    ariaLabel: { type: String, default: null },
    wbcObj: { type: Object, default: () => ({}) }
  },
  data() {
    return {
      chartInstance: null,
      resizeObserver: null,
      loadedSrc: null,
      mapUid: null,
      mapRegistrationKey: null,
      srcGen: 0,
      abortController: null,
      resizeTimer: null,
      sourceLoading: !1
    };
  },
  computed: {
    chartData() {
      return this.loadedSrc && Object.keys(this.loadedSrc).length > 0 ? this.loadedSrc : this.options || {};
    }
  },
  watch: {
    src: {
      handler: "resolveSrc",
      immediate: !0
    },
    chartData: {
      handler() {
        this.updateChart();
      },
      deep: !0
    },
    theme() {
      this.disposeChart(), this.initChart();
    },
    initOptions: {
      handler() {
        this.disposeChart(), this.initChart();
      },
      deep: !0
    },
    loading: "syncLoading",
    loadingOptions: { handler: "syncLoading", deep: !0 },
    autoresize: { handler: "restartResizeObserver", deep: !0 }
  },
  mounted() {
    this.initChart(), this.initResizeObserver();
  },
  beforeUnmount() {
    var e;
    this.srcGen += 1, (e = this.abortController) == null || e.abort(), this.abortController = null, this.releaseGeoJSONMapRegistration(), this.disposeChart(), this.resizeTimer && clearTimeout(this.resizeTimer), this.resizeObserver ? this.resizeObserver.disconnect() : typeof window < "u" && window.removeEventListener("resize", this.handleWindowResize);
  },
  activated() {
    this.$nextTick(() => this.resize());
  },
  methods: {
    escapeHtml(e) {
      return String(e).replace(/[&<>"']/g, (r) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[r]);
    },
    async resolveSrc() {
      var s, n;
      (s = this.abortController) == null || s.abort(), this.abortController = null, this.sourceLoading = !1, this.syncLoading();
      const e = ++this.srcGen, r = () => e !== this.srcGen || this.$.isUnmounted;
      if (!this.src) {
        this.releaseGeoJSONMapRegistration(), this.loadedSrc = null;
        return;
      }
      let t = null, o = !1;
      if (typeof this.src == "object")
        t = this.src;
      else if (typeof this.src == "string")
        if (this.src.startsWith("http") || this.src.startsWith("./") || this.src.startsWith("../") || this.src.startsWith("/")) {
          const a = this.$wbcUi3Options || this.$wbcUi2Options, i = (n = a == null ? void 0 : a.context) == null ? void 0 : n.resolveFile;
          if (i) {
            try {
              if (t = await Promise.resolve(i(this.src)), r()) return;
              o = t !== void 0;
            } catch (c) {
              console.warn(`[WBChart] Failed to resolve "${this.src}" via context.resolveFile:`, c.message || c);
            }
            if (t !== void 0 && (t === null || typeof t != "object" || Array.isArray(t))) {
              console.warn(`[WBChart] context.resolveFile("${this.src}") returned a non-object value (${t === null ? "null" : Array.isArray(t) ? "array" : typeof t}). Ignoring.`), this.releaseGeoJSONMapRegistration(), this.loadedSrc = null;
              return;
            }
          }
          if (!o) {
            const c = typeof AbortController < "u" ? new AbortController() : null;
            this.abortController = c, this.sourceLoading = !0, this.syncLoading();
            try {
              const l = await fetch(this.src, {
                ...this.fetchOptions,
                ...c ? { signal: c.signal } : {}
              });
              if (r()) return;
              if (!l.ok) throw new Error(`Failed to fetch ${this.src}`);
              if (t = await l.json(), r()) return;
              if (typeof t != "object" || t === null || Array.isArray(t)) {
                console.warn(`[WBChart] Fetch "${this.src}" returned a non-object value (${t === null ? "null" : Array.isArray(t) ? "array" : typeof t}). Ignoring.`), this.releaseGeoJSONMapRegistration(), this.loadedSrc = null;
                return;
              }
            } catch (l) {
              if (r() || (l == null ? void 0 : l.name) === "AbortError") return;
              console.warn("[WBChart] Error loading src:", l.message || l), this.$emit("error", l), this.releaseGeoJSONMapRegistration(), this.loadedSrc = null;
              return;
            } finally {
              this.abortController === c && (this.abortController = null), r() || (this.sourceLoading = !1, this.syncLoading());
            }
          }
        } else {
          try {
            t = JSON.parse(this.src);
          } catch {
            console.warn(`[WBChart] Cannot parse src as JSON: "${this.src}". Pass a valid JSON string, a URL, or an object.`), this.releaseGeoJSONMapRegistration(), this.loadedSrc = null;
            return;
          }
          if (typeof t != "object" || t === null || Array.isArray(t)) {
            console.warn(`[WBChart] Parsed inline JSON is a non-object value (${t === null ? "null" : Array.isArray(t) ? "array" : typeof t}). Ignoring.`), this.releaseGeoJSONMapRegistration(), this.loadedSrc = null;
            return;
          }
        }
      if (!r()) {
        if (t === null || typeof t != "object" || Array.isArray(t)) {
          console.warn(`[WBChart] src produced a non-object value (${t === null ? "null" : Array.isArray(t) ? "array" : typeof t}). Ignoring.`), this.releaseGeoJSONMapRegistration(), this.loadedSrc = null;
          return;
        }
        this.isGeoJSON(t) ? this.handleGeoJSON(t) : (this.releaseGeoJSONMapRegistration(), this.loadedSrc = this.normalizeOptions(t)), this.$emit("load", t);
      }
    },
    isGeoJSON(e) {
      return e.type === "FeatureCollection" || e.type === "GeometryCollection";
    },
    normalizeGeoJSON(e) {
      if (e.type === "FeatureCollection") return e;
      if (e.type !== "GeometryCollection") return null;
      const r = Array.isArray(e.geometries) ? e.geometries : [], t = [], o = (s) => {
        if (!(!s || typeof s != "object")) {
          if (s.type === "GeometryCollection") {
            (Array.isArray(s.geometries) ? s.geometries : []).forEach(o);
            return;
          }
          !s.type || !Object.prototype.hasOwnProperty.call(s, "coordinates") || t.push({
            type: "Feature",
            geometry: s,
            properties: e.properties || {}
          });
        }
      };
      return r.forEach(o), t.length === 0 ? (console.warn("[WBChart] GeometryCollection contains no supported geometries. Clearing chart state."), null) : {
        type: "FeatureCollection",
        features: t
      };
    },
    setGeoJSONMapRegistration(e) {
      const r = O(e);
      if (this.mapRegistrationKey === r && this.mapUid)
        return this.mapUid;
      this.releaseGeoJSONMapRegistration();
      const t = z(e);
      return t ? (this.mapRegistrationKey = t.key, this.mapUid = t.name, t.name) : (this.mapRegistrationKey = null, this.mapUid = null, null);
    },
    releaseGeoJSONMapRegistration() {
      this.mapRegistrationKey && (N(this.mapRegistrationKey), this.mapRegistrationKey = null, this.mapUid = null);
    },
    handleGeoJSON(e) {
      const r = this.normalizeGeoJSON(e);
      if (!r) {
        this.releaseGeoJSONMapRegistration(), this.loadedSrc = null;
        return;
      }
      const t = (r.features || []).filter((s) => s && s.geometry);
      if (t.some((s) => s.geometry.type === "Point" || s.geometry.type === "MultiPoint")) {
        this.releaseGeoJSONMapRegistration();
        const s = [];
        t.forEach((n) => {
          const a = n.properties ?? {};
          n.geometry.type === "Point" ? s.push({
            name: a.title || a.name || n.id || "Point",
            value: n.geometry.coordinates.concat([a.mag || a.value || 1])
          }) : n.geometry.type === "MultiPoint" && (n.geometry.coordinates || []).forEach((i) => {
            s.push({
              name: a.title || a.name || n.id || "Point",
              value: i.concat([a.mag || a.value || 1])
            });
          });
        }), this.loadedSrc = {
          backgroundColor: "#404a59",
          title: {
            text: typeof this.src == "string" ? this.src.split("/").pop().split("?")[0] : "Map Data",
            left: "center",
            textStyle: { color: "#fff" }
          },
          tooltip: {
            trigger: "item",
            formatter: (n) => {
              var a;
              return `<b>${this.escapeHtml(n.name)}</b><br/>Val: ${this.escapeHtml(((a = n.value) == null ? void 0 : a[2]) ?? "N/A")}`;
            }
          },
          geo: {
            map: "world",
            roam: !0,
            label: { show: !1 },
            itemStyle: {
              areaColor: "#323c48",
              borderColor: "#111"
            },
            emphasis: {
              itemStyle: { areaColor: "#2a333d" }
            }
          },
          series: [{
            name: "Points",
            type: "scatter",
            coordinateSystem: "geo",
            data: s,
            symbolSize: (n) => Math.max((n[2] || 1) * 3, 5),
            itemStyle: { color: "#ddb926" }
          }]
        };
      } else {
        const s = typeof this.src == "string" ? this.src.split("/").pop().split(".")[0].split("?")[0] : "dynamicMap", n = this.setGeoJSONMapRegistration(r);
        if (!n) {
          this.loadedSrc = null;
          return;
        }
        const a = (i) => (i == null ? void 0 : i.type) !== "map" || i.map && i.map !== s ? i : { ...i, map: n };
        if (!this.options || Object.keys(this.options).length === 0)
          this.loadedSrc = {
            series: [{
              type: "map",
              map: n,
              roam: !0,
              label: { show: !0 }
            }]
          };
        else {
          let i;
          Array.isArray(this.options.series) ? i = this.options.series.map(a) : this.options.series && typeof this.options.series == "object" && (i = a(this.options.series)), this.loadedSrc = { ...this.options, ...i ? { series: i } : {} };
        }
      }
    },
    normalizeOptions(e) {
      if (!e || typeof e != "object") return e;
      if (Array.isArray(e))
        return console.warn("[WBChart] normalizeOptions received an array — expected an object. Ignoring src."), null;
      const r = Object.keys(e);
      if (r.length === 0) return e;
      const t = (i) => typeof i == "number" || typeof i == "string" && i.trim() !== "" && !isNaN(Number(i)) && isFinite(i), o = (i) => i == null || typeof i != "object" && typeof i != "function", s = /* @__PURE__ */ new Set([
        "xAxis",
        "yAxis",
        "series",
        "tooltip",
        "legend",
        "grid",
        "title",
        "color",
        "backgroundColor",
        "textStyle",
        "animation",
        "animationDuration",
        "dataset",
        "dataZoom",
        "toolbox",
        "visualMap",
        "geo",
        "graphic",
        "calendar",
        "timeline",
        "brush",
        "parallel",
        "parallelAxis",
        "singleAxis",
        "radar",
        "polar",
        "angleAxis",
        "radiusAxis",
        "funnel",
        "gauge",
        "treemap",
        "sunburst",
        "boxplot",
        "candlestick",
        "graph",
        "lines",
        "map",
        "scatter",
        "effectScatter",
        "pie",
        "markPoint",
        "markLine",
        "markArea",
        "aria",
        "darkMode",
        "useUTC",
        "stateAnimation",
        "blendMode",
        "hoverLayerThreshold",
        "options",
        "baseOption",
        "media",
        "sr",
        "type",
        "data"
      ]), n = e.type && Array.isArray(e.data);
      if (!e.type && r.every((i) => o(e[i])) && r.some((i) => !t(e[i])) && !r.some((i) => s.has(i)))
        return console.warn("[WBChart] normalizeOptions: invalid shorthand — all values are scalar but none are numeric, and no ECharts top-level key found. Returning null. Pass a full ECharts option object via the `options` prop."), null;
      const a = !e.type && r.length > 0 && r.every((i) => t(e[i]));
      if (!n && !a)
        return e;
      if (a) {
        const c = e, l = r.filter((d) => t(c[d])), S = l.map((d) => Number(c[d]));
        return l.length === 0 ? (console.warn("[WBChart] normalizeOptions: no valid numeric data in shorthand input — returning null. Pass a full ECharts option object via the `options` prop for complex configurations."), null) : {
          tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
          grid: { left: "3%", right: "4%", bottom: "3%", containLabel: !0 },
          xAxis: {
            type: "category",
            data: l,
            axisTick: { alignWithLabel: !0 }
          },
          yAxis: { type: "value" },
          series: [{
            type: "bar",
            data: S,
            itemStyle: { color: "#5470C6" }
          }]
        };
      }
      if (n) {
        const i = {
          tooltip: { trigger: e.type === "pie" ? "item" : "axis" },
          legend: { orient: "vertical", left: "left" },
          series: [{
            type: e.type,
            data: e.data,
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: "rgba(0, 0, 0, 0.5)"
              }
            }
          }]
        };
        return e.type === "pie" ? i.series[0].radius = "50%" : ["bar", "line", "scatter"].includes(e.type) && (i.xAxis = { type: "category" }, i.yAxis = { type: "value" }, i.legend = { top: "0" }), i;
      }
      return e;
    },
    initChart() {
      if (!this.$refs.chartRef) return;
      const e = m.init(this.$refs.chartRef, this.theme, this.initOptions);
      this.chartInstance = f(e);
      const r = this.$options.echartsEventMap || {};
      this.$options.emits && this.$options.emits.filter((t) => !["ready", "load", "error"].includes(t)).forEach((t) => {
        const o = r[t] || t;
        this.chartInstance.on(o, (s) => {
          t === "rendered" && this.applyAccessibleLabel(), this.$emit(t, s);
        });
      }), this.updateChart(), this.syncLoading(), this.$emit("ready", this.chartInstance);
    },
    updateChart() {
      if (this.chartInstance && this.chartData) {
        if (typeof this.chartData != "object" || Array.isArray(this.chartData)) {
          console.warn("[WBChart] updateChart: chartData is not a valid option object — skipping setOption.");
          return;
        }
        this.chartInstance.setOption(this.chartData, this.updateOptions || {}), this.applyAccessibleLabel();
      }
    },
    disposeChart() {
      this.chartInstance && (this.chartInstance.dispose(), this.chartInstance = null);
    },
    initResizeObserver() {
      if (this.autoresize === !1) return;
      const e = () => {
        var t, o;
        this.resize(), typeof this.autoresize == "object" && ((o = (t = this.autoresize).onResize) == null || o.call(t, this.chartInstance));
      }, r = () => {
        const t = typeof this.autoresize == "object" ? Math.max(Number(this.autoresize.throttle) || 0, 0) : 0;
        if (!t) return e();
        this.resizeTimer && clearTimeout(this.resizeTimer), this.resizeTimer = setTimeout(e, t);
      };
      typeof ResizeObserver < "u" ? (this.resizeObserver = f(new ResizeObserver(r)), this.resizeObserver.observe(this.$refs.chartRef || this.$el)) : typeof window < "u" && window.addEventListener("resize", this.handleWindowResize);
    },
    restartResizeObserver() {
      var e;
      (e = this.resizeObserver) == null || e.disconnect(), this.resizeObserver = null, typeof window < "u" && window.removeEventListener("resize", this.handleWindowResize), this.initResizeObserver();
    },
    handleWindowResize() {
      this.resize();
    },
    syncLoading() {
      var e, r, t, o;
      this.chartInstance && (this.loading || this.sourceLoading ? (r = (e = this.chartInstance).showLoading) == null || r.call(e, "default", this.loadingOptions) : (o = (t = this.chartInstance).hideLoading) == null || o.call(t));
    },
    applyAccessibleLabel() {
      var r;
      const e = ((r = this.$attrs) == null ? void 0 : r["aria-label"]) || this.ariaLabel;
      e && this.$refs.chartRef && this.$refs.chartRef.setAttribute("aria-label", e);
    },
    getChartInstance() {
      return this.chartInstance;
    },
    setOption(e, r = this.updateOptions || {}) {
      var t;
      (t = this.chartInstance) == null || t.setOption(e, r);
    },
    getOption() {
      var e;
      return (e = this.chartInstance) == null ? void 0 : e.getOption();
    },
    resize(e) {
      var r;
      (r = this.chartInstance) == null || r.resize(e);
    },
    clear() {
      var e;
      (e = this.chartInstance) == null || e.clear();
    },
    dispatchAction(e) {
      var r;
      (r = this.chartInstance) == null || r.dispatchAction(e);
    },
    showLoading(e = "default", r = this.loadingOptions) {
      var t;
      (t = this.chartInstance) == null || t.showLoading(e, r);
    },
    hideLoading() {
      var e;
      (e = this.chartInstance) == null || e.hideLoading();
    }
  },
  render() {
    const e = Object.fromEntries(
      Object.entries(this.$attrs || {}).filter(([s]) => !/^on[A-Z]/.test(s))
    );
    let r = g("div", {
      ...e,
      ref: "chartRef",
      class: ["wb-chart-container", e.class],
      style: [{ width: "100%", height: "100%", minHeight: "350px" }, e.style],
      role: e.role || "img",
      "aria-label": e["aria-label"] || this.ariaLabel || "Interactive data chart"
    });
    const t = C("WBC");
    if (typeof t == "string")
      return r;
    const o = {
      default_main: r,
      ...this.wbcObj || {}
    };
    return g(t, {
      item: {
        comp: "div",
        options: {
          html: o
        }
      }
    });
  }
}, p = /* @__PURE__ */ w(j, [["__scopeId", "data-v-93d559ca"]]), y = /* @__PURE__ */ new WeakSet(), M = function(e, r = {}) {
  var s, n, a;
  if (!e || typeof e.component != "function" || !((s = e.config) != null && s.globalProperties))
    throw new TypeError("[WBChart] install() expects a valid Vue application instance.");
  if (y.has(e)) return;
  y.add(e), e.config.globalProperties.$wbcChartOptions = r;
  const t = (a = (n = e._context) == null ? void 0 : n.components) == null ? void 0 : a.WBC;
  let o = p;
  if (t) {
    const i = t.methods || {};
    o = Object.create(p), o.methods = {
      ...i,
      ...p.methods || {}
    };
  }
  e.component("WBChart", o);
}, J = {
  install: M
};
export {
  p as WBChart,
  J as default,
  M as install
};
//# sourceMappingURL=chart3.es.js.map
