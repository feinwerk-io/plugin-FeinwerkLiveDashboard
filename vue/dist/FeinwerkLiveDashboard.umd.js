(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory(require("CoreHome"), require("vue"));
	else if(typeof define === 'function' && define.amd)
		define(["CoreHome", ], factory);
	else if(typeof exports === 'object')
		exports["FeinwerkLiveDashboard"] = factory(require("CoreHome"), require("vue"));
	else
		root["FeinwerkLiveDashboard"] = factory(root["CoreHome"], root["Vue"]);
})((typeof self !== 'undefined' ? self : this), function(__WEBPACK_EXTERNAL_MODULE__19dc__, __WEBPACK_EXTERNAL_MODULE__8bbf__) {
return /******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "plugins/FeinwerkLiveDashboard/vue/dist/";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = "fae3");
/******/ })
/************************************************************************/
/******/ ({

/***/ "19dc":
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE__19dc__;

/***/ }),

/***/ "8bbf":
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE__8bbf__;

/***/ }),

/***/ "fae3":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, "LiveBoard", function() { return /* reexport */ LiveBoard; });

// CONCATENATED MODULE: ./node_modules/@vue/cli-service/lib/commands/build/setPublicPath.js
// This file is imported into lib/wc client bundles.

if (typeof window !== 'undefined') {
  var currentScript = window.document.currentScript
  if (false) { var getCurrentScript; }

  var src = currentScript && currentScript.src.match(/(.+\/)[^/]+\.js(\?.*)?$/)
  if (src) {
    __webpack_require__.p = src[1] // eslint-disable-line
  }
}

// Indicate to webpack that this file can be concatenated
/* harmony default export */ var setPublicPath = (null);

// EXTERNAL MODULE: external {"commonjs":"vue","commonjs2":"vue","root":"Vue"}
var external_commonjs_vue_commonjs2_vue_root_Vue_ = __webpack_require__("8bbf");

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkLiveDashboard/vue/src/LiveBoard.vue?vue&type=template&id=1d43e8e4

const _hoisted_1 = {
  class: "fwld-board__bar"
};
const _hoisted_2 = {
  key: 0,
  class: "fwld-board__site"
};
const _hoisted_3 = {
  class: "fwld-board__state"
};
const _hoisted_4 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "fwld-status__dot",
  "aria-hidden": "true"
}, null, -1);
const _hoisted_5 = ["title", "aria-hidden"];
const _hoisted_6 = {
  key: 0,
  class: "fwld-visually-hidden"
};
const _hoisted_7 = {
  class: "fwld-visually-hidden",
  role: "status"
};
const _hoisted_8 = ["title"];
const _hoisted_9 = {
  key: 1,
  class: "fwld-status__segment"
};
const _hoisted_10 = {
  key: 1,
  class: "fwld-board__notice"
};
const _hoisted_11 = {
  class: "fwld-board__tools"
};
const _hoisted_12 = {
  key: 0,
  class: "fwld-board__window"
};
const _hoisted_13 = {
  key: 0,
  class: "fwld-board__window-label"
};
const _hoisted_14 = ["aria-pressed", "aria-label", "title"];
const _hoisted_15 = {
  width: "16",
  height: "16",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "aria-hidden": "true"
};
const _hoisted_16 = {
  key: 0,
  d: "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"
};
const _hoisted_17 = {
  key: 1,
  d: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"
};
const _hoisted_18 = {
  key: 0,
  class: "fwld-board__warning"
};
const _hoisted_19 = {
  key: 1,
  class: "fwld-board__quiet"
};
const _hoisted_20 = ["href"];
const _hoisted_21 = {
  ref: "grid",
  class: "fwld-grid"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  var _ctx$state$data;
  const _component_SegmentedSwitch = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SegmentedSwitch");
  const _component_PulseStrip = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PulseStrip");
  const _component_LiveLog = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("LiveLog");
  const _component_LiveMap = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("LiveMap");
  const _component_TopList = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("TopList");
  const _component_GoalsPanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("GoalsPanel");
  const _component_FeedbackBar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FeedbackBar");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwld-board", {
      'fwld-board--fullscreen': _ctx.fullscreen,
      'fwld-board--part': _ctx.variant !== 'full',
      'fwld-board--map': _ctx.variant === 'map',
      'fwld-board--in-widget': _ctx.inWidget,
      'fwld-board--slim': _ctx.slim,
      'fwld-board--tight': _ctx.boardWidth > 0 && _ctx.boardWidth < 300
    }])
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("header", _hoisted_1, [_ctx.fullscreen ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("h2", _hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.siteName), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwld-status", `fwld-status--${_ctx.status.kind}`])
  }, [_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    class: "fwld-status__text",
    title: _ctx.shortStatus ? _ctx.statusText : undefined,
    "aria-hidden": _ctx.shortStatus ? 'true' : undefined
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.shownStatus), 9, _hoisted_5), _ctx.shortStatus ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", _hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.statusText), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.announced), 1), _ctx.status.kind === 'offline' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 1,
    type: "button",
    class: "fwld-status__retry",
    onClick: _cache[0] || (_cache[0] = (...args) => _ctx.retry && _ctx.retry(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Retry')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2), _ctx.techText ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 0,
    class: "fwld-status__tech",
    title: _ctx.tr('TechHelp')
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.techText), 9, _hoisted_8)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.segmentText ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_9, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.segmentText), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.status.reduced ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", _hoisted_10, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ReducedDetail')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_11, [_ctx.show.windowSwitch ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_12, [!_ctx.inWidget ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", _hoisted_13, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ListWindow')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SegmentedSwitch, {
    "model-value": _ctx.shownWindow,
    options: _ctx.windowOptions,
    label: _ctx.tr('ListWindow'),
    "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.listWindow = $event)
  }, null, 8, ["model-value", "options", "label"])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.canFullscreen && _ctx.show.fullscreen ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 1,
    type: "button",
    class: "fwld-board__fullscreen",
    "aria-pressed": _ctx.fullscreen ? 'true' : 'false',
    "aria-label": _ctx.fullscreen ? _ctx.tr('ExitFullScreen') : _ctx.tr('FullScreen'),
    title: _ctx.fullscreen ? _ctx.tr('ExitFullScreen') : _ctx.tr('FullScreen'),
    onClick: _cache[2] || (_cache[2] = (...args) => _ctx.toggleFullscreen && _ctx.toggleFullscreen(...args))
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("svg", _hoisted_15, [_ctx.fullscreen ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("path", _hoisted_16)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("path", _hoisted_17))]))], 8, _hoisted_14)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])]), _ctx.status.kind === 'stale' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_18, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Stale')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.quiet ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_19, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('QuietBoard', 60)) + " ", 1), _ctx.trackingCodeUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 0,
    href: _ctx.trackingCodeUrl
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('QuietBoardCheck')), 9, _hoisted_20)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.show.pulse ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_PulseStrip, {
    key: 2,
    "active-now": _ctx.fast.activeNow || 0,
    "active-label": _ctx.tr('ActiveNow'),
    "active-help": _ctx.tr('ActiveNowHelp', _ctx.activeMinutes),
    bars: _ctx.sparkBars,
    "bar-titles": _ctx.sparkTitles,
    "scale-top": _ctx.number(_ctx.sparkTop),
    "time-labels": _ctx.sparkTimeLabels,
    "spark-label": _ctx.tr('VisitsPerMinute', _ctx.sparkMinutes),
    "spark-summary": _ctx.sparkSummary,
    groups: _ctx.kpiGroups,
    "band-width": _ctx.bandWidth,
    "estimated-text": _ctx.tr('EstimatedSample'),
    loading: _ctx.waitingFast,
    minutes: _ctx.sparkBarMinutes,
    markable: _ctx.markable,
    marked: _ctx.mark ? _ctx.mark.minute : 0,
    "mark-text": _ctx.markText,
    "mark-hint": _ctx.tr('MarkHint'),
    "mark-set": _ctx.inWidget ? '' : _ctx.tr('MarkSet'),
    "mark-remove": _ctx.tr('MarkRemove'),
    onMark: _ctx.onMark
  }, null, 8, ["active-now", "active-label", "active-help", "bars", "bar-titles", "scale-top", "time-labels", "spark-label", "spark-summary", "groups", "band-width", "estimated-text", "loading", "minutes", "markable", "marked", "mark-text", "mark-hint", "mark-set", "mark-remove", "onMark"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_21, [_ctx.show.log && (_ctx.fast.newestVisits || _ctx.logHidden || _ctx.waitingFast) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_LiveLog, {
    key: 0,
    style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({
      gridColumn: _ctx.variant === 'visits' ? '1 / -1' : `span ${_ctx.logColumns}`
    }),
    title: _ctx.tr('LiveLog'),
    rows: _ctx.fast.newestVisits ? _ctx.logRows : [],
    heads: _ctx.logHeads,
    icons: ((_ctx$state$data = _ctx.state.data) === null || _ctx$state$data === void 0 ? void 0 : _ctx$state$data.logIcons) || [],
    "empty-text": _ctx.logHidden || _ctx.tr('LogEmpty'),
    loading: _ctx.waitingFast
  }, null, 8, ["style", "title", "rows", "heads", "icons", "empty-text", "loading"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.show.map && _ctx.worldMap ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_LiveMap, {
    key: 1,
    style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({
      gridColumn: `span ${_ctx.mapColumns}`
    }),
    title: _ctx.tr('Map'),
    "window-label": _ctx.windowLabel,
    url: _ctx.worldMap,
    country: _ctx.mapCountry,
    countries: _ctx.mapCountries,
    regions: _ctx.mapRegions,
    cities: _ctx.mapCities,
    texts: _ctx.mapTexts,
    estimated: (_ctx.lists.kVisits || 1) > 1,
    reduced: _ctx.lists.places === false ? _ctx.tr('ReducedDetail') : '',
    revision: _ctx.listsRevision,
    visits: _ctx.mapVisits,
    onSelect: _ctx.openCountry,
    onMissing: _ctx.onMapMissing
  }, null, 8, ["style", "title", "window-label", "url", "country", "countries", "regions", "cities", "texts", "estimated", "reduced", "revision", "visits", "onSelect", "onMissing"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.show.countries ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_TopList, {
    key: 2,
    title: _ctx.tr('Countries'),
    "window-label": _ctx.windowLabel,
    rows: _ctx.list(_ctx.lists.countries),
    "list-key": `countries:${_ctx.shownWindow}`,
    revision: _ctx.listsRevision,
    estimated: (_ctx.lists.kVisits || 1) > 1,
    "empty-text": _ctx.tr('Empty'),
    loading: _ctx.waitingLists,
    selectable: _ctx.show.map && _ctx.worldMap !== '',
    "selectable-ids": _ctx.mapCountryIds,
    "selected-id": _ctx.mapCountry,
    onSelect: _ctx.openCountry
  }, null, 8, ["title", "window-label", "rows", "list-key", "revision", "estimated", "empty-text", "loading", "selectable", "selectable-ids", "selected-id", "onSelect"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.show.pagesNow ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_TopList, {
    key: 3,
    title: _ctx.tr('PagesNow'),
    rows: _ctx.pagesNowRows,
    paths: _ctx.pageLabel === 'url',
    "list-key": `pagesNow:${_ctx.pageLabel}`,
    revision: _ctx.revision('fast'),
    estimated: (_ctx.fast.k || 1) > 1,
    "empty-text": _ctx.fast.pagesNow ? _ctx.tr('EmptyNow') : _ctx.tr('ReducedDetail'),
    loading: _ctx.waitingFast
  }, {
    controls: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SegmentedSwitch, {
      modelValue: _ctx.pageLabel,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => _ctx.pageLabel = $event),
      options: _ctx.pageLabelOptions,
      label: _ctx.tr('PageLabel')
    }, null, 8, ["modelValue", "options", "label"])]),
    _: 1
  }, 8, ["title", "rows", "paths", "list-key", "revision", "estimated", "empty-text", "loading"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.show.topPages ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_TopList, {
    key: 4,
    title: _ctx.tr('TopPages'),
    "window-label": _ctx.windowLabel,
    rows: _ctx.topPageRows,
    paths: _ctx.pageLabel === 'url',
    "list-key": `topPages:${_ctx.pageLabel}:${_ctx.shownWindow}`,
    revision: _ctx.listsRevision,
    estimated: (_ctx.lists.kActions || 1) > 1,
    "empty-text": _ctx.tr('Empty'),
    loading: _ctx.waitingActions
  }, null, 8, ["title", "window-label", "rows", "paths", "list-key", "revision", "estimated", "empty-text", "loading"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.show.channels ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_TopList, {
    key: 5,
    title: _ctx.tr('Channels'),
    "window-label": _ctx.windowLabel,
    rows: _ctx.channelRows,
    "list-key": `channels:${_ctx.shownWindow}`,
    revision: _ctx.listsRevision,
    estimated: (_ctx.lists.kVisits || 1) > 1,
    "empty-text": _ctx.tr('Empty'),
    loading: _ctx.waitingLists
  }, null, 8, ["title", "window-label", "rows", "list-key", "revision", "estimated", "empty-text", "loading"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.show.campaigns ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_TopList, {
    key: 6,
    title: _ctx.tr('Campaigns'),
    "window-label": _ctx.windowLabel,
    rows: _ctx.campaignRows,
    "list-key": `campaigns:${_ctx.shownWindow}`,
    revision: _ctx.listsRevision,
    estimated: (_ctx.lists.kVisits || 1) > 1,
    "empty-text": _ctx.tr('EmptyCampaigns'),
    loading: _ctx.waitingLists
  }, null, 8, ["title", "window-label", "rows", "list-key", "revision", "estimated", "empty-text", "loading"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.show.campaignSources && _ctx.lists.campaignSources ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_TopList, {
    key: 7,
    title: _ctx.tr('CampaignSources'),
    "window-label": _ctx.windowLabel,
    rows: _ctx.list(_ctx.lists.campaignSources),
    "list-key": `campaignSources:${_ctx.shownWindow}`,
    revision: _ctx.listsRevision,
    estimated: (_ctx.lists.kVisits || 1) > 1,
    "empty-text": _ctx.tr('EmptyCampaigns'),
    loading: _ctx.waitingLists
  }, null, 8, ["title", "window-label", "rows", "list-key", "revision", "estimated", "empty-text", "loading"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.show.devices ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_TopList, {
    key: 8,
    title: _ctx.tr('Devices'),
    "window-label": _ctx.windowLabel,
    rows: _ctx.list(_ctx.lists.devices),
    "list-key": `devices:${_ctx.shownWindow}`,
    revision: _ctx.listsRevision,
    estimated: (_ctx.lists.kVisits || 1) > 1,
    "empty-text": _ctx.tr('Empty'),
    loading: _ctx.waitingLists
  }, null, 8, ["title", "window-label", "rows", "list-key", "revision", "estimated", "empty-text", "loading"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.show.goals ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_GoalsPanel, {
    key: 9,
    title: _ctx.tr('Goals'),
    "window-label": _ctx.windowLabel,
    rows: _ctx.goalRows,
    "empty-text": _ctx.tr('EmptyGoals'),
    loading: _ctx.waitingLists || !_ctx.lists.goals
  }, null, 8, ["title", "window-label", "rows", "empty-text", "loading"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.show.more ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_TopList, {
    key: 10,
    title: _ctx.tr('MoreActions'),
    "window-label": _ctx.windowLabel,
    rows: _ctx.moreRows,
    paths: _ctx.moreTab === 'downloads',
    "list-key": `more:${_ctx.moreTab}:${_ctx.shownWindow}`,
    revision: _ctx.listsRevision,
    estimated: (_ctx.lists.kActions || 1) > 1,
    "empty-text": _ctx.tr('Empty'),
    loading: _ctx.waitingActions
  }, {
    controls: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SegmentedSwitch, {
      modelValue: _ctx.moreTab,
      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => _ctx.moreTab = $event),
      options: _ctx.moreOptions,
      label: _ctx.tr('MoreActions'),
      wrap: ""
    }, null, 8, ["modelValue", "options", "label"])]),
    _: 1
  }, 8, ["title", "window-label", "rows", "paths", "list-key", "revision", "estimated", "empty-text", "loading"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 512), _ctx.feedbackShown(_ctx.feedback, _ctx.inWidget) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FeedbackBar, {
    key: 3,
    class: "fwld-board__feedback",
    "id-site": Number(_ctx.idSite),
    topic: "board",
    question: _ctx.tr('FeedbackQuestion_board'),
    feedback: _ctx.feedback || undefined
  }, null, 8, ["id-site", "question", "feedback"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2);
}
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/LiveBoard.vue?vue&type=template&id=1d43e8e4

// EXTERNAL MODULE: external "CoreHome"
var external_CoreHome_ = __webpack_require__("19dc");

// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/board.ts
const LIST_WINDOWS = ['3', '10', '30', '60', 'today'];
/** The value of a list window, or the fallback while that window has none yet. */
function inWindow(map, window, fallback) {
  const value = map === null || map === void 0 ? void 0 : map[window];
  return value === undefined ? fallback : value;
}
/**
 * The minutes the bars show: the chosen window, but at least the last 30 minutes; with "today" the
 * last hour, the most there is.
 */
function sparkMinutes(window) {
  return window === 'today' ? 60 : Math.max(30, Number(window));
}
function sparkFor(values, window) {
  return values.slice(Math.max(0, values.length - sparkMinutes(window)));
}
/**
 * The window the board shows for the viewer's choice: "today" only while the answer has its lists
 * (not on large websites, not while the database is busy), else the longest one in minutes. The
 * choice itself stays: it counts again on the next website that has them.
 */
function windowShown(data, chosen) {
  var _data$payload$today;
  return chosen === 'today' && data && !((_data$payload$today = data.payload.today) !== null && _data$payload$today !== void 0 && _data$payload$today.lists) ? '60' : chosen;
}
/** The lists of a window: those of the last minutes, or those since midnight. */
function listsOf(data, window) {
  var _data$payload$today2;
  return (window === 'today' ? data === null || data === void 0 || (_data$payload$today2 = data.payload.today) === null || _data$payload$today2 === void 0 ? void 0 : _data$payload$today2.lists : data === null || data === void 0 ? void 0 : data.payload.slow) || {};
}
function pagesNow(data, label) {
  var _data$payload$fast;
  const pages = data === null || data === void 0 || (_data$payload$fast = data.payload.fast) === null || _data$payload$fast === void 0 ? void 0 : _data$payload$fast.pagesNow;
  if (!pages) {
    return [];
  }
  return (label === 'title' ? pages.titles : pages.urls) || [];
}
function topPages(data, label, window) {
  const lists = listsOf(data, window);
  return inWindow(label === 'title' ? lists.topTitles : lists.topPages, window, []);
}
/**
 * Whether the board has no numbers of a tier: before the first answer, or while an answer leaves
 * the tier out (not computed yet, or today's counts belong to another day of the website). Its
 * panels show placeholders then, never false zeros.
 */
function tierMissing(data, tier) {
  const age = data === null || data === void 0 ? void 0 : data.ages[tier];
  return age === null || age === undefined;
}
/**
 * When the newest numbers of an answer were counted (Unix time): an answer can carry numbers that
 * are older than itself. 0 before the first answer.
 */
function dataTime(data) {
  var _ref, _data$ages$fast;
  return data ? data.generatedAt - ((_ref = (_data$ages$fast = data.ages.fast) !== null && _data$ages$fast !== void 0 ? _data$ages$fast : data.ages.slow) !== null && _ref !== void 0 ? _ref : 0) : 0;
}
/**
 * What the status line says: the connection first, then how fresh the data is, and whether detail
 * is reduced.
 */
function boardStatus(state) {
  var _state$data$level, _state$data;
  // level 1 only samples from fewer rows, and what is estimated says so itself
  const reduced = ((_state$data$level = (_state$data = state.data) === null || _state$data === void 0 ? void 0 : _state$data.level) !== null && _state$data$level !== void 0 ? _state$data$level : 0) >= 2;
  if (state.error) {
    return {
      kind: 'offline',
      reduced
    };
  }
  if (!state.data) {
    return {
      kind: 'loading',
      reduced
    };
  }
  if (state.data.stale) {
    return {
      kind: 'stale',
      reduced
    };
  }
  return {
    kind: state.data.delayed ? 'delayed' : 'live',
    reduced
  };
}
/**
 * Sparkline bars in percent of the top of the scale (default: the busiest minute); the last one is
 * the running minute.
 */
function bars(values, top) {
  const max = top !== null && top !== void 0 ? top : Math.max(0, ...values);
  return values.map((value, i) => ({
    height: max > 0 ? Math.round(value / max * 100) : 0,
    value,
    current: i === values.length - 1
  }));
}
/**
 * Columns of the live log in the panel grid: at most 3, never more than the
 * grid has.
 */
function logSpan(gridColumns) {
  return Math.max(1, Math.min(3, gridColumns));
}
/**
 * The map's width in grid columns: one column stays free beside it for the countries list, and the
 * map takes at most 3 (its height is limited, a wider map only adds empty sides). Two columns are
 * the map's alone on the board's page; in the map widget (withList) the list stands beside it.
 */
function mapSpan(gridColumns, withList = false) {
  return gridColumns >= (withList ? 2 : 3) ? Math.min(3, gridColumns - 1) : Math.max(1, gridColumns);
}
/** The smallest panel width of the board's grid (board.less .fwld-grid: minmax(280px, 1fr)). */
const GRID_MIN_COLUMN = 280;
/**
 * The same in the map widget (.fwld-board--map): map and countries still read well there, and half
 * a dashboard has room for both also in a window of 1280 px.
 */
const MAP_WIDGET_MIN_COLUMN = 220;
/**
 * The columns of the board's grid from its width and gap, as repeat(auto-fit, ...) lays them out.
 * Not from the computed grid-template-columns: that also lists the implicit columns of a spanning
 * panel, so a span measured once kept itself alive (three columns at 390 px).
 */
function gridColumnsFor(width, gap, minColumn = GRID_MIN_COLUMN) {
  const w = Number.isFinite(width) ? width : 0;
  const g = Number.isFinite(gap) ? gap : 0;
  return Math.max(1, Math.floor((w + g) / (minColumn + g)));
}
/**
 * The narrowest card of a key number (120 px for the number, padding and frame), and the gap
 * between cards (board.less .fwld-kpis).
 */
const KPI_CELL_MIN = 142;
const KPI_GAP = 10;
/** the gap between two groups side by side */
const KPI_GROUP_SPACE = 24;
/**
 * The visits of last week from which on a percentage says something; more where Matomo rounds every
 * count to tens.
 */
const COMPARABLE_VISITS = 20;
const COMPARABLE_ROUNDED_VISITS = 200;
/**
 * Today's visits against the same weekday last week up to the same time, in whole percent; null
 * without that number, or when so few visits came that a handful of them would make the percentage.
 */
function weekChange(today, rounded) {
  const {
    visits,
    visitsLastWeek
  } = today;
  const least = rounded ? COMPARABLE_ROUNDED_VISITS : COMPARABLE_VISITS;
  const before = visitsLastWeek !== null && visitsLastWeek !== void 0 ? visitsLastWeek : 0;
  if (visits === undefined || before < least) {
    return null;
  }
  // + 0: a tiny loss rounds to 0, not to -0
  return Math.round((visits / before - 1) * 100) + 0;
}
/**
 * The key numbers from the width they have and the cards of each group: all groups in one row while
 * every card keeps its width, so the columns follow the cells (4 + 2, never 5 + 1). Else each group
 * takes a row of its own, all of them on the same columns so the cells line up: as many as the
 * largest group has where they fit, else two (a narrow widget), else one (most phones, a quarter
 * of a dashboard), so a value never runs out of its card. Unmeasured (0): one row.
 */
function bandLayout(width, cells) {
  const need = n => n * KPI_CELL_MIN + Math.max(0, n - 1) * KPI_GAP;
  const together = cells.reduce((sum, n) => sum + need(n), 0) + Math.max(0, cells.length - 1) * KPI_GROUP_SPACE;
  if (!(width > 0) || width >= together) {
    return {
      oneRow: true,
      columns: [...cells]
    };
  }
  const most = Math.max(1, ...cells);
  let shared = 1;
  if (width >= need(most)) {
    shared = most;
  } else if (width >= need(2)) {
    shared = Math.min(2, most);
  }
  return {
    oneRow: false,
    columns: cells.map(() => shared)
  };
}
/**
 * The Unix time of the minute each of `count` bars stands for; the last bar is the running minute.
 */
function barMinutes(count, endUnix) {
  const last = Math.floor(endUnix / 60) * 60;
  return Array.from({
    length: count
  }, (_, i) => last - (count - 1 - i) * 60);
}
/** The top of the bar scale: the busiest minute rounded up to a readable number. */
function scaleMax(max) {
  if (max <= 10) {
    return Math.max(1, Math.ceil(max));
  }
  const power = 10 ** Math.floor(Math.log10(max));
  const step = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(s => s * power >= max) || 10;
  return Math.round(step * power);
}
const NONE = {
  pulse: false,
  log: false,
  pagesNow: false,
  topPages: false,
  channels: false,
  campaigns: false,
  campaignSources: false,
  countries: false,
  devices: false,
  goals: false,
  map: false,
  more: false,
  windowSwitch: false,
  fullscreen: false
};
/**
 * What a board variant shows: the page everything; the dashboard widgets a part each. Unknown
 * variants show everything.
 */
function sectionsOf(variant) {
  switch (variant) {
    case 'overview':
      return Object.assign(Object.assign({}, NONE), {}, {
        pulse: true,
        windowSwitch: true
      });
    case 'pages':
      return Object.assign(Object.assign({}, NONE), {}, {
        pagesNow: true,
        topPages: true,
        windowSwitch: true
      });
    case 'sources':
      return Object.assign(Object.assign({}, NONE), {}, {
        channels: true,
        campaigns: true,
        campaignSources: true,
        goals: true,
        windowSwitch: true
      });
    case 'visits':
      return Object.assign(Object.assign({}, NONE), {}, {
        log: true
      });
    case 'map':
      return Object.assign(Object.assign({}, NONE), {}, {
        map: true,
        countries: true,
        windowSwitch: true
      });
    default:
      return Object.fromEntries(Object.keys(NONE).map(key => [key, true]));
  }
}
/** The full live log table needs this width; a narrower panel gets the narrow layout. */
const LOG_FULL_WIDTH = 760;
/** Narrow live log (phones, narrow dashboard columns); unmeasured (0) stays full. */
function logNarrow(width) {
  return width > 0 && width < LOG_FULL_WIDTH;
}
/** The narrow live log's columns for the time and the actions (.fwld-log--narrow in board.less). */
const LOG_FIXED_WIDTH = 80 + 56;
/** Country and source need this much; with less beside the icons the actions give way. */
const LOG_PLACE_WIDTH = 130;
function logTiny(width, markWidth) {
  return width > 0 && width - LOG_FIXED_WIDTH - markWidth < LOG_PLACE_WIDTH;
}
/** The narrow live log puts its icon places into two rows: the columns that takes. */
function markColumns(places) {
  return Math.ceil(Math.max(0, places) / 2);
}
/**
 * Whether the board sits in a widget (dashboard, Widgetize, the widget preview) rather than on its
 * own report page: Matomo wraps each widget outside report pages in an element of class "widget".
 */
function inWidget(el) {
  return !!el && el.closest('.widget') !== null;
}
/** The feedback thumbs: only on the board's own page, never in a dashboard widget (kept quiet). */
function feedbackShown(settings, inAWidget) {
  return !!settings && !inAWidget;
}
/** The end of the minute bars: as the server counted them, else when the minutes were computed. */
function sparkEnd(data) {
  var _data$payload$slow, _data$ages$slow;
  if (!data) {
    return 0;
  }
  if (typeof ((_data$payload$slow = data.payload.slow) === null || _data$payload$slow === void 0 ? void 0 : _data$payload$slow.end) === 'number') {
    return data.payload.slow.end;
  }
  return data.generatedAt - ((_data$ages$slow = data.ages.slow) !== null && _data$ages$slow !== void 0 ? _data$ages$slow : 0);
}
function retryInSeconds(nextAt, now) {
  return Math.max(0, Math.ceil((nextAt - now) / 1000));
}
/**
 * A viewer option (localStorage key fwld.NAME); a missing, unknown or unreadable value gives the
 * fallback.
 */
function readOption(storage, name, allowed, fallback) {
  try {
    var _allowed$find;
    const value = storage.getItem(`fwld.${name}`);
    return (_allowed$find = allowed.find(candidate => candidate === value)) !== null && _allowed$find !== void 0 ? _allowed$find : fallback;
  } catch (e) {
    return fallback;
  }
}
function writeOption(storage, name, value) {
  try {
    storage.setItem(`fwld.${name}`, value);
  } catch (e) {
    // private windows and blocked storage: the option lasts for this page only
  }
}
/**
 * The small technical info under the status (switchable in the plugin settings): how long the last
 * calculations of the newest numbers and of the lists took, and whether the lists are estimated
 * from a sample (the largest factor: 1 of k rows read). '' before the first timed calculation.
 */
function techLine(fast, slow, tr) {
  if (fast.ms === undefined && slow.ms === undefined) {
    return '';
  }
  let times;
  if (fast.ms !== undefined && slow.ms !== undefined) {
    times = tr('TechTimes', fast.ms, slow.ms);
  } else {
    var _fast$ms;
    times = tr('TechTime', (_fast$ms = fast.ms) !== null && _fast$ms !== void 0 ? _fast$ms : slow.ms);
  }
  const k = Math.max(1, fast.k || 1, slow.kVisits || 1, slow.kActions || 1);
  return `${times} · ${k > 1 ? tr('TechSample', k) : tr('TechSampleNone')}`;
}
/**
 * Why the latest visits are missing, for the widget that shows nothing else; '' while they are
 * there, before the first answer, or for a reason not known here.
 */
function logHiddenText(data, tr) {
  switch (data === null || data === void 0 ? void 0 : data.latestVisitsHiddenReason) {
    case 'visitsLogOff':
      return tr('LogHiddenVisitsLog');
    case 'dataRounding':
      return tr('LogHiddenRounding');
    default:
      return '';
  }
}
/**
 * With a segment chosen in Matomo's selector: the board shows all visits anyway (live views with
 * segments are Pro), and admins with promotions on read where they come from. '' without a
 * segment.
 */
function segmentNote(segment, proHint, tr) {
  if (!segment) {
    return '';
  }
  return proHint ? `${tr('SegmentIgnored')} ${tr('SegmentPro')}` : tr('SegmentIgnored');
}
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/format.ts
/** Matomo's interface language (piwik.language), else the page's lang attribute. */
function pageLanguage() {
  const matomo = typeof window !== 'undefined' ? window.piwik : undefined;
  return (matomo === null || matomo === void 0 ? void 0 : matomo.language) || typeof document !== 'undefined' && document.documentElement.lang || 'en';
}
function formatNumber(value, language) {
  try {
    // always grouped, like Matomo's reports: Spanish and Italian would leave 3418 without its point
    return new Intl.NumberFormat(language, {
      maximumFractionDigits: 0,
      useGrouping: true
    }).format(value);
  } catch (e) {
    return String(Math.round(value));
  }
}
/** A change in whole percent with its sign: +12 %, -8 %, 0 %. */
function formatChange(percent, language) {
  const sign = percent > 0 ? '+' : '';
  try {
    return sign + new Intl.NumberFormat(language, {
      style: 'percent',
      maximumFractionDigits: 0
    }).format(percent / 100);
  } catch (e) {
    return `${sign}${percent}%`;
  }
}
/** from this amount on the cents only take room */
const WHOLE_AMOUNTS_FROM = 100000;
/**
 * Money with two decimals (none from 100,000 on) and the website's currency symbol where the
 * language puts a currency (Matomo gives the symbol, not the ISO code): the position comes from
 * formatting a dollar amount and swapping its symbol. The language's no-break spaces stay, so the
 * symbol never starts a line of its own in a narrow card.
 */
function formatMoney(value, symbol, language) {
  const digits = Math.abs(value) >= WHOLE_AMOUNTS_FROM ? 0 : 2;
  try {
    const parts = new Intl.NumberFormat(language, {
      style: 'currency',
      currency: 'USD',
      currencyDisplay: 'narrowSymbol',
      useGrouping: true,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    }).formatToParts(value);
    return parts.map(p => p.type === 'currency' ? symbol : p.value).join('');
  } catch (e) {
    return `${value.toFixed(digits)}\u00a0${symbol}`;
  }
}
/** How long a visit has lasted: 45 s, 4 min 20 s, 1 h 5 min. */
function durationText(seconds, translate) {
  const s = Math.max(0, Math.floor(seconds));
  if (s < 60) {
    return translate('FeinwerkLiveDashboard_DurationSeconds', s);
  }
  if (s < 3600) {
    return translate('FeinwerkLiveDashboard_DurationMinutes', Math.floor(s / 60), s % 60);
  }
  return translate('FeinwerkLiveDashboard_DurationHours', Math.floor(s / 3600), Math.floor(s % 3600 / 60));
}
/** An age of data: "12 s", "3 min", "2 h" (translated); empty without an age. */
function ageText(seconds, translate) {
  if (seconds === null) {
    return '';
  }
  if (seconds < 60) {
    return translate('FeinwerkLiveDashboard_AgeSeconds', seconds);
  }
  if (seconds < 3600) {
    return translate('FeinwerkLiveDashboard_AgeMinutes', Math.floor(seconds / 60));
  }
  return translate('FeinwerkLiveDashboard_AgeHours', Math.floor(seconds / 3600));
}
/**
 * The hours east of UTC of a manual offset as Matomo stores it for a website ("UTC+5.5", "UTC-3",
 * "UTC+5.75"), null for anything else. Intl.DateTimeFormat knows no such zones.
 */
function utcOffsetHours(timeZone) {
  const match = /^UTC([+-])(\d{1,2}(?:\.\d+)?)$/.exec(timeZone);
  if (!match) {
    return null;
  }
  const hours = Number(match[2]) * (match[1] === '-' ? -1 : 1);
  return hours >= -12 && hours <= 14 ? hours : null;
}
/**
 * A Unix time in the website's time zone: a zone name ("Europe/Berlin", "UTC") or one of Matomo's
 * manual offsets ("UTC+5.5"). Without a zone, or for one the browser does not know, in the
 * browser's own zone; null where the browser cannot write it in this language.
 */
function inZone(unixSeconds, language, timeZone, options) {
  const write = (seconds, zone) => new Intl.DateTimeFormat(language, Object.assign(Object.assign({}, options), {}, {
    timeZone: zone
  })).format(new Date(seconds * 1000));
  const offset = utcOffsetHours(timeZone);
  if (offset === null && timeZone !== '') {
    try {
      return write(unixSeconds, timeZone);
    } catch (e) {
      // a zone the browser does not know: its own zone below
    }
  }
  try {
    // a fixed offset: the shifted time, written as UTC
    return offset === null ? write(unixSeconds) : write(unixSeconds + offset * 3600, 'UTC');
  } catch (e) {
    return null;
  }
}
/** The time of day (HH:MM:SS) of a Unix time in the website's time zone (see inZone). */
function timeOfDay(unixSeconds, language, timeZone = '') {
  const time = inZone(unixSeconds, language, timeZone, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23'
  });
  const shifted = unixSeconds + (utcOffsetHours(timeZone) || 0) * 3600;
  return time !== null && time !== void 0 ? time : new Date(shifted * 1000).toISOString().substring(11, 19);
}
/**
 * When a visit was, in the website's time zone: the time (HH:MM), before today with the weekday
 * ("Mon 14:32"). The visits are at most 7 days old, so the weekday says which day it was: the same
 * weekday as today is the one a week ago.
 */
function visitTime(unixSeconds, now, language, timeZone = '') {
  const time = timeOfDay(unixSeconds, language, timeZone).substring(0, 5);
  const day = seconds => inZone(seconds, 'en', timeZone, {
    dateStyle: 'short'
  });
  if (day(unixSeconds) === day(now)) {
    return time;
  }
  const weekday = inZone(unixSeconds, language, timeZone, {
    weekday: 'short'
  });
  return weekday ? `${weekday}\u00a0${time}` : time;
}
/** the languages of the plugin's texts (lang/); in every other one Matomo shows them in English */
const TEXT_LANGUAGES = ['de', 'en', 'es', 'fr', 'it'];
/**
 * The weekday of a Unix time in the website's time zone, for a sentence of the plugin: so in the
 * language of that sentence.
 */
function weekdayName(unixSeconds, language, timeZone = '') {
  var _inZone;
  const textLanguage = TEXT_LANGUAGES.indexOf(language) === -1 ? 'en' : language;
  return (_inZone = inZone(unixSeconds, textLanguage, timeZone, {
    weekday: 'long'
  })) !== null && _inZone !== void 0 ? _inZone : '';
}
/**
 * A page URL as Matomo stores it (host and path, no protocol) shown as its path; the full URL stays
 * in the tooltip. Anything that is no URL (a title, a placeholder) stays as it is.
 */
function pathLabel(label) {
  const match = /^[a-z0-9.-]+\.[a-z]{2,}(?::\d+)?(\/.*)?$/i.exec(label);
  if (!match) {
    return label;
  }
  return match[1] || '/';
}
/** Bar width in percent of the largest count; a non-zero count shows at least 1 %. */
function share(count, max) {
  if (count <= 0 || max <= 0) {
    return 0;
  }
  return Math.max(1, Math.round(count / max * 100));
}
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/liveOptions.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/** the localStorage names (fwld.NAME), the same as before the choice was shared */
const STORED = {
  listWindow: 'window',
  pageLabel: 'pageLabel'
};
/** The browser's localStorage, or a stand-in that keeps nothing where it is blocked. */
function viewerStorage() {
  try {
    return window.localStorage;
  } catch (e) {
    return {
      getItem: () => null,
      setItem: () => undefined,
      removeItem: () => undefined
    };
  }
}
function createOptionStore(storage) {
  const values = {
    listWindow: readOption(storage, STORED.listWindow, LIST_WINDOWS, '30'),
    pageLabel: readOption(storage, STORED.pageLabel, ['url', 'title'], 'url')
  };
  const listeners = new Set();
  return {
    get: () => Object.assign({}, values),
    set(name, value) {
      if (values[name] === value) {
        return;
      }
      values[name] = value;
      writeOption(storage, STORED[name], value);
      listeners.forEach(listener => listener(Object.assign({}, values)));
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    }
  };
}
/**
 * The time window and URL or title choice of the page (window.fwldOptions), shared by every live
 * board and widget on it like the poller: one click changes all of them. A board subscribes while
 * it is on the page and ends its subscription when it goes, so a board Matomo dropped is not kept.
 */
function sharedOptions() {
  window.fwldOptions = window.fwldOptions || createOptionStore(viewerStorage());
  return window.fwldOptions;
}
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/poller.ts
const FIRST_BACKOFF_MS = 10000;
const MAX_BACKOFF_MS = 300000;
/** how long a request may stay open before the poller gives it up */
const REQUEST_TIMEOUT_MS = 60000;
/** how long an answer may take before the numbers on the screen no longer count as live */
const SLOW_ANSWER_MS = 15000;
/** the wait when an answer names no usable interval: never 0, that would ask again at once */
const DEFAULT_POLL_SECONDS = 10;
function initialState() {
  return {
    data: null,
    error: false,
    loading: false,
    nextAt: 0
  };
}
function createPoller(deps) {
  const listeners = new Set();
  let state = initialState();
  let timer = null;
  let inFlight = false;
  let failures = 0;
  // the number of the current request; raising it makes every older answer count as stale
  let request = 0;
  let pending = null;
  let watchdog = null;
  let removeVisible = null;
  let removeConnection = null;
  let waitingForVisible = false;
  function emit(next) {
    state = Object.assign(Object.assign({}, state), next);
    listeners.forEach(listener => listener(state));
  }
  function clearTimer() {
    if (timer !== null) {
      deps.clearTimer(timer);
      timer = null;
    }
  }
  function schedule(ms) {
    clearTimer();
    timer = deps.setTimer(() => {
      timer = null;
      // eslint-disable-next-line no-use-before-define
      poll();
    }, ms);
  }
  /** the current request is over: answered, failed or given up */
  function settle() {
    inFlight = false;
    pending = null;
    if (watchdog !== null) {
      deps.clearTimer(watchdog);
      watchdog = null;
    }
  }
  /** forgets the open request (Matomo never settles one that failed with status 0) */
  function giveUp() {
    request += 1;
    if (pending) {
      pending.abort();
    }
    settle();
  }
  function failed() {
    failures += 1;
    const wait = Math.min(MAX_BACKOFF_MS, FIRST_BACKOFF_MS * 2 ** (failures - 1));
    schedule(wait);
    emit({
      error: true,
      loading: false,
      nextAt: deps.clock() + wait
    });
  }
  function poll() {
    var _state$data$version, _state$data;
    if (inFlight || listeners.size === 0) {
      return;
    }
    if (deps.isHidden()) {
      waitingForVisible = true;
      return;
    }
    clearTimer();
    inFlight = true;
    request += 1;
    const mine = request;
    const sent = deps.fetch((_state$data$version = (_state$data = state.data) === null || _state$data === void 0 ? void 0 : _state$data.version) !== null && _state$data$version !== void 0 ? _state$data$version : '');
    pending = sent;
    const guard = (ms, then) => {
      watchdog = deps.setTimer(() => {
        watchdog = null;
        if (mine === request && inFlight) {
          then();
        }
      }, ms);
    };
    const expire = () => {
      request += 1;
      sent.abort();
      settle();
      failed();
    };
    if (state.data && !state.error) {
      guard(SLOW_ANSWER_MS, () => {
        guard(REQUEST_TIMEOUT_MS - SLOW_ANSWER_MS, expire);
        emit({
          error: true
        });
      });
    } else {
      // no numbers yet, or they are called old already: nothing to take back
      guard(REQUEST_TIMEOUT_MS, expire);
    }
    sent.answer.then(answer => {
      if (mine !== request) {
        return;
      }
      settle();
      failures = 0;
      const data = answer.notModified && state.data ? Object.assign(Object.assign({}, answer), {}, {
        payload: state.data.payload
      }) : answer;
      const seconds = Number.isFinite(answer.nextPollSeconds) ? answer.nextPollSeconds : DEFAULT_POLL_SECONDS;
      const wait = Math.max(1, seconds) * 1000;
      schedule(wait);
      emit({
        data,
        error: false,
        loading: false,
        nextAt: deps.clock() + wait
      });
    }, () => {
      if (mine !== request) {
        return;
      }
      settle();
      failed();
    });
    // told last: a listener that leaves here stops a poller whose request and guard are already
    // set; a retry after an error has no next try time while it runs
    emit({
      loading: true,
      nextAt: 0
    });
  }
  function start() {
    removeVisible = deps.onVisible(() => {
      if (waitingForVisible) {
        waitingForVisible = false;
        poll();
      }
    });
    removeConnection = deps.onConnection(() => {
      // back online: ask at once instead of waiting for the guard or the backoff
      if (inFlight) {
        giveUp();
      }
      clearTimer();
      poll();
    }, () => {
      // offline: an open request will never answer; say so now
      if (inFlight) {
        giveUp();
      }
      clearTimer();
      failed();
    });
    poll();
  }
  /**
   * The last listener left: cancel the open request and forget everything. A board that comes back
   * later (Matomo's page changes keep this poller in window.fwldPollers) waits for fresh numbers
   * instead of showing old ones as live, and starts without the old backoff.
   */
  function stop() {
    giveUp();
    clearTimer();
    waitingForVisible = false;
    failures = 0;
    state = initialState();
    if (removeVisible) {
      removeVisible();
      removeVisible = null;
    }
    if (removeConnection) {
      removeConnection();
      removeConnection = null;
    }
  }
  return {
    subscribe(listener) {
      listeners.add(listener);
      if (listeners.size === 1) {
        start();
      } else {
        listener(state);
      }
      return () => {
        if (listeners.delete(listener) && listeners.size === 0) {
          stop();
        }
      };
    },
    refresh() {
      // after an error a request still open is a hung retry: Retry gives it up and asks again
      if (inFlight && state.error) {
        giveUp();
      }
      if (!inFlight) {
        poll();
      }
    },
    active() {
      return listeners.size > 0;
    }
  };
}
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/livePoller.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */


/**
 * The poller of a website and live view, shared by every board and widget of the page
 * (window.fwldPollers), so five live widgets on a dashboard still make one request per interval.
 */
function sharedPoller(idSite, view = 0) {
  const key = `${idSite}:${view}`;
  window.fwldPollers = window.fwldPollers || {};
  if (!window.fwldPollers[key]) {
    window.fwldPollers[key] = createPoller({
      fetch: since => {
        // the poller gives up a request that hangs; aborting it frees the browser's connection
        const abortController = new AbortController();
        return {
          answer: external_CoreHome_["AjaxHelper"].post({
            module: 'API',
            method: 'FeinwerkLiveDashboard.getSnapshot',
            idSite,
            view
          }, {
            since
          }, {
            createErrorNotification: false,
            abortController
          }),
          abort: () => abortController.abort()
        };
      },
      setTimer: (fn, ms) => window.setTimeout(fn, ms),
      clearTimer: handle => window.clearTimeout(handle),
      isHidden: () => document.visibilityState === 'hidden',
      onVisible: fn => {
        const listener = () => {
          if (document.visibilityState !== 'hidden') {
            fn();
          }
        };
        document.addEventListener('visibilitychange', listener);
        return () => document.removeEventListener('visibilitychange', listener);
      },
      onConnection: (online, offline) => {
        window.addEventListener('online', online);
        window.addEventListener('offline', offline);
        return () => {
          window.removeEventListener('online', online);
          window.removeEventListener('offline', offline);
        };
      },
      clock: () => Date.now()
    });
  }
  return window.fwldPollers[key];
}
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/reportLinks.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/**
 * The address of a report page for today, on the page the viewer is on: Matomo opens it without
 * loading anew, a middle click opens it in a new tab. '' without such a page.
 */
function reportHref(idSite, page) {
  if (!page) {
    return '';
  }
  const [category, subcategory] = page.map(encodeURIComponent);
  return `#?idSite=${encodeURIComponent(String(idSite))}&period=day&date=today` + `&category=${category}&subcategory=${subcategory}`;
}
/**
 * Whether the address belongs to Matomo's own reporting page (reports and dashboards), the only one
 * that opens a report from the part after the "#". An embedded or shared widget has no reports.
 */
function inReportingPage(address) {
  return address.module === 'CoreHome' && address.action === 'index';
}
/** The rows of a list, each with the address of its report. */
function linked(rows, href) {
  return rows.map(row => Object.assign(Object.assign({}, row), {}, {
    href: href(row)
  }));
}
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/startMark.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
const sum = values => values.reduce((total, value) => total + value, 0);
/** The place of a minute in the values, of which the last one is the minute of `end`. */
function indexOf(minute, values, end) {
  return values.length - 1 - (Math.floor(end / 60) - Math.floor(minute / 60));
}
/** A mark on one of the minutes of the values (new visits per minute up to `end`), else null. */
function createMark(minute, values, end, estimated = false) {
  const index = indexOf(minute, values, end);
  return index >= 0 && index < values.length ? {
    minute,
    before: values.slice(0, index),
    estimated
  } : null;
}
/**
 * The new visits since the mark and in the same time before it; null when the marked minute is no
 * longer in the values (the last hour) or there are none. The running minute is not over yet: the
 * oldest minute of the time before counts with the same share.
 */
function markResult(mark, values, end) {
  const index = indexOf(mark.minute, values, end);
  if (index < 0 || !values.length) {
    return null;
  }
  const minutes = values.length - index;
  const {
    minute
  } = mark;
  if (minutes <= 0) {
    return {
      minute,
      since: null,
      before: null
    };
  }
  const since = sum(values.slice(index));
  if (minutes > mark.before.length) {
    return {
      minute,
      since,
      before: null
    };
  }
  const [oldest, ...whole] = mark.before.slice(-minutes);
  const share = end % 60 / 60;
  return {
    minute,
    since,
    before: Math.round(sum(whole) + oldest * share)
  };
}
/** A stored mark, null for anything else. */
function parse(text) {
  const value = JSON.parse(text || 'null');
  const valid = value && Number.isInteger(value.minute) && Array.isArray(value.before) && value.before.every(count => typeof count === 'number');
  return valid ? {
    minute: value.minute,
    before: value.before,
    estimated: value.estimated === true
  } : null;
}
/** The mark of one website (localStorage key fwld.mark.ID). */
function createMarkStore(storage, idSite) {
  const key = `fwld.mark.${idSite}`;
  let current = null;
  try {
    current = parse(storage.getItem(key));
  } catch (e) {
    // blocked storage or a value from somewhere else: no mark
  }
  const listeners = new Set();
  return {
    get: () => current,
    set(mark) {
      current = mark;
      try {
        if (mark) {
          storage.setItem(key, JSON.stringify(mark));
        } else {
          storage.removeItem(key);
        }
      } catch (e) {
        // private windows and blocked storage: the mark lasts for this page only
      }
      listeners.forEach(listener => listener(mark));
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    }
  };
}
/** The store every board of the page shares for a website, like the poller. */
function sharedMark(storage, idSite) {
  const stores = window.fwldMarks || {};
  window.fwldMarks = stores;
  stores[String(idSite)] = stores[String(idSite)] || createMarkStore(storage, idSite);
  return stores[String(idSite)];
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkLiveDashboard/vue/src/FeedbackBar.vue?vue&type=template&id=561b979a

const FeedbackBarvue_type_template_id_561b979a_hoisted_1 = ["title"];
const FeedbackBarvue_type_template_id_561b979a_hoisted_2 = ["title", "aria-label", "aria-pressed", "disabled", "onClick"];
const FeedbackBarvue_type_template_id_561b979a_hoisted_3 = ["d"];
const FeedbackBarvue_type_template_id_561b979a_hoisted_4 = {
  class: "fwld-feedback__thanks",
  role: "status"
};
const FeedbackBarvue_type_template_id_561b979a_hoisted_5 = ["href"];
const FeedbackBarvue_type_template_id_561b979a_hoisted_6 = ["href", "title"];
const FeedbackBarvue_type_template_id_561b979a_hoisted_7 = {
  viewBox: "0 0 24 24",
  width: "14",
  height: "14",
  "aria-hidden": "true",
  focusable: "false"
};
const FeedbackBarvue_type_template_id_561b979a_hoisted_8 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  cx: "12",
  cy: "12",
  r: "9"
}, null, -1);
const FeedbackBarvue_type_template_id_561b979a_hoisted_9 = ["d"];
function FeedbackBarvue_type_template_id_561b979a_render(_ctx, _cache, $props, $setup, $data, $options) {
  return _ctx.feedback.enabled || _ctx.feedback.supportUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 0,
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwld-feedback", {
      'is-voted': _ctx.vote !== '',
      'has-write-link': _ctx.canWrite
    }])
  }, [_ctx.feedback.enabled ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    class: "fwld-feedback__question",
    title: _ctx.question
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.question), 9, FeedbackBarvue_type_template_id_561b979a_hoisted_1), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.choices, choice => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: choice,
      type: "button",
      class: "fwld-feedback__thumb",
      title: _ctx.label(choice),
      "aria-label": _ctx.label(choice),
      "aria-pressed": _ctx.vote === choice ? 'true' : 'false',
      disabled: _ctx.vote !== '',
      onClick: $event => _ctx.onClick(choice, $event)
    }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("svg", {
      viewBox: "0 0 24 24",
      width: "14",
      height: "14",
      "aria-hidden": "true",
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(`fwld-feedback__icon--${choice}`)
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("path", {
      d: _ctx.thumbPath
    }, null, 8, FeedbackBarvue_type_template_id_561b979a_hoisted_3)], 2))], 8, FeedbackBarvue_type_template_id_561b979a_hoisted_2);
  }), 128)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", FeedbackBarvue_type_template_id_561b979a_hoisted_4, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.thanks), 1), _ctx.canWrite ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(' ')), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    ref: "write",
    class: "fwld-feedback__write",
    href: _ctx.feedback.supportUrl,
    target: "_blank",
    rel: "noopener noreferrer"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('FeedbackThanksDownLink')), 9, FeedbackBarvue_type_template_id_561b979a_hoisted_5)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.feedback.supportUrl && !_ctx.canWrite ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 1,
    ref: "support",
    class: "fwld-feedback__support",
    href: _ctx.feedback.supportUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    title: _ctx.tr('SupportTitle')
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("svg", FeedbackBarvue_type_template_id_561b979a_hoisted_7, [FeedbackBarvue_type_template_id_561b979a_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("path", {
    d: _ctx.helpPath
  }, null, 8, FeedbackBarvue_type_template_id_561b979a_hoisted_9)])), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Support')), 1)], 8, FeedbackBarvue_type_template_id_561b979a_hoisted_6)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true);
}
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/FeedbackBar.vue?vue&type=template&id=561b979a

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkLiveDashboard/vue/src/FeedbackBar.vue?vue&type=script&lang=ts


const PLUGIN = 'FeinwerkLiveDashboard';
/** a thumb outline (24 x 24); the down thumb is the same, rotated */
const THUMB_PATH = 'M3 10h4v10H3zM7 10l4-7c1.3 0 2.2 1.1 2 2.4L12.4 9H19a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7';
/** localStorage: this browser's vote per question and plugin version (a convenience only) */
function storageKey(topic) {
  return `${PLUGIN}.feedback.${topic}`;
}
function storedVote(topic, version) {
  try {
    const stored = JSON.parse(window.localStorage.getItem(storageKey(topic)) || '{}');
    return stored.version === version && (stored.vote === 'up' || stored.vote === 'down') ? stored.vote : '';
  } catch (e) {
    return '';
  }
}
/* harmony default export */ var FeedbackBarvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    idSite: {
      type: Number,
      required: true
    },
    /** the store "topic": one of the plugin's PluginFeedback::TOPICS */
    topic: {
      type: String,
      required: true
    },
    /** the question, already translated */
    question: {
      type: String,
      required: true
    },
    feedback: {
      type: Object,
      default: () => ({
        enabled: false,
        supportUrl: '',
        version: ''
      })
    }
  },
  data() {
    return {
      vote: storedVote(this.topic, this.feedback.version)
    };
  },
  computed: {
    choices() {
      return ['up', 'down'];
    },
    thumbPath() {
      return THUMB_PATH;
    },
    helpPath() {
      return 'M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6M12 17h.01';
    },
    thanks() {
      if (this.vote === '') {
        return '';
      }
      // "What is missing?" only with the link to write to
      return this.canWrite ? this.tr('FeedbackThanksDown') : this.tr('FeedbackThanks');
    },
    canWrite() {
      return this.feedback.enabled && this.vote === 'down' && this.feedback.supportUrl !== '';
    }
  },
  methods: {
    tr(key) {
      return Object(external_CoreHome_["translate"])(`${PLUGIN}_${key}`);
    },
    label(choice) {
      return choice === 'up' ? this.tr('FeedbackYes') : this.tr('FeedbackNo');
    },
    /** by keyboard or screen reader the focus goes on: the thumb is gone after the vote */
    onClick(vote, event) {
      this.send(vote);
      if (event.detail === 0) {
        this.$nextTick(() => {
          const link = this.$refs.write || this.$refs.support;
          if (link) {
            link.focus();
          }
        });
      }
    },
    send(vote) {
      this.vote = vote;
      try {
        const stored = {
          version: this.feedback.version,
          vote
        };
        window.localStorage.setItem(storageKey(this.topic), JSON.stringify(stored));
      } catch (e) {
        // private mode or blocked storage: the thanks is shown anyway
      }
      // Best effort: the vote is a hint for Feinwerk, a failed request needs no error message.
      external_CoreHome_["AjaxHelper"].post({
        method: `${PLUGIN}.sendFeedback`,
        idSite: this.idSite
      }, {
        topic: this.topic,
        vote
      }, {
        createErrorNotification: false
      }).catch(() => undefined);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/FeedbackBar.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/FeedbackBar.vue



FeedbackBarvue_type_script_lang_ts.render = FeedbackBarvue_type_template_id_561b979a_render

/* harmony default export */ var FeedbackBar = (FeedbackBarvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkLiveDashboard/vue/src/GoalsPanel.vue?vue&type=template&id=1481731e

const GoalsPanelvue_type_template_id_1481731e_hoisted_1 = {
  class: "fwld-panel"
};
const GoalsPanelvue_type_template_id_1481731e_hoisted_2 = {
  class: "fwld-panel__head"
};
const GoalsPanelvue_type_template_id_1481731e_hoisted_3 = {
  class: "fwld-panel__title"
};
const GoalsPanelvue_type_template_id_1481731e_hoisted_4 = {
  class: "fwld-panel__window"
};
const GoalsPanelvue_type_template_id_1481731e_hoisted_5 = {
  key: 0,
  class: "fwld-goals"
};
const GoalsPanelvue_type_template_id_1481731e_hoisted_6 = ["title"];
const GoalsPanelvue_type_template_id_1481731e_hoisted_7 = ["href", "aria-label"];
const GoalsPanelvue_type_template_id_1481731e_hoisted_8 = {
  class: "fwld-goals__count"
};
const GoalsPanelvue_type_template_id_1481731e_hoisted_9 = {
  key: 0,
  class: "fwld-goals__money"
};
const GoalsPanelvue_type_template_id_1481731e_hoisted_10 = {
  key: 2,
  class: "fwld-panel__empty"
};
function GoalsPanelvue_type_template_id_1481731e_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Placeholder = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Placeholder");
  const _directive_flash = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveDirective"])("flash");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", GoalsPanelvue_type_template_id_1481731e_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("header", GoalsPanelvue_type_template_id_1481731e_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", GoalsPanelvue_type_template_id_1481731e_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.title), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", GoalsPanelvue_type_template_id_1481731e_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.windowLabel), 1)]), _ctx.rows.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("table", GoalsPanelvue_type_template_id_1481731e_hoisted_5, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tbody", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.rows, row => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", {
      key: row.key
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", {
      scope: "row",
      class: "fwld-goals__label",
      title: row.href ? `${row.label}\n${_ctx.openReport}` : row.label
    }, [row.href ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 0,
      class: "fwld-list__link",
      href: row.href,
      "aria-label": `${row.label}, ${_ctx.openReport}`
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.label), 9, GoalsPanelvue_type_template_id_1481731e_hoisted_7)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 1
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.label), 1)], 64))], 8, GoalsPanelvue_type_template_id_1481731e_hoisted_6), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])((Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("td", GoalsPanelvue_type_template_id_1481731e_hoisted_8, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.count), 1)])), [[_directive_flash, row.count]]), _ctx.hasMoney ? Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])((Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("td", GoalsPanelvue_type_template_id_1481731e_hoisted_9, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.money), 1)])), [[_directive_flash, row.money]]) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
  }), 128))])])) : _ctx.loading ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Placeholder, {
    key: 1,
    rows: 2
  })) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", GoalsPanelvue_type_template_id_1481731e_hoisted_10, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.emptyText), 1))]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/GoalsPanel.vue?vue&type=template&id=1481731e

// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/motion.ts
/**
 * Small, calm motion for peripheral vision: a changed value lights up for about a second (CSS
 * class fwld-flash), the big number counts to its new value, new rows of the live log light up.
 * Nothing moves on the first render, nor when a value replaces a placeholder (bound as null); with
 * "reduce motion" the stylesheet switches it off and the count jumps (prefersReducedMotion).
 */
const FLASH_CLASS = 'fwld-flash';
/** the same animation under a second name (board.less): switching names restarts it */
const FLASH_AGAIN_CLASS = 'fwld-flash--again';
/**
 * Lights the element up, or starts a running flash anew by switching between the animation's two
 * names: no layout is read, so many changed values in one update cost no forced reflow each.
 */
function restart(el) {
  if (el.classList.contains(FLASH_CLASS)) {
    el.classList.toggle(FLASH_AGAIN_CLASS);
  } else {
    el.classList.add(FLASH_CLASS);
  }
}
function shown(value) {
  return value !== null && value !== undefined;
}
const flash = {
  mounted(el) {
    el.addEventListener('animationend', () => el.classList.remove(FLASH_CLASS, FLASH_AGAIN_CLASS));
  },
  updated(el, binding) {
    if (binding.value !== binding.oldValue && shown(binding.value) && shown(binding.oldValue)) {
      restart(el);
    }
  }
};
/** The value between from and to at progress 0 to 1, eased out, as a whole number. */
function tweenValue(from, to, progress) {
  const p = Math.min(1, Math.max(0, progress));
  const eased = 1 - (1 - p) ** 3;
  return Math.round(from + (to - from) * eased);
}
/**
 * Places each row moved since the previous list (positive: up), 'new' for a row that was not in
 * it, null for every row of the first list. An empty previous list counts as none: the board shows
 * empty lists until the first answer arrives, and after a reload nothing is new.
 */
function rankChanges(previous, ids) {
  return ids.map((id, rank) => {
    if (previous === null || previous.size === 0) {
      return null;
    }
    const before = previous.get(id);
    return before === undefined ? 'new' : before - rank;
  });
}
/** Keys of rows that are new against the previous list; none for a first or after an empty list. */
function freshKeys(previous, keys) {
  if (previous === null || previous.size === 0) {
    return new Set();
  }
  return new Set(keys.filter(key => !previous.has(key)));
}
function prefersReducedMotion() {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkLiveDashboard/vue/src/Placeholder.vue?vue&type=template&id=05a0cdc9

const Placeholdervue_type_template_id_05a0cdc9_hoisted_1 = {
  class: "fwld-visually-hidden"
};
const Placeholdervue_type_template_id_05a0cdc9_hoisted_2 = {
  class: "fwld-placeholder",
  "aria-hidden": "true"
};
function Placeholdervue_type_template_id_05a0cdc9_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", Placeholdervue_type_template_id_05a0cdc9_hoisted_1, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.spoken), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", Placeholdervue_type_template_id_05a0cdc9_hoisted_2, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.rows, n => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
      key: n,
      class: "fwld-skeleton"
    });
  }), 128))])]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/Placeholder.vue?vue&type=template&id=05a0cdc9

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkLiveDashboard/vue/src/Placeholder.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/**
 * Muted bars in place of a panel's content until the first answer: the layout
 * stays and nothing claims "no data" yet. Screen readers get the text the board provides.
 */
/* harmony default export */ var Placeholdervue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  inject: {
    loadingText: {
      default: ''
    }
  },
  props: {
    rows: {
      type: Number,
      default: 4
    }
  },
  computed: {
    spoken() {
      return this.loadingText;
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/Placeholder.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/Placeholder.vue



Placeholdervue_type_script_lang_ts.render = Placeholdervue_type_template_id_05a0cdc9_render

/* harmony default export */ var Placeholder = (Placeholdervue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkLiveDashboard/vue/src/GoalsPanel.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */




/* harmony default export */ var GoalsPanelvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    Placeholder: Placeholder
  },
  directives: {
    flash: flash
  },
  props: {
    title: {
      type: String,
      required: true
    },
    windowLabel: {
      type: String,
      default: ''
    },
    rows: {
      type: Array,
      required: true
    },
    emptyText: {
      type: String,
      default: ''
    },
    /** no answer yet: placeholders instead of the empty text */
    loading: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    /** no empty column where no goal has a value */
    hasMoney() {
      return this.rows.some(row => row.money !== '');
    },
    openReport() {
      return Object(external_CoreHome_["translate"])('FeinwerkLiveDashboard_OpenReport');
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/GoalsPanel.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/GoalsPanel.vue



GoalsPanelvue_type_script_lang_ts.render = GoalsPanelvue_type_template_id_1481731e_render

/* harmony default export */ var GoalsPanel = (GoalsPanelvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkLiveDashboard/vue/src/LiveMap.vue?vue&type=template&id=4c5dd04e

const LiveMapvue_type_template_id_4c5dd04e_hoisted_1 = {
  key: 0,
  class: "fwld-panel fwld-map"
};
const LiveMapvue_type_template_id_4c5dd04e_hoisted_2 = {
  class: "fwld-panel__head"
};
const LiveMapvue_type_template_id_4c5dd04e_hoisted_3 = {
  class: "fwld-panel__title"
};
const LiveMapvue_type_template_id_4c5dd04e_hoisted_4 = {
  class: "fwld-panel__window"
};
const LiveMapvue_type_template_id_4c5dd04e_hoisted_5 = ["title"];
const LiveMapvue_type_template_id_4c5dd04e_hoisted_6 = {
  class: "fwld-panel__controls"
};
const LiveMapvue_type_template_id_4c5dd04e_hoisted_7 = {
  key: 0,
  class: "fwld-map__heading"
};
const LiveMapvue_type_template_id_4c5dd04e_hoisted_8 = {
  key: 1,
  class: "fwld-map__heading"
};
const LiveMapvue_type_template_id_4c5dd04e_hoisted_9 = {
  key: 2,
  class: "fwld-panel__empty"
};
const LiveMapvue_type_template_id_4c5dd04e_hoisted_10 = ["viewBox", "aria-label"];
const LiveMapvue_type_template_id_4c5dd04e_hoisted_11 = ["d"];
const LiveMapvue_type_template_id_4c5dd04e_hoisted_12 = ["d", "data-iso"];
const LiveMapvue_type_template_id_4c5dd04e_hoisted_13 = {
  key: 0
};
const LiveMapvue_type_template_id_4c5dd04e_hoisted_14 = ["cx", "cy", "r"];
const LiveMapvue_type_template_id_4c5dd04e_hoisted_15 = ["x", "y", "text-anchor", "font-size", "stroke-width"];
const LiveMapvue_type_template_id_4c5dd04e_hoisted_16 = {
  key: 4,
  class: "fwld-map__legend"
};
const LiveMapvue_type_template_id_4c5dd04e_hoisted_17 = {
  key: 0,
  class: "fwld-map__key"
};
const LiveMapvue_type_template_id_4c5dd04e_hoisted_18 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "fwld-map__scale",
  "aria-hidden": "true"
}, null, -1);
const LiveMapvue_type_template_id_4c5dd04e_hoisted_19 = {
  class: "fwld-map__key"
};
const LiveMapvue_type_template_id_4c5dd04e_hoisted_20 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "fwld-map__dot",
  "aria-hidden": "true"
}, null, -1);
const LiveMapvue_type_template_id_4c5dd04e_hoisted_21 = {
  key: 1
};
function LiveMapvue_type_template_id_4c5dd04e_render(_ctx, _cache, $props, $setup, $data, $options) {
  var _ctx$texts$legend, _ctx$texts$legend2;
  return _ctx.world ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", LiveMapvue_type_template_id_4c5dd04e_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("header", LiveMapvue_type_template_id_4c5dd04e_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", LiveMapvue_type_template_id_4c5dd04e_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.title), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", LiveMapvue_type_template_id_4c5dd04e_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.windowLabel), 1), _ctx.estimated ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
    key: 0,
    class: "fwld-panel__note",
    title: _ctx.texts.estimatedHelp
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.texts.estimated), 9, LiveMapvue_type_template_id_4c5dd04e_hoisted_5)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", LiveMapvue_type_template_id_4c5dd04e_hoisted_6, [_ctx.country !== '' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "fwld-map__world",
    onClick: _cache[0] || (_cache[0] = $event => _ctx.$emit('select', ''))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.texts.world), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])]), _ctx.country !== '' && _ctx.heading ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", LiveMapvue_type_template_id_4c5dd04e_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.heading), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.regionsNote ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", LiveMapvue_type_template_id_4c5dd04e_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.regionsNote), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.missing ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", LiveMapvue_type_template_id_4c5dd04e_hoisted_9, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.texts.noMap), 1)) : _ctx.shown ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("svg", {
    key: 3,
    ref: "svg",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwld-map__svg", _ctx.countryMap ? 'fwld-map__svg--country' : 'fwld-map__svg--world']),
    viewBox: `0 0 ${_ctx.shown.view.width} ${_ctx.shown.view.height}`,
    preserveAspectRatio: "xMidYMid meet",
    role: "img",
    "aria-label": _ctx.heading || _ctx.title,
    onClick: _cache[1] || (_cache[1] = (...args) => _ctx.onClick && _ctx.onClick(...args))
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.shown.context, (area, index) => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("path", {
      key: `context:${index}`,
      d: area.d,
      class: "fwld-map__context"
    }, null, 8, LiveMapvue_type_template_id_4c5dd04e_hoisted_11);
  }), 128)), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.areas, area => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("path", {
      key: area.key,
      d: area.d,
      "data-iso": area.iso,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwld-map__land", {
        'fwld-map__land--visited': area.opacity > 0
      }]),
      style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])(area.opacity > 0 ? {
        fillOpacity: area.opacity
      } : undefined)
    }, [area.title ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("title", LiveMapvue_type_template_id_4c5dd04e_hoisted_13, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(area.title), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 14, LiveMapvue_type_template_id_4c5dd04e_hoisted_12);
  }), 128)), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.bubbles, bubble => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("circle", {
      key: bubble.key,
      class: "fwld-map__city",
      cx: bubble.x,
      cy: bubble.y,
      r: bubble.r
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("title", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(bubble.title), 1)], 8, LiveMapvue_type_template_id_4c5dd04e_hoisted_14);
  }), 128)), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.labels, label => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("text", {
      key: `label:${label.key}`,
      class: "fwld-map__label",
      x: label.x,
      y: label.y,
      "text-anchor": label.anchor,
      "font-size": label.size,
      "stroke-width": label.halo
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(label.text), 9, LiveMapvue_type_template_id_4c5dd04e_hoisted_15);
  }), 128))], 10, LiveMapvue_type_template_id_4c5dd04e_hoisted_10)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.legendShown ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", LiveMapvue_type_template_id_4c5dd04e_hoisted_16, [_ctx.countryMap ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [!_ctx.wholeCountry ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", LiveMapvue_type_template_id_4c5dd04e_hoisted_17, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])((_ctx$texts$legend = _ctx.texts.legend) === null || _ctx$texts$legend === void 0 ? void 0 : _ctx$texts$legend[0]), 1), LiveMapvue_type_template_id_4c5dd04e_hoisted_18, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])((_ctx$texts$legend2 = _ctx.texts.legend) === null || _ctx$texts$legend2 === void 0 ? void 0 : _ctx$texts$legend2[1]), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", LiveMapvue_type_template_id_4c5dd04e_hoisted_19, [LiveMapvue_type_template_id_4c5dd04e_hoisted_20, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.texts.legendCities), 1)])], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", LiveMapvue_type_template_id_4c5dd04e_hoisted_21, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.failed ? _ctx.texts.notLoaded : _ctx.texts.hint), 1))])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true);
}
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/LiveMap.vue?vue&type=template&id=4c5dd04e

// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/countryCodes.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/**
 * ISO 3166-1 country codes: Matomo's two letter codes (lowercase) to the three letter codes of
 * the world map (data-iso). Kosovo has no ISO code; Matomo uses "xk", the map "KOS".
 */
const ISO3 = {
  ad: 'AND',
  ae: 'ARE',
  af: 'AFG',
  ag: 'ATG',
  ai: 'AIA',
  al: 'ALB',
  am: 'ARM',
  ao: 'AGO',
  aq: 'ATA',
  ar: 'ARG',
  as: 'ASM',
  at: 'AUT',
  au: 'AUS',
  aw: 'ABW',
  ax: 'ALA',
  az: 'AZE',
  ba: 'BIH',
  bb: 'BRB',
  bd: 'BGD',
  be: 'BEL',
  bf: 'BFA',
  bg: 'BGR',
  bh: 'BHR',
  bi: 'BDI',
  bj: 'BEN',
  bl: 'BLM',
  bm: 'BMU',
  bn: 'BRN',
  bo: 'BOL',
  bq: 'BES',
  br: 'BRA',
  bs: 'BHS',
  bt: 'BTN',
  bv: 'BVT',
  bw: 'BWA',
  by: 'BLR',
  bz: 'BLZ',
  ca: 'CAN',
  cc: 'CCK',
  cd: 'COD',
  cf: 'CAF',
  cg: 'COG',
  ch: 'CHE',
  ci: 'CIV',
  ck: 'COK',
  cl: 'CHL',
  cm: 'CMR',
  cn: 'CHN',
  co: 'COL',
  cr: 'CRI',
  cu: 'CUB',
  cv: 'CPV',
  cw: 'CUW',
  cx: 'CXR',
  cy: 'CYP',
  cz: 'CZE',
  de: 'DEU',
  dj: 'DJI',
  dk: 'DNK',
  dm: 'DMA',
  do: 'DOM',
  dz: 'DZA',
  ec: 'ECU',
  ee: 'EST',
  eg: 'EGY',
  eh: 'ESH',
  er: 'ERI',
  es: 'ESP',
  et: 'ETH',
  fi: 'FIN',
  fj: 'FJI',
  fk: 'FLK',
  fm: 'FSM',
  fo: 'FRO',
  fr: 'FRA',
  ga: 'GAB',
  gb: 'GBR',
  gd: 'GRD',
  ge: 'GEO',
  gf: 'GUF',
  gg: 'GGY',
  gh: 'GHA',
  gi: 'GIB',
  gl: 'GRL',
  gm: 'GMB',
  gn: 'GIN',
  gp: 'GLP',
  gq: 'GNQ',
  gr: 'GRC',
  gs: 'SGS',
  gt: 'GTM',
  gu: 'GUM',
  gw: 'GNB',
  gy: 'GUY',
  hk: 'HKG',
  hm: 'HMD',
  hn: 'HND',
  hr: 'HRV',
  ht: 'HTI',
  hu: 'HUN',
  id: 'IDN',
  ie: 'IRL',
  il: 'ISR',
  im: 'IMN',
  in: 'IND',
  io: 'IOT',
  iq: 'IRQ',
  ir: 'IRN',
  is: 'ISL',
  it: 'ITA',
  je: 'JEY',
  jm: 'JAM',
  jo: 'JOR',
  jp: 'JPN',
  ke: 'KEN',
  kg: 'KGZ',
  kh: 'KHM',
  ki: 'KIR',
  km: 'COM',
  kn: 'KNA',
  kp: 'PRK',
  kr: 'KOR',
  kw: 'KWT',
  ky: 'CYM',
  kz: 'KAZ',
  la: 'LAO',
  lb: 'LBN',
  lc: 'LCA',
  li: 'LIE',
  lk: 'LKA',
  lr: 'LBR',
  ls: 'LSO',
  lt: 'LTU',
  lu: 'LUX',
  lv: 'LVA',
  ly: 'LBY',
  ma: 'MAR',
  mc: 'MCO',
  md: 'MDA',
  me: 'MNE',
  mf: 'MAF',
  mg: 'MDG',
  mh: 'MHL',
  mk: 'MKD',
  ml: 'MLI',
  mm: 'MMR',
  mn: 'MNG',
  mo: 'MAC',
  mp: 'MNP',
  mq: 'MTQ',
  mr: 'MRT',
  ms: 'MSR',
  mt: 'MLT',
  mu: 'MUS',
  mv: 'MDV',
  mw: 'MWI',
  mx: 'MEX',
  my: 'MYS',
  mz: 'MOZ',
  na: 'NAM',
  nc: 'NCL',
  ne: 'NER',
  nf: 'NFK',
  ng: 'NGA',
  ni: 'NIC',
  nl: 'NLD',
  no: 'NOR',
  np: 'NPL',
  nr: 'NRU',
  nu: 'NIU',
  nz: 'NZL',
  om: 'OMN',
  pa: 'PAN',
  pe: 'PER',
  pf: 'PYF',
  pg: 'PNG',
  ph: 'PHL',
  pk: 'PAK',
  pl: 'POL',
  pm: 'SPM',
  pn: 'PCN',
  pr: 'PRI',
  ps: 'PSE',
  pt: 'PRT',
  pw: 'PLW',
  py: 'PRY',
  qa: 'QAT',
  re: 'REU',
  ro: 'ROU',
  rs: 'SRB',
  ru: 'RUS',
  rw: 'RWA',
  sa: 'SAU',
  sb: 'SLB',
  sc: 'SYC',
  sd: 'SDN',
  se: 'SWE',
  sg: 'SGP',
  sh: 'SHN',
  si: 'SVN',
  sj: 'SJM',
  sk: 'SVK',
  sl: 'SLE',
  sm: 'SMR',
  sn: 'SEN',
  so: 'SOM',
  sr: 'SUR',
  ss: 'SSD',
  st: 'STP',
  sv: 'SLV',
  sx: 'SXM',
  sy: 'SYR',
  sz: 'SWZ',
  tc: 'TCA',
  td: 'TCD',
  tf: 'ATF',
  tg: 'TGO',
  th: 'THA',
  tj: 'TJK',
  tk: 'TKL',
  tl: 'TLS',
  tm: 'TKM',
  tn: 'TUN',
  to: 'TON',
  tr: 'TUR',
  tt: 'TTO',
  tv: 'TUV',
  tw: 'TWN',
  tz: 'TZA',
  ua: 'UKR',
  ug: 'UGA',
  um: 'UMI',
  us: 'USA',
  uy: 'URY',
  uz: 'UZB',
  va: 'VAT',
  vc: 'VCT',
  ve: 'VEN',
  vg: 'VGB',
  vi: 'VIR',
  vn: 'VNM',
  vu: 'VUT',
  wf: 'WLF',
  ws: 'WSM',
  xk: 'KOS',
  ye: 'YEM',
  yt: 'MYT',
  za: 'ZAF',
  zm: 'ZMB',
  zw: 'ZWE'
};
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/geo.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

// coefficients of the Natural Earth projection (Savric, Jenny, Patterson, Petrovic, Hurni 2011)
const A = [0.8707, -0.131979, -0.013791, 0.003971, -0.001529];
const B = [1.007226, 0.015085, -0.044475, 0.028874, -0.005916];
/** Projected like the map file: 180 units per radian, centred on 500, 270, y pointing down. */
function naturalEarth(lon, lat) {
  const lambda = lon * Math.PI / 180;
  const phi = -lat * Math.PI / 180;
  const p2 = phi * phi;
  const p4 = p2 * p2;
  const x = 180 * lambda * (A[0] + p2 * (A[1] + p2 * (A[2] + p4 * p2 * (A[3] + p2 * A[4]))));
  const y = 180 * phi * (B[0] + p2 * (B[1] + p4 * (B[2] + B[3] * p2 + B[4] * p4)));
  return [x + 500, y + 270];
}
/** Lambert azimuthal equal-area around lon0, lat0, as Matomo's country maps (radius 1000). */
function laea(lon, lat, lon0, lat0) {
  const r = 1000;
  const phi = lat * Math.PI / 180;
  const dLambda = (lon - lon0) * Math.PI / 180;
  const phi0 = lat0 * Math.PI / 180;
  const k = Math.sqrt(2 / (1 + Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(dLambda))) * 0.5 * Math.SQRT2;
  const x = r * k * Math.cos(phi) * Math.sin(dLambda);
  const y = -r * k * (Math.cos(phi0) * Math.sin(phi) - Math.sin(phi0) * Math.cos(phi) * Math.cos(dLambda));
  return [r + x, r + y];
}
/** A place in the map file's own coordinates (its viewBox). */
function project(view, lon, lat) {
  const {
    proj
  } = view;
  const [px, py] = proj.id === 'laea' ? laea(lon, lat, proj.lon0, proj.lat0) : naturalEarth(lon, lat);
  const scale = Math.min((view.width - 2 * view.padding) / view.bboxWidth, (view.height - 2 * view.padding) / view.bboxHeight);
  const left = 0.5 * (view.width - view.bboxWidth * scale);
  const top = 0.5 * (view.height - view.bboxHeight * scale);
  return [(px - view.x) * scale + left, (py - view.y) * scale + top];
}
/** The map's code of a Matomo country code; '' for Matomo's special codes (unknown, Europe...). */
function iso3(code) {
  return ISO3[code.toLowerCase()] || '';
}
/** Matomo's country code of a map code; '' for areas without one (Somaliland, N. Cyprus). */
function iso2(code) {
  const found = Object.keys(ISO3).find(key => ISO3[key] === code.toUpperCase());
  return found || '';
}
function numberOf(el, name) {
  const value = el.getAttribute(name);
  return value === null || value === '' ? NaN : Number(value);
}
/** The paths of one group of the file (countries, context, regions). */
function groupPaths(doc, id) {
  const group = Array.from(doc.getElementsByTagName('g')).find(g => g.getAttribute('id') === id);
  return group ? Array.from(group.getElementsByTagName('path')) : [];
}
function attr(el, name) {
  return el.getAttribute(name) || '';
}
/** Projection, view and paths of a map file; null when the file cannot be used. */
function parseWorldMap(svg) {
  if (!svg) {
    return null;
  }
  let doc;
  try {
    doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
  } catch (e) {
    return null;
  }
  if (doc.getElementsByTagName('parsererror').length) {
    return null;
  }
  const viewEl = doc.getElementsByTagName('view')[0];
  const bboxEl = doc.getElementsByTagName('bbox')[0];
  const projEl = doc.getElementsByTagName('proj')[0];
  const projId = projEl ? projEl.getAttribute('id') : '';
  if (!viewEl || !bboxEl || !projEl || projId !== 'naturalearth' && projId !== 'laea') {
    return null;
  }
  const proj = {
    id: projId,
    lon0: Number(projEl.getAttribute('lon0') || 0),
    lat0: Number(projEl.getAttribute('lat0') || 0)
  };
  if (!Number.isFinite(proj.lon0) || !Number.isFinite(proj.lat0) || proj.id === 'naturalearth' && proj.lon0 !== 0) {
    return null;
  }
  const padding = numberOf(viewEl, 'padding');
  const view = {
    width: numberOf(viewEl, 'w'),
    height: numberOf(viewEl, 'h'),
    padding: Number.isFinite(padding) ? padding : 0,
    x: numberOf(bboxEl, 'x'),
    y: numberOf(bboxEl, 'y'),
    bboxWidth: numberOf(bboxEl, 'w'),
    bboxHeight: numberOf(bboxEl, 'h'),
    proj
  };
  const numbers = [view.width, view.height, view.padding, view.x, view.y, view.bboxWidth, view.bboxHeight];
  if (!numbers.every(Number.isFinite) || view.bboxWidth <= 0 || view.bboxHeight <= 0) {
    return null;
  }
  const country = path => ({
    iso: attr(path, 'data-iso'),
    name: attr(path, 'data-name'),
    d: attr(path, 'd')
  });
  const countries = groupPaths(doc, 'countries').map(country).filter(c => c.d !== '');
  const context = groupPaths(doc, 'context').map(country).filter(c => c.d !== '');
  // Matomo 6 names the region code in data-region, Matomo 5 in data-p
  const regions = groupPaths(doc, 'regions').map(path => ({
    code: attr(path, 'data-region') || attr(path, 'data-p'),
    name: attr(path, 'data-name'),
    d: attr(path, 'd')
  })).filter(region => region.d !== '');
  return countries.length || regions.length ? {
    view,
    countries,
    context,
    regions
  } : null;
}
/** Fill of a country: its share of the busiest one; never invisible when it has visits. */
function shade(count, max) {
  if (count <= 0 || max <= 0) {
    return 0;
  }
  return 0.15 + 0.75 * Math.sqrt(Math.min(1, count / max));
}
/** A city's bubble: 3 to 12 screen pixels, area by visits, in map units at the drawn size. */
function bubbleRadius(count, max, perPixel) {
  const share = max > 0 ? Math.min(1, Math.max(0, count) / max) : 0;
  return (3 + 9 * Math.sqrt(share)) * perPixel;
}
/** The box around some paths (a country's regions); null without points. */
function pathsBox(paths) {
  let x1 = Infinity;
  let y1 = Infinity;
  let x2 = -Infinity;
  let y2 = -Infinity;
  paths.forEach(d => {
    const n = (d.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
    for (let i = 0; i + 1 < n.length; i += 2) {
      x1 = Math.min(x1, n[i]);
      x2 = Math.max(x2, n[i]);
      y1 = Math.min(y1, n[i + 1]);
      y2 = Math.max(y2, n[i + 1]);
    }
  });
  return Number.isFinite(x1) ? {
    x: x1,
    y: y1,
    w: x2 - x1,
    h: y2 - y1
  } : null;
}
function inside(box, x, y) {
  return x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h;
}
/**
 * Map units per screen pixel of a drawing fitted into its box (preserveAspectRatio meet): the side
 * that limits the drawing decides. 1 before the box is measured.
 */
function unitsPerPixel(viewWidth, viewHeight, boxWidth, boxHeight) {
  if (boxWidth <= 0 || boxHeight <= 0) {
    return 1;
  }
  return Math.max(viewWidth / boxWidth, viewHeight / boxHeight);
}
/**
 * Names for the biggest cities first (the list comes sorted by visits); a name that would cover one
 * already placed is left out, so names never overlap. It goes right of its bubble, left of it or
 * above it, wherever it fits on the map and covers the fewest other bubbles; a name that fits
 * nowhere, would cover more than one or a bigger one (it would read as that city's name) is left
 * out too, the tooltip of its bubble has it. At most max names.
 */
function placeLabels(bubbles, size, perPixel, map, max) {
  const boxes = [];
  const placed = [];
  const meet = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  bubbles.filter(b => b.name !== '').forEach(b => {
    if (placed.length >= max) {
      return;
    }
    // estimated, 0.6 of the font size per letter: enough to keep names apart
    const width = b.name.length * size * 0.6 * perPixel;
    const height = size * perPixel;
    const beside = b.y + 0.35 * height;
    const spot = (x, y, anchor) => {
      const shift = {
        start: 0,
        middle: width / 2,
        end: width
      }[anchor];
      const box = {
        x: x - shift,
        y: y - height * 0.8,
        w: width,
        h: height
      };
      const covered = bubbles.filter(o => o !== b && meet(box, {
        x: o.x - o.r,
        y: o.y - o.r,
        w: 2 * o.r,
        h: 2 * o.r
      }));
      return {
        x,
        y,
        anchor,
        box,
        covered: covered.length,
        bigger: covered.some(o => o.r > b.r)
      };
    };
    const [best] = [spot(b.x + b.r + 4 * perPixel, beside, 'start'), spot(b.x - b.r - 4 * perPixel, beside, 'end'), spot(b.x, b.y - b.r - 3 * perPixel, 'middle')].filter(({
      box,
      covered,
      bigger
    }) => covered <= 1 && !bigger && box.x >= 0 && box.x + box.w <= map.width && box.y >= 0 && box.y + box.h <= map.height && !boxes.some(o => meet(box, o))).sort((one, other) => one.covered - other.covered);
    if (best) {
      boxes.push(best.box);
      placed.push({
        key: b.key,
        x: best.x,
        y: best.y,
        anchor: best.anchor,
        text: b.name
      });
    }
  });
  return placed;
}
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/worldMap.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */


/** how long a country's map may take before the world map stands in for it */
const MAP_WAIT_MS = 3000;
// one request per page, however many boards and widgets show the map; a file that did not arrive
// is asked for again the next time it is needed
const loads = {};
function getText(url) {
  // a request that hangs would keep the file from being asked for again
  const abortController = new AbortController();
  const timer = setTimeout(() => abortController.abort(), REQUEST_TIMEOUT_MS);
  return fetch(url, {
    credentials: 'same-origin',
    signal: abortController.signal
  }).then(r => {
    if (r.status === 404 || r.status === 410) {
      return '';
    }
    if (!r.ok) {
      throw new Error(`HTTP ${r.status}`);
    }
    return r.text();
  }).finally(() => clearTimeout(timer));
}
/**
 * A map of Matomo, parsed; null without a URL and when Matomo lacks the file or it is unusable.
 * Rejects when the request failed: asked again later, the map may come.
 */
function loadWorldMap(url, get = getText) {
  if (!url) {
    return Promise.resolve(null);
  }
  if (!loads[url]) {
    loads[url] = get(url).then(parseWorldMap).catch(e => {
      delete loads[url];
      throw e;
    });
  }
  return loads[url];
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkLiveDashboard/vue/src/LiveMap.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */



const MAX_LABELS = 8;
/** city names in screen pixels, whatever size the map is drawn at */
const LABEL_PX = 13;
/** a country shaded as a whole: its regions are unknown on the map, or it is drawn as one area */
const WHOLE_OPACITY = 0.6;
const round = n => Math.round(n * 100) / 100;
/* harmony default export */ var LiveMapvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    title: {
      type: String,
      required: true
    },
    windowLabel: {
      type: String,
      default: ''
    },
    /** Matomo's world map; the country maps lie beside it (DEU.svg) */
    url: {
      type: String,
      default: ''
    },
    /** the open country (Matomo's code, de); '' for the world map */
    country: {
      type: String,
      default: ''
    },
    countries: {
      type: Array,
      default: () => []
    },
    regions: {
      type: Array,
      default: () => []
    },
    cities: {
      type: Array,
      default: () => []
    },
    texts: {
      type: Object,
      default: () => ({})
    },
    /** the regions and cities are projected from a sample of the visits */
    estimated: {
      type: Boolean,
      default: false
    },
    /** regions and cities were not read: what to say about it, '' when they were */
    reduced: {
      type: String,
      default: ''
    },
    /** changes with every new count of the lists: the time to ask again for a map that failed */
    revision: {
      type: String,
      default: ''
    },
    /** "Bayern: 6 visits" */
    visits: {
      type: Function,
      default: (label, count) => `${label}: ${count}`
    }
  },
  emits: ['select', 'missing'],
  data() {
    return {
      world: null,
      countryMap: null,
      /** the country countryMap shows: the last one while the next one's map is on its way */
      mapCode: '',
      /** Matomo has no map of the open country */
      missing: false,
      /** the open country's map failed or takes long: the world map stands in for it */
      failed: false,
      /** runs while the open country's map is on its way */
      waiting: undefined,
      /** the drawn box in pixels: keeps bubbles and names the same size on every map */
      drawnWidth: 0,
      drawnHeight: 0,
      observer: null
    };
  },
  computed: {
    code() {
      return this.country.toLowerCase();
    },
    shown() {
      return this.code === '' || this.failed && !this.countryMap ? this.world : this.countryMap;
    },
    /** heading, shades and cities belong to the map on the screen */
    drawnCode() {
      return this.countryMap ? this.mapCode : this.code;
    },
    countryRow() {
      return this.countries.find(row => row.code.toLowerCase() === this.drawnCode);
    },
    heading() {
      // the world map standing in for a country is not that country
      return this.countryRow && this.shown !== this.world ? this.countryRow.title : '';
    },
    unitsPerPixel() {
      if (!this.shown) {
        return 1;
      }
      const {
        width,
        height
      } = this.shown.view;
      return unitsPerPixel(width, height, this.drawnWidth, this.drawnHeight);
    },
    /** the world's countries or the open country's regions, shaded by their visits */
    areas() {
      const map = this.shown;
      if (!map) {
        return [];
      }
      if (this.countryMap && map === this.countryMap) {
        const counts = {};
        this.knownRegions.forEach(r => {
          const key = r.region.toUpperCase();
          counts[key] = (counts[key] || 0) + r.count;
        });
        const max = Math.max(0, ...Object.values(counts));
        if (this.wholeCountry) {
          // one area (Matomo 6 codes small countries __ALL__) or no region codes known on this map
          return map.regions.map((region, index) => ({
            key: `region:${index}`,
            d: region.d,
            iso: '',
            opacity: WHOLE_OPACITY,
            title: this.heading
          }));
        }
        return map.regions.map((region, index) => {
          const count = counts[region.code.toUpperCase()] || 0;
          return {
            key: `region:${index}`,
            d: region.d,
            iso: '',
            opacity: round(shade(count, max)),
            title: count > 0 ? this.visits(region.name, count) : region.name
          };
        });
      }
      const rows = {};
      this.countries.forEach(row => {
        const code = iso3(row.code);
        if (code !== '' && row.count > 0) {
          rows[code] = row;
        }
      });
      const max = Math.max(0, ...Object.values(rows).map(row => row.count));
      return map.countries.map((country, index) => {
        const row = rows[country.iso];
        return {
          key: `country:${index}`,
          d: country.d,
          iso: country.iso,
          opacity: row ? round(shade(row.count, max)) : 0,
          title: row ? row.title : ''
        };
      });
    },
    /**
     * the open country's visits by region; those without one belong to none (an area without a code
     * would take them all)
     */
    knownRegions() {
      return this.regions.filter(r => r.country.toLowerCase() === this.drawnCode && r.count > 0 && r.region !== '');
    },
    /** visits in the open country, none in a region its map knows: shade it as a whole */
    wholeCountry() {
      const map = this.countryMap;
      if (!map || this.code === '' || !this.countryRow || this.countryRow.count <= 0) {
        return false;
      }
      const codes = new Set(this.knownRegions.map(r => r.region.toUpperCase()));
      return !map.regions.some(region => codes.has(region.code.toUpperCase()));
    },
    /** why a map with regions shades none of them (a one-area country needs no note) */
    regionsNote() {
      if (!this.wholeCountry || !this.countryMap || this.countryMap.regions.length <= 1) {
        return '';
      }
      const {
        noRegions,
        noRegion
      } = this.texts;
      return this.reduced || (this.knownRegions.length ? noRegions : noRegion) || '';
    },
    legendShown() {
      const {
        legend,
        hint
      } = this.texts;
      return !!this.shown && !this.missing && !!(legend || hint) && !(this.countryMap && this.reduced);
    },
    /** the box of the open country's regions: a city stored with a place outside it is left out */
    countryBox() {
      return this.countryMap ? pathsBox(this.countryMap.regions.map(r => r.d)) : null;
    },
    /** the open country's cities at their place; none on the world map */
    bubbles() {
      const map = this.countryMap;
      const box = this.countryBox;
      if (!map || !box || this.code === '') {
        return [];
      }
      const cities = this.cities.filter(c => c.country.toLowerCase() === this.drawnCode && Number.isFinite(c.lat) && Number.isFinite(c.lon));
      const max = Math.max(0, ...cities.map(c => c.count));
      // the big ones first, so the small ones stay on top and can be pointed at
      return [...cities].sort((a, b) => b.count - a.count).map(city => {
        const [x, y] = project(map.view, city.lon, city.lat);
        return {
          key: city.key,
          x: round(x),
          y: round(y),
          r: round(bubbleRadius(city.count, max, this.unitsPerPixel)),
          title: city.title,
          name: city.name
        };
      }).filter(bubble => inside(box, bubble.x, bubble.y));
    },
    labels() {
      const upp = this.unitsPerPixel;
      // the bubbles come biggest first; names that would overlap give way
      const map = this.shown ? this.shown.view : {
        width: 0,
        height: 0
      };
      return placeLabels(this.bubbles, LABEL_PX, upp, map, MAX_LABELS).map(label => ({
        key: label.key,
        x: round(label.x),
        y: round(label.y),
        anchor: label.anchor,
        size: round(LABEL_PX * upp),
        halo: round(3 * upp),
        text: label.text
      }));
    }
  },
  watch: {
    country() {
      this.loadCountry();
    },
    revision() {
      if (!this.world) {
        this.loadWorld();
      } else if (this.failed) {
        this.loadCountry();
      }
    }
  },
  mounted() {
    this.loadWorld();
  },
  beforeUnmount() {
    clearTimeout(this.waiting);
    if (this.observer) {
      this.observer.disconnect();
    }
  },
  methods: {
    loadWorld() {
      loadWorldMap(this.url).then(world => {
        if (world && !this.world) {
          this.world = world;
          this.loadCountry();
        }
      }, () => undefined);
    },
    /**
     * The open country's map; the one shown stays for a moment until the next is there (no
     * flicker), then the world map stands in.
     */
    loadCountry() {
      clearTimeout(this.waiting);
      const code = iso3(this.code);
      if (this.code === '' || code === '' || !this.world) {
        this.countryMap = null;
        this.failed = false;
        this.missing = this.code !== '' && code === '' && this.world !== null;
        if (this.missing) {
          this.$emit('missing', this.code);
        }
        this.$nextTick(() => this.observe());
        return;
      }
      const requested = this.code;
      const standIn = () => {
        this.countryMap = null;
        this.failed = true;
        this.missing = false;
        this.$nextTick(() => this.observe());
      };
      this.missing = false;
      this.waiting = setTimeout(standIn, MAP_WAIT_MS);
      loadWorldMap(this.url.replace(/world\.svg$/, `${code}.svg`)).then(map => {
        if (requested !== this.code) {
          return;
        }
        clearTimeout(this.waiting);
        this.countryMap = map;
        this.mapCode = requested;
        this.failed = false;
        this.missing = map === null;
        if (this.missing) {
          this.$emit('missing', requested);
        }
        this.$nextTick(() => this.observe());
      }, () => {
        if (requested === this.code) {
          clearTimeout(this.waiting);
          standIn();
        }
      });
    },
    observe() {
      const svg = this.$refs.svg;
      if (this.observer) {
        this.observer.disconnect();
        this.observer = null;
      }
      if (!svg || typeof ResizeObserver !== 'function') {
        return;
      }
      this.observer = new ResizeObserver(entries => {
        this.drawnWidth = entries[0].contentRect.width;
        this.drawnHeight = entries[0].contentRect.height;
      });
      this.observer.observe(svg);
    },
    /** On the world map a click on a country opens it. */
    onClick(event) {
      if (this.shown !== this.world) {
        return;
      }
      const place = event.target.closest('[data-iso]');
      const code = place ? iso2(place.getAttribute('data-iso') || '') : '';
      if (code !== '' && code === this.code) {
        // open already, but its map failed: the board would see no change
        this.loadCountry();
      } else if (code !== '') {
        this.$emit('select', code);
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/LiveMap.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/LiveMap.vue



LiveMapvue_type_script_lang_ts.render = LiveMapvue_type_template_id_4c5dd04e_render

/* harmony default export */ var LiveMap = (LiveMapvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkLiveDashboard/vue/src/LiveLog.vue?vue&type=template&id=5235e6f0

const LiveLogvue_type_template_id_5235e6f0_hoisted_1 = {
  class: "fwld-panel__head"
};
const LiveLogvue_type_template_id_5235e6f0_hoisted_2 = {
  class: "fwld-panel__title"
};
const LiveLogvue_type_template_id_5235e6f0_hoisted_3 = {
  key: 0,
  class: "fwld-log__scroll"
};
const LiveLogvue_type_template_id_5235e6f0_hoisted_4 = {
  class: "fwld-log__table"
};
const LiveLogvue_type_template_id_5235e6f0_hoisted_5 = {
  key: 0
};
const LiveLogvue_type_template_id_5235e6f0_hoisted_6 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("col", {
  class: "fwld-log__col-time"
}, null, -1);
const LiveLogvue_type_template_id_5235e6f0_hoisted_7 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("col", null, null, -1);
const LiveLogvue_type_template_id_5235e6f0_hoisted_8 = {
  key: 0,
  class: "fwld-log__col-num"
};
const LiveLogvue_type_template_id_5235e6f0_hoisted_9 = {
  key: 1
};
const LiveLogvue_type_template_id_5235e6f0_hoisted_10 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("col", {
  class: "fwld-log__col-time"
}, null, -1);
const LiveLogvue_type_template_id_5235e6f0_hoisted_11 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("col", {
  class: "fwld-log__col-duration"
}, null, -1);
const LiveLogvue_type_template_id_5235e6f0_hoisted_12 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("col", {
  class: "fwld-log__col-country"
}, null, -1);
const LiveLogvue_type_template_id_5235e6f0_hoisted_13 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("col", {
  class: "fwld-log__col-source"
}, null, -1);
const LiveLogvue_type_template_id_5235e6f0_hoisted_14 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("col", {
  class: "fwld-log__col-device"
}, null, -1);
const LiveLogvue_type_template_id_5235e6f0_hoisted_15 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("col", null, null, -1);
const LiveLogvue_type_template_id_5235e6f0_hoisted_16 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("col", {
  class: "fwld-log__col-num"
}, null, -1);
const LiveLogvue_type_template_id_5235e6f0_hoisted_17 = {
  key: 2
};
const LiveLogvue_type_template_id_5235e6f0_hoisted_18 = {
  scope: "col"
};
const LiveLogvue_type_template_id_5235e6f0_hoisted_19 = ["title"];
const LiveLogvue_type_template_id_5235e6f0_hoisted_20 = ["title"];
const LiveLogvue_type_template_id_5235e6f0_hoisted_21 = {
  scope: "col"
};
const _hoisted_22 = ["title"];
const _hoisted_23 = ["title"];
const _hoisted_24 = {
  key: 0,
  scope: "col",
  class: "fwld-log__num"
};
const _hoisted_25 = {
  scope: "col"
};
const _hoisted_26 = {
  class: "fwld-log__hidden"
};
const _hoisted_27 = {
  key: 3
};
const _hoisted_28 = {
  scope: "col"
};
const _hoisted_29 = {
  scope: "col"
};
const _hoisted_30 = {
  scope: "col"
};
const _hoisted_31 = {
  scope: "col"
};
const _hoisted_32 = {
  scope: "col"
};
const _hoisted_33 = {
  scope: "col"
};
const _hoisted_34 = {
  scope: "col",
  class: "fwld-log__num"
};
const _hoisted_35 = {
  class: "fwld-log__hidden"
};
const _hoisted_36 = {
  class: "fwld-log__line"
};
const _hoisted_37 = {
  class: "fwld-log__line fwld-log__sub"
};
const _hoisted_38 = ["title"];
const _hoisted_39 = {
  class: "fwld-log__line"
};
const _hoisted_40 = {
  class: "fwld-log__line fwld-log__sub"
};
const _hoisted_41 = {
  key: 0,
  class: "fwld-log__num"
};
const _hoisted_42 = {
  class: "fwld-log__marks"
};
const _hoisted_43 = {
  class: "fwld-log__slots"
};
const _hoisted_44 = ["src", "alt", "title"];
const _hoisted_45 = {
  class: "fwld-log__duration"
};
const _hoisted_46 = ["title"];
const _hoisted_47 = ["title"];
const _hoisted_48 = ["title"];
const _hoisted_49 = ["title"];
const _hoisted_50 = {
  class: "fwld-log__num"
};
const _hoisted_51 = ["src", "alt", "title"];
const _hoisted_52 = {
  key: 2,
  class: "fwld-panel__empty"
};
function LiveLogvue_type_template_id_5235e6f0_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Placeholder = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Placeholder");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwld-panel fwld-log", {
      'fwld-log--narrow': _ctx.narrow
    }])
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("header", LiveLogvue_type_template_id_5235e6f0_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", LiveLogvue_type_template_id_5235e6f0_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.title), 1)]), _ctx.rows.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", LiveLogvue_type_template_id_5235e6f0_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("table", LiveLogvue_type_template_id_5235e6f0_hoisted_4, [_ctx.narrow ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("colgroup", LiveLogvue_type_template_id_5235e6f0_hoisted_5, [LiveLogvue_type_template_id_5235e6f0_hoisted_6, LiveLogvue_type_template_id_5235e6f0_hoisted_7, !_ctx.tiny ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("col", LiveLogvue_type_template_id_5235e6f0_hoisted_8)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("col", {
    style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({
      width: `${_ctx.markWidth}px`
    })
  }, null, 4)])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("colgroup", LiveLogvue_type_template_id_5235e6f0_hoisted_9, [LiveLogvue_type_template_id_5235e6f0_hoisted_10, LiveLogvue_type_template_id_5235e6f0_hoisted_11, LiveLogvue_type_template_id_5235e6f0_hoisted_12, LiveLogvue_type_template_id_5235e6f0_hoisted_13, LiveLogvue_type_template_id_5235e6f0_hoisted_14, LiveLogvue_type_template_id_5235e6f0_hoisted_15, LiveLogvue_type_template_id_5235e6f0_hoisted_16, (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.shownIcons, icon => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("col", {
      key: icon.key,
      class: "fwld-log__col-icon"
    });
  }), 128))])), _ctx.narrow ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("thead", LiveLogvue_type_template_id_5235e6f0_hoisted_17, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", LiveLogvue_type_template_id_5235e6f0_hoisted_18, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    class: "fwld-log__line",
    title: _ctx.heads.time
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.heads.time), 9, LiveLogvue_type_template_id_5235e6f0_hoisted_19), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    class: "fwld-log__line",
    title: _ctx.heads.duration
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.heads.duration), 9, LiveLogvue_type_template_id_5235e6f0_hoisted_20)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", LiveLogvue_type_template_id_5235e6f0_hoisted_21, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    class: "fwld-log__line",
    title: _ctx.heads.country
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.heads.country), 9, _hoisted_22), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    class: "fwld-log__line",
    title: _ctx.heads.source
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.heads.source), 9, _hoisted_23)]), !_ctx.tiny ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("th", _hoisted_24, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.heads.actions), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", _hoisted_25, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_26, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.heads.marks), 1)])])])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("thead", _hoisted_27, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", _hoisted_28, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.heads.time), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", _hoisted_29, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.heads.duration), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", _hoisted_30, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.heads.country), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", _hoisted_31, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.heads.source), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", _hoisted_32, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.heads.device), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", _hoisted_33, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.heads.page), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", _hoisted_34, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.heads.actions), 1), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.shownIcons, icon => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("th", {
      key: icon.key,
      scope: "col"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_35, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(icon.label), 1)]);
  }), 128))])])), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tbody", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.rows, row => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", {
      key: row.key,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])({
        'fwld-flash': _ctx.fresh.has(row.key)
      })
    }, [_ctx.narrow ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_36, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.time), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_37, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.duration), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      title: `${row.country}, ${_ctx.fullSource(row)}`
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_39, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.country), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_40, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.source), 1)], 8, _hoisted_38), !_ctx.tiny ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("td", _hoisted_41, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.actions), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", _hoisted_42, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_43, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.shownIcons, icon => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
        key: icon.key,
        class: "fwld-log__slot"
      }, [row.icons.includes(icon.key) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
        key: 0,
        src: icon.src,
        width: "16",
        height: "16",
        alt: icon.label,
        title: icon.label
      }, null, 8, _hoisted_44)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
    }), 128))])])], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 1
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.time), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", _hoisted_45, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.duration), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      title: row.country
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.country), 9, _hoisted_46), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      title: _ctx.fullSource(row)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.source), 9, _hoisted_47), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      title: row.device
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.device), 9, _hoisted_48), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      class: "fwld-log__page",
      title: row.pageTitle
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.page), 9, _hoisted_49), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", _hoisted_50, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.actions), 1), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.shownIcons, icon => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("td", {
        key: icon.key,
        class: "fwld-log__icon"
      }, [row.icons.includes(icon.key) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
        key: 0,
        src: icon.src,
        width: "16",
        height: "16",
        alt: icon.label,
        title: icon.label
      }, null, 8, _hoisted_51)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
    }), 128))], 64))], 2);
  }), 128))])])])) : _ctx.loading ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Placeholder, {
    key: 1,
    rows: 6
  })) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", _hoisted_52, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.emptyText), 1))], 2);
}
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/LiveLog.vue?vue&type=template&id=5235e6f0

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkLiveDashboard/vue/src/LiveLog.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */




/* harmony default export */ var LiveLogvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    Placeholder: Placeholder
  },
  props: {
    title: {
      type: String,
      required: true
    },
    rows: {
      type: Array,
      required: true
    },
    heads: {
      type: Object,
      required: true
    },
    icons: {
      type: Array,
      default: () => []
    },
    emptyText: {
      type: String,
      default: ''
    },
    /** no answer yet: placeholders instead of the empty text */
    loading: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      previous: null,
      /** the kinds of icons a visit had since the panel is open */
      seenIcons: [],
      fresh: new Set(),
      // the panel's content width, measured; 0 until then
      width: 0,
      observer: null
    };
  },
  computed: {
    narrow() {
      return logNarrow(this.width);
    },
    tiny() {
      return logTiny(this.width, this.markWidth);
    },
    markWidth() {
      // 16 px icons with 2 px between them, and 4 px to the panel's edge
      return markColumns(this.shownIcons.length) * 18 + 4;
    },
    /** a column only for the kinds seen: the others would take room from country and source */
    shownIcons() {
      return this.icons.filter(icon => this.seenIcons.includes(icon.key));
    },
    rowIcons() {
      return Array.from(new Set(this.rows.flatMap(row => row.icons))).join('\n');
    },
    // one string, so the watcher runs when the visits shown change, not for every answer that
    // brings the same rows again
    rowKeys() {
      return this.rows.map(row => row.key).join('\n');
    }
  },
  mounted() {
    if (typeof ResizeObserver === 'function') {
      this.observer = new ResizeObserver(entries => {
        this.width = Math.round(entries[0].contentRect.width);
      });
      this.observer.observe(this.$el);
    }
  },
  beforeUnmount() {
    if (this.observer) {
      this.observer.disconnect();
    }
  },
  methods: {
    /** the source with its channel, for the tooltip: the cell may cut the source */
    fullSource(row) {
      return row.channel === '' || row.channel === row.source ? row.source : `${row.source} (${row.channel})`;
    }
  },
  watch: {
    // a kind keeps its column once shown, so the columns do not jump with every answer
    rowIcons: {
      immediate: true,
      handler(joined) {
        const added = joined.split('\n').filter(key => key && !this.seenIcons.includes(key));
        if (added.length) {
          this.seenIcons = [...this.seenIcons, ...added];
        }
      }
    },
    rowKeys: {
      immediate: true,
      handler(joined) {
        const keys = joined === '' ? [] : joined.split('\n');
        this.fresh = freshKeys(this.previous, keys);
        this.previous = new Set(keys);
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/LiveLog.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/LiveLog.vue



LiveLogvue_type_script_lang_ts.render = LiveLogvue_type_template_id_5235e6f0_render

/* harmony default export */ var LiveLog = (LiveLogvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkLiveDashboard/vue/src/PulseStrip.vue?vue&type=template&id=7c1157e0

const PulseStripvue_type_template_id_7c1157e0_hoisted_1 = {
  class: "fwld-pulse"
};
const PulseStripvue_type_template_id_7c1157e0_hoisted_2 = ["title"];
const PulseStripvue_type_template_id_7c1157e0_hoisted_3 = {
  key: 0,
  class: "fwld-skeleton fwld-skeleton--number",
  "aria-hidden": "true"
};
const PulseStripvue_type_template_id_7c1157e0_hoisted_4 = {
  key: 1,
  class: "fwld-pulse__number"
};
const PulseStripvue_type_template_id_7c1157e0_hoisted_5 = {
  class: "fwld-pulse__label"
};
const PulseStripvue_type_template_id_7c1157e0_hoisted_6 = {
  class: "fwld-pulse__spark"
};
const PulseStripvue_type_template_id_7c1157e0_hoisted_7 = {
  class: "fwld-spark__chart"
};
const PulseStripvue_type_template_id_7c1157e0_hoisted_8 = {
  class: "fwld-spark__axis",
  "aria-hidden": "true"
};
const PulseStripvue_type_template_id_7c1157e0_hoisted_9 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, "0", -1);
const PulseStripvue_type_template_id_7c1157e0_hoisted_10 = {
  class: "fwld-spark__plot"
};
const PulseStripvue_type_template_id_7c1157e0_hoisted_11 = ["aria-label"];
const PulseStripvue_type_template_id_7c1157e0_hoisted_12 = ["x", "y", "width", "height"];
const PulseStripvue_type_template_id_7c1157e0_hoisted_13 = ["aria-label"];
const PulseStripvue_type_template_id_7c1157e0_hoisted_14 = ["aria-pressed", "aria-label", "aria-describedby", "title", "tabindex", "onClick", "onFocus"];
const PulseStripvue_type_template_id_7c1157e0_hoisted_15 = {
  class: "fwld-spark__times",
  "aria-hidden": "true"
};
const PulseStripvue_type_template_id_7c1157e0_hoisted_16 = {
  class: "fwld-pulse__caption"
};
const PulseStripvue_type_template_id_7c1157e0_hoisted_17 = ["title"];
const PulseStripvue_type_template_id_7c1157e0_hoisted_18 = {
  key: 0,
  class: "fwld-mark"
};
const PulseStripvue_type_template_id_7c1157e0_hoisted_19 = ["id"];
const PulseStripvue_type_template_id_7c1157e0_hoisted_20 = ["aria-label", "aria-describedby", "title"];
const PulseStripvue_type_template_id_7c1157e0_hoisted_21 = ["aria-labelledby", "title"];
const PulseStripvue_type_template_id_7c1157e0_hoisted_22 = ["id"];
const PulseStripvue_type_template_id_7c1157e0_hoisted_23 = {
  key: 0,
  class: "fwld-kpis__note"
};
const PulseStripvue_type_template_id_7c1157e0_hoisted_24 = {
  class: "fwld-kpis__cells"
};
const PulseStripvue_type_template_id_7c1157e0_hoisted_25 = {
  class: "fwld-kpis__label"
};
const PulseStripvue_type_template_id_7c1157e0_hoisted_26 = ["title"];
const PulseStripvue_type_template_id_7c1157e0_hoisted_27 = {
  key: 0,
  class: "fwld-skeleton fwld-skeleton--value",
  "aria-hidden": "true"
};
const PulseStripvue_type_template_id_7c1157e0_hoisted_28 = {
  key: 0,
  class: "fwld-approx",
  "aria-hidden": "true"
};
const PulseStripvue_type_template_id_7c1157e0_hoisted_29 = {
  key: 1,
  class: "fwld-visually-hidden"
};
const PulseStripvue_type_template_id_7c1157e0_hoisted_30 = ["title"];
const PulseStripvue_type_template_id_7c1157e0_hoisted_31 = {
  class: "fwld-visually-hidden"
};
function PulseStripvue_type_template_id_7c1157e0_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _directive_flash = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveDirective"])("flash");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", PulseStripvue_type_template_id_7c1157e0_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
    class: "fwld-pulse__now",
    title: _ctx.activeHelp
  }, [_ctx.loading ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PulseStripvue_type_template_id_7c1157e0_hoisted_3)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])((Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PulseStripvue_type_template_id_7c1157e0_hoisted_4, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.shownNumber), 1)])), [[_directive_flash, _ctx.activeNow]]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", PulseStripvue_type_template_id_7c1157e0_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.activeLabel), 1)], 8, PulseStripvue_type_template_id_7c1157e0_hoisted_2), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("figure", PulseStripvue_type_template_id_7c1157e0_hoisted_6, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PulseStripvue_type_template_id_7c1157e0_hoisted_7, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", PulseStripvue_type_template_id_7c1157e0_hoisted_8, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.scaleTop), 1), PulseStripvue_type_template_id_7c1157e0_hoisted_9]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PulseStripvue_type_template_id_7c1157e0_hoisted_10, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("svg", {
    class: "fwld-spark",
    viewBox: "0 0 300 64",
    preserveAspectRatio: "none",
    role: "img",
    "aria-label": _ctx.sparkSummary
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.bars, (bar, i) => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("rect", {
      key: i,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwld-spark__bar", {
        'fwld-spark__bar--current': bar.current,
        'fwld-spark__bar--since': _ctx.marked > 0 && _ctx.minutes[i] >= _ctx.marked
      }]),
      x: i * _ctx.slot + 1,
      y: 64 - _ctx.barHeight(bar.height),
      width: _ctx.slot - 2,
      height: _ctx.barHeight(bar.height)
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("title", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.barTitles[i]), 1)], 10, PulseStripvue_type_template_id_7c1157e0_hoisted_12);
  }), 128))], 8, PulseStripvue_type_template_id_7c1157e0_hoisted_11)), _ctx.markable && _ctx.minutes.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 0,
    ref: "picks",
    class: "fwld-spark__picks",
    role: "group",
    "aria-label": _ctx.markHint,
    onKeydown: _cache[0] || (_cache[0] = (...args) => _ctx.onKey && _ctx.onKey(...args))
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.minutes, (minute, i) => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: minute,
      type: "button",
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwld-spark__pick", {
        'fwld-spark__pick--marked': minute === _ctx.marked
      }]),
      "aria-pressed": minute === _ctx.marked ? 'true' : 'false',
      "aria-label": _ctx.barTitles[i],
      "aria-describedby": minute === _ctx.marked ? `${_ctx.uid}-mark` : undefined,
      title: `${_ctx.barTitles[i]}\n${_ctx.markHint}`,
      tabindex: i === _ctx.stop ? 0 : -1,
      onClick: $event => _ctx.$emit('mark', minute),
      onFocus: $event => _ctx.cursor = minute
    }, null, 42, PulseStripvue_type_template_id_7c1157e0_hoisted_14);
  }), 128))], 40, PulseStripvue_type_template_id_7c1157e0_hoisted_13)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PulseStripvue_type_template_id_7c1157e0_hoisted_15, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.timeLabels[0]), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.timeLabels[1]), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.timeLabels[2]), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("figcaption", PulseStripvue_type_template_id_7c1157e0_hoisted_16, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.sparkLabel) + " ", 1), _ctx.markable && _ctx.markSet !== '' && _ctx.marked === 0 && _ctx.minutes.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "fwld-mark__set",
    title: _ctx.markHint,
    onClick: _cache[1] || (_cache[1] = $event => _ctx.markAndFocus(_ctx.minutes[_ctx.minutes.length - 1], '.fwld-mark__remove'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.markSet), 9, PulseStripvue_type_template_id_7c1157e0_hoisted_17)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.markable && _ctx.marked > 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", PulseStripvue_type_template_id_7c1157e0_hoisted_18, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    id: `${_ctx.uid}-mark`
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.markText), 9, PulseStripvue_type_template_id_7c1157e0_hoisted_19), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwld-mark__remove",
    "aria-label": _ctx.markRemove,
    "aria-describedby": `${_ctx.uid}-mark`,
    title: _ctx.markRemove,
    onClick: _cache[2] || (_cache[2] = $event => _ctx.markAndFocus(_ctx.marked, '.fwld-spark__pick[tabindex=\'0\']'))
  }, "×", 8, PulseStripvue_type_template_id_7c1157e0_hoisted_20)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwld-kpis", {
      'fwld-kpis--row': _ctx.layout.oneRow
    }])
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.groups, (group, g) => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
      key: group.key,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwld-kpis__group", `fwld-kpis__group--cols${_ctx.layout.columns[g]}`]),
      role: "group",
      "aria-labelledby": `${_ctx.uid}-${g}`,
      title: group.help
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", {
      id: `${_ctx.uid}-${g}`,
      class: "fwld-kpis__heading"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(group.title) + " ", 1), group.note ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PulseStripvue_type_template_id_7c1157e0_hoisted_23, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(group.note), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 8, PulseStripvue_type_template_id_7c1157e0_hoisted_22), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dl", PulseStripvue_type_template_id_7c1157e0_hoisted_24, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(group.cells, kpi => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
        key: kpi.key,
        class: "fwld-kpis__item"
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", PulseStripvue_type_template_id_7c1157e0_hoisted_25, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(kpi.label), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])((Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("dd", {
        class: "fwld-kpis__value",
        title: kpi.estimated && !kpi.waiting ? _ctx.estimatedText : undefined
      }, [kpi.waiting ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PulseStripvue_type_template_id_7c1157e0_hoisted_27)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: 1
      }, [kpi.estimated ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PulseStripvue_type_template_id_7c1157e0_hoisted_28, "≈")) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), kpi.estimated ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PulseStripvue_type_template_id_7c1157e0_hoisted_29, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.spokenEstimate), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(kpi.value), 1)], 64))], 8, PulseStripvue_type_template_id_7c1157e0_hoisted_26)), [[_directive_flash, kpi.waiting ? null : kpi.value]]), kpi.change && !kpi.waiting ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("dd", {
        key: 0,
        class: "fwld-kpis__change",
        title: kpi.change.help
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
        class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwld-kpis__percent", `fwld-kpis__percent--${kpi.change.direction}`])
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(kpi.change.percent), 3), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(kpi.change.against) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", PulseStripvue_type_template_id_7c1157e0_hoisted_31, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(kpi.change.help), 1)], 8, PulseStripvue_type_template_id_7c1157e0_hoisted_30)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
    }), 128))])], 10, PulseStripvue_type_template_id_7c1157e0_hoisted_21);
  }), 128))], 2)]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/PulseStrip.vue?vue&type=template&id=7c1157e0

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkLiveDashboard/vue/src/PulseStrip.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */




const COUNT_MS = 700;
/** numbers the bands of a page, for the ids of their group headings */
let bands = 0;
/* harmony default export */ var PulseStripvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  directives: {
    flash: flash
  },
  emits: ['mark'],
  props: {
    activeNow: {
      type: Number,
      required: true
    },
    activeLabel: {
      type: String,
      required: true
    },
    activeHelp: {
      type: String,
      default: ''
    },
    bars: {
      type: Array,
      required: true
    },
    barTitles: {
      type: Array,
      required: true
    },
    scaleTop: {
      type: String,
      required: true
    },
    timeLabels: {
      type: Array,
      required: true
    },
    sparkLabel: {
      type: String,
      required: true
    },
    /** the Unix time each bar's minute starts */
    minutes: {
      type: Array,
      default: () => []
    },
    /** a click on a minute sets the start mark (event mark), on the marked one it removes it */
    markable: {
      type: Boolean,
      default: false
    },
    /** the marked minute, 0 without a mark */
    marked: {
      type: Number,
      default: 0
    },
    markText: {
      type: String,
      default: ''
    },
    markHint: {
      type: String,
      default: ''
    },
    /** the button that marks the running minute, '' for none */
    markSet: {
      type: String,
      default: ''
    },
    markRemove: {
      type: String,
      default: ''
    },
    sparkSummary: {
      type: String,
      required: true
    },
    groups: {
      type: Array,
      required: true
    },
    /** the width of the band as measured (px), 0 before */
    bandWidth: {
      type: Number,
      default: 0
    },
    /** the newest numbers are not there yet: a placeholder for the active number */
    loading: {
      type: Boolean,
      default: false
    },
    /** what ≈ means, as tooltip and for screen readers */
    estimatedText: {
      type: String,
      default: ''
    }
  },
  data() {
    bands += 1;
    return {
      shown: this.activeNow,
      frame: 0,
      uid: `fwld-kpis-${bands}`,
      /** the minute the keyboard is on, 0 before */
      cursor: 0
    };
  },
  computed: {
    /** the active number as shown, null while its placeholder stands */
    activeShown() {
      return this.loading ? null : this.activeNow;
    },
    shownNumber() {
      return formatNumber(this.shown, pageLanguage());
    },
    /** the minute the Tab key reaches: the last visited, the marked one, else the running one */
    stop() {
      const at = [this.cursor, this.marked].map(minute => this.minutes.indexOf(minute)).find(index => index !== -1);
      return at !== null && at !== void 0 ? at : this.minutes.length - 1;
    },
    slot() {
      return 300 / Math.max(1, this.bars.length);
    },
    /** what screen readers hear before an estimated number, with a space before the number */
    spokenEstimate() {
      return `${this.estimatedText} `;
    },
    layout() {
      return bandLayout(this.bandWidth, this.groups.map(group => group.cells.length));
    }
  },
  watch: {
    activeShown(next, previous) {
      window.cancelAnimationFrame(this.frame);
      // the first number after the placeholder shows at once: counting up from 0 would claim a rise
      if (next === null || previous === null || prefersReducedMotion() || typeof window.requestAnimationFrame !== 'function') {
        this.shown = next !== null && next !== void 0 ? next : 0;
        return;
      }
      const from = previous;
      const to = next;
      const start = performance.now();
      const step = time => {
        const progress = (time - start) / COUNT_MS;
        this.shown = tweenValue(from, to, progress);
        if (progress < 1) {
          this.frame = window.requestAnimationFrame(step);
        }
      };
      this.frame = window.requestAnimationFrame(step);
    }
  },
  beforeUnmount() {
    window.cancelAnimationFrame(this.frame);
  },
  methods: {
    /** both buttons go with the click: the focus moves on to what takes their place */
    markAndFocus(minute, next) {
      this.$emit('mark', minute);
      this.$nextTick(() => {
        const target = this.$el.querySelector(next);
        if (target) {
          target.focus({
            preventScroll: true
          });
        }
      });
    },
    onKey(event) {
      const last = this.minutes.length - 1;
      const next = {
        ArrowLeft: Math.max(0, this.stop - 1),
        ArrowRight: Math.min(last, this.stop + 1),
        Home: 0,
        End: last
      };
      if (!(event.key in next)) {
        return;
      }
      event.preventDefault();
      const picks = this.$refs.picks.querySelectorAll('button');
      picks[next[event.key]].focus();
    },
    barHeight(percent) {
      // a minute without hits still shows a hairline, so the time axis stays readable
      return Math.max(1, percent / 100 * 62);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/PulseStrip.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/PulseStrip.vue



PulseStripvue_type_script_lang_ts.render = PulseStripvue_type_template_id_7c1157e0_render

/* harmony default export */ var PulseStrip = (PulseStripvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkLiveDashboard/vue/src/SegmentedSwitch.vue?vue&type=template&id=766b0e30

const SegmentedSwitchvue_type_template_id_766b0e30_hoisted_1 = ["aria-label"];
const SegmentedSwitchvue_type_template_id_766b0e30_hoisted_2 = ["aria-checked", "tabindex", "title", "aria-label", "onClick"];
const SegmentedSwitchvue_type_template_id_766b0e30_hoisted_3 = {
  class: "fwld-segmented__label"
};
function SegmentedSwitchvue_type_template_id_766b0e30_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwld-segmented", {
      'fwld-segmented--rows': _ctx.columns > 0 && _ctx.columns < _ctx.options.length
    }]),
    role: "radiogroup",
    "aria-label": _ctx.label,
    onKeydown: _cache[0] || (_cache[0] = (...args) => _ctx.onKey && _ctx.onKey(...args))
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.options, (option, i) => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: option.value,
      type: "button",
      role: "radio",
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwld-segmented__option", {
        'fwld-segmented__option--active': option.value === _ctx.modelValue
      }]),
      "aria-checked": option.value === _ctx.modelValue ? 'true' : 'false',
      tabindex: i === _ctx.activeIndex ? 0 : -1,
      title: option.name || option.label,
      "aria-label": option.name,
      onClick: $event => _ctx.choose(i)
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", SegmentedSwitchvue_type_template_id_766b0e30_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(option.label), 1)], 10, SegmentedSwitchvue_type_template_id_766b0e30_hoisted_2);
  }), 128))], 42, SegmentedSwitchvue_type_template_id_766b0e30_hoisted_1);
}
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/SegmentedSwitch.vue?vue&type=template&id=766b0e30

// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/segmented.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/**
 * How many segments a row of a wrapping segmented switch holds:
 * all of them while their labels fit the available width (or nothing is measured yet), else two.
 * Part of the segmented switch, shared with other plugins: no imports.
 */
function segmentColumns(natural, available, count) {
  return count <= 2 || available <= 0 || natural <= available ? count : 2;
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkLiveDashboard/vue/src/SegmentedSwitch.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */


/**
 * One joined control: a radio group, the chosen segment outlined in the accent. Tab reaches the
 * chosen segment; the arrow keys (around the ends), Home and End choose another. With "wrap" it
 * breaks into rows of two where its labels do not fit; without, it stays one
 * row and cuts long labels (the full label is the title).
 */
/* harmony default export */ var SegmentedSwitchvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    /** a short label takes its full name along ("3", "3 minutes"): tooltip and accessible name */
    options: {
      type: Array,
      required: true
    },
    modelValue: {
      type: String,
      required: true
    },
    label: {
      type: String,
      required: true
    },
    /** may break into rows of two in a narrow panel */
    wrap: {
      type: Boolean,
      default: false
    }
  },
  emits: ['update:modelValue'],
  data() {
    return {
      /** segments per row as measured, 0 before and without "wrap": all in one row */
      columns: 0,
      observer: null,
      remeasure: null
    };
  },
  mounted() {
    if (!this.wrap || typeof ResizeObserver !== 'function') {
      return;
    }
    // the width of the panel the switch sits in (or of its parent): the switch itself shrinks
    const el = this.$el;
    const box = el.closest('.fwld-panel') || el.parentElement;
    if (!box) {
      return;
    }
    this.remeasure = () => this.measure(el, box);
    this.observer = new ResizeObserver(this.remeasure);
    this.observer.observe(box);
    this.remeasure();
  },
  beforeUnmount() {
    if (this.observer) {
      this.observer.disconnect();
    }
  },
  watch: {
    /** other options have other widths */
    options() {
      if (this.remeasure) {
        this.$nextTick(this.remeasure);
      }
    }
  },
  computed: {
    /** the chosen segment, else the first (so Tab still reaches the group) */
    activeIndex() {
      return Math.max(0, this.options.findIndex(o => o.value === this.modelValue));
    }
  },
  methods: {
    measure(el, box) {
      const style = window.getComputedStyle(box);
      const available = box.clientWidth - parseFloat(style.paddingLeft || '0') - parseFloat(style.paddingRight || '0');
      // each label's own width plus the button's padding (in rows of two the buttons stretch to
      // their columns, so their width would keep the switch in two rows), one divider per button
      // and the frame; not the buttons' borders, which differ between one row and rows of two and
      // would let the switch flip at one width
      const natural = Array.from(el.querySelectorAll('button')).reduce((sum, button) => {
        const text = button.querySelector('.fwld-segmented__label');
        const own = text ? text.getBoundingClientRect().width : button.scrollWidth;
        const s = window.getComputedStyle(button);
        const padding = (parseFloat(s.paddingLeft) || 0) + (parseFloat(s.paddingRight) || 0);
        return sum + Math.ceil(own + padding) + 1;
      }, 2);
      this.columns = segmentColumns(natural, available, this.options.length);
    },
    choose(index) {
      const option = this.options[index];
      if (option) {
        this.$emit('update:modelValue', option.value);
      }
    },
    onKey(event) {
      const last = this.options.length - 1;
      const moves = {
        ArrowRight: this.activeIndex === last ? 0 : this.activeIndex + 1,
        ArrowDown: this.activeIndex === last ? 0 : this.activeIndex + 1,
        ArrowLeft: this.activeIndex === 0 ? last : this.activeIndex - 1,
        ArrowUp: this.activeIndex === 0 ? last : this.activeIndex - 1,
        Home: 0,
        End: last
      };
      const next = moves[event.key];
      if (next === undefined) {
        return;
      }
      event.preventDefault();
      this.choose(next);
      // from the DOM: Vue does not promise the order of refs collected in a v-for
      const group = event.currentTarget;
      const segment = group ? group.querySelectorAll('button')[next] : undefined;
      if (segment) {
        segment.focus();
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/SegmentedSwitch.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/SegmentedSwitch.vue



SegmentedSwitchvue_type_script_lang_ts.render = SegmentedSwitchvue_type_template_id_766b0e30_render

/* harmony default export */ var SegmentedSwitch = (SegmentedSwitchvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkLiveDashboard/vue/src/TopList.vue?vue&type=template&id=04ad4b9b

const TopListvue_type_template_id_04ad4b9b_hoisted_1 = {
  class: "fwld-panel"
};
const TopListvue_type_template_id_04ad4b9b_hoisted_2 = {
  class: "fwld-panel__head"
};
const TopListvue_type_template_id_04ad4b9b_hoisted_3 = {
  class: "fwld-panel__title"
};
const TopListvue_type_template_id_04ad4b9b_hoisted_4 = {
  key: 0,
  class: "fwld-panel__window"
};
const TopListvue_type_template_id_04ad4b9b_hoisted_5 = ["title"];
const TopListvue_type_template_id_04ad4b9b_hoisted_6 = {
  class: "fwld-panel__controls"
};
const TopListvue_type_template_id_04ad4b9b_hoisted_7 = {
  key: 0,
  class: "fwld-list"
};
const TopListvue_type_template_id_04ad4b9b_hoisted_8 = ["title", "aria-pressed", "onClick"];
const TopListvue_type_template_id_04ad4b9b_hoisted_9 = ["href", "title", "aria-label"];
const TopListvue_type_template_id_04ad4b9b_hoisted_10 = ["title"];
const TopListvue_type_template_id_04ad4b9b_hoisted_11 = ["title"];
const TopListvue_type_template_id_04ad4b9b_hoisted_12 = {
  class: "fwld-visually-hidden"
};
const TopListvue_type_template_id_04ad4b9b_hoisted_13 = {
  class: "fwld-list__count"
};
const TopListvue_type_template_id_04ad4b9b_hoisted_14 = {
  class: "fwld-list__bar",
  "aria-hidden": "true"
};
const TopListvue_type_template_id_04ad4b9b_hoisted_15 = {
  key: 2,
  class: "fwld-panel__empty"
};
function TopListvue_type_template_id_04ad4b9b_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Placeholder = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Placeholder");
  const _directive_flash = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveDirective"])("flash");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", TopListvue_type_template_id_04ad4b9b_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("header", TopListvue_type_template_id_04ad4b9b_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", TopListvue_type_template_id_04ad4b9b_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.title), 1), _ctx.windowLabel ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", TopListvue_type_template_id_04ad4b9b_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.windowLabel), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.estimated ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
    key: 1,
    class: "fwld-panel__note",
    title: _ctx.estimatedHelp
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.estimatedLabel), 9, TopListvue_type_template_id_04ad4b9b_hoisted_5)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", TopListvue_type_template_id_04ad4b9b_hoisted_6, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "controls")])]), _ctx.shown.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ol", TopListvue_type_template_id_04ad4b9b_hoisted_7, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.shown, (row, i) => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: String(row.id) + row.label,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwld-list__row", {
        'fwld-list__row--selected': _ctx.selectable && String(row.id) === _ctx.selectedId
      }])
    }, [_ctx.selectable && (_ctx.selectableIds === null || _ctx.selectableIds.includes(String(row.id))) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 0,
      type: "button",
      class: "fwld-list__label fwld-list__pick",
      title: row.label,
      "aria-pressed": String(row.id) === _ctx.selectedId ? 'true' : 'false',
      onClick: $event => _ctx.$emit('select', row.id)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.display(row.label)), 9, TopListvue_type_template_id_04ad4b9b_hoisted_8)) : row.href ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 1,
      class: "fwld-list__label fwld-list__link",
      href: row.href,
      title: `${row.label}\n${_ctx.openReport}`,
      "aria-label": `${row.label}, ${_ctx.openReport}`
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.display(row.label)), 9, TopListvue_type_template_id_04ad4b9b_hoisted_9)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
      key: 2,
      class: "fwld-list__label",
      title: row.label
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.display(row.label)), 9, TopListvue_type_template_id_04ad4b9b_hoisted_10)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwld-list__rank", _ctx.rankClass(_ctx.changes[i])])
    }, [_ctx.rankText(_ctx.changes[i]) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
      "aria-hidden": "true",
      title: _ctx.rankTitle(_ctx.changes[i])
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.rankText(_ctx.changes[i])), 9, TopListvue_type_template_id_04ad4b9b_hoisted_11), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", TopListvue_type_template_id_04ad4b9b_hoisted_12, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.rankTitle(_ctx.changes[i])), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])((Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", TopListvue_type_template_id_04ad4b9b_hoisted_13, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.number(row.count)), 1)])), [[_directive_flash, row.count]]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", TopListvue_type_template_id_04ad4b9b_hoisted_14, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
      class: "fwld-list__fill",
      style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({
        width: `${_ctx.barWidth(row.count)}%`
      })
    }, null, 4)])], 2);
  }), 128))])) : _ctx.loading ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Placeholder, {
    key: 1
  })) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", TopListvue_type_template_id_04ad4b9b_hoisted_15, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.emptyText), 1))]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/TopList.vue?vue&type=template&id=04ad4b9b

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkLiveDashboard/vue/src/TopList.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */





/* harmony default export */ var TopListvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    Placeholder: Placeholder
  },
  directives: {
    flash: flash
  },
  emits: ['select'],
  props: {
    title: {
      type: String,
      required: true
    },
    windowLabel: {
      type: String,
      default: ''
    },
    rows: {
      type: Array,
      required: true
    },
    max: {
      type: Number,
      default: 8
    },
    estimated: {
      type: Boolean,
      default: false
    },
    emptyText: {
      type: String,
      default: ''
    },
    /** no answer yet: placeholders instead of the empty text */
    loading: {
      type: Boolean,
      default: false
    },
    paths: {
      type: Boolean,
      default: false
    },
    /** rows can be chosen (the countries list opens a country on the map) */
    selectable: {
      type: Boolean,
      default: false
    },
    selectedId: {
      type: String,
      default: ''
    },
    /** only these rows can be chosen (null: all) */
    selectableIds: {
      type: Array,
      default: null
    },
    /** what the list shows (list, window, URL or title): a new one starts the comparison anew */
    listKey: {
      type: String,
      default: ''
    },
    /** changes when the list was computed again */
    revision: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      previous: null,
      changes: [],
      lastKey: ''
    };
  },
  watch: {
    orderKey: {
      immediate: true,
      handler() {
        const ids = this.rows.map(row => String(row.id));
        if (this.listKey !== this.lastKey) {
          this.previous = null;
          this.lastKey = this.listKey;
        }
        this.changes = rankChanges(this.previous, ids);
        this.previous = new Map(ids.map((id, rank) => [id, rank]));
      }
    }
  },
  computed: {
    orderKey() {
      return `${this.listKey}\n${this.revision}\n${this.rows.map(row => row.id).join('\n')}`;
    },
    shown() {
      return this.rows.slice(0, this.max);
    },
    top() {
      return this.shown.reduce((max, row) => Math.max(max, row.count), 0);
    },
    estimatedLabel() {
      return Object(external_CoreHome_["translate"])('FeinwerkLiveDashboard_Estimated');
    },
    estimatedHelp() {
      return Object(external_CoreHome_["translate"])('FeinwerkLiveDashboard_EstimatedHelp');
    },
    /** what a click on a linked row does */
    openReport() {
      return Object(external_CoreHome_["translate"])('FeinwerkLiveDashboard_OpenReport');
    }
  },
  methods: {
    number(value) {
      return formatNumber(value, pageLanguage());
    },
    rankText(change) {
      if (change === 'new') {
        return Object(external_CoreHome_["translate"])('FeinwerkLiveDashboard_RankNew');
      }
      if (typeof change !== 'number' || change === 0) {
        return '';
      }
      return change > 0 ? `▲ ${change}` : `▼ ${-change}`;
    },
    rankClass(change) {
      if (change === 'new') {
        return 'fwld-list__rank--new';
      }
      if (typeof change !== 'number' || change === 0) {
        return '';
      }
      return change > 0 ? 'fwld-list__rank--up' : 'fwld-list__rank--down';
    },
    rankTitle(change) {
      if (change === 'new') {
        return Object(external_CoreHome_["translate"])('FeinwerkLiveDashboard_RankNewTitle');
      }
      if (typeof change !== 'number' || change === 0) {
        return '';
      }
      const key = change > 0 ? 'FeinwerkLiveDashboard_RankUp' : 'FeinwerkLiveDashboard_RankDown';
      return Object(external_CoreHome_["translate"])(key, String(Math.abs(change)));
    },
    display(label) {
      return this.paths ? pathLabel(label) : label;
    },
    barWidth(count) {
      return share(count, this.top);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/TopList.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/TopList.vue



TopListvue_type_script_lang_ts.render = TopListvue_type_template_id_04ad4b9b_render

/* harmony default export */ var TopList = (TopListvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkLiveDashboard/vue/src/LiveBoard.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
















function plainTranslate(key, ...values) {
  return Object(external_CoreHome_["translate"])(key, ...values.map(String));
}
/* harmony default export */ var LiveBoardvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    FeedbackBar: FeedbackBar,
    GoalsPanel: GoalsPanel,
    LiveLog: LiveLog,
    LiveMap: LiveMap,
    PulseStrip: PulseStrip,
    SegmentedSwitch: SegmentedSwitch,
    TopList: TopList
  },
  props: {
    idSite: {
      type: [Number, String],
      required: true
    },
    siteName: {
      type: String,
      default: ''
    },
    currencySymbol: {
      type: String,
      default: ''
    },
    activeMinutes: {
      type: [Number, String],
      default: 3
    },
    /** full (the page) or a dashboard widget's part: overview, pages, sources, visits */
    variant: {
      type: String,
      default: 'full'
    },
    /** admins and super users with promotions on (Widgets/GetLiveBoard::proHint()) */
    proHint: {
      type: [Boolean, String],
      default: false
    },
    /** a city is on the map from this many visits in the time window (city_min_visits) */
    cityMinVisits: {
      type: [Number, String],
      default: 3
    },
    /** Matomo's world map (URL relative to Matomo), '' when the file is missing */
    worldMap: {
      type: String,
      default: ''
    },
    /** Matomo's report pages the rows link to (Widgets/GetLiveBoard: Format/ReportPages) */
    reportPages: {
      type: Object,
      default: () => ({})
    },
    /** the feedback thumbs (only on the board's own page): enabled, supportUrl, version */
    feedback: {
      type: Object,
      default: null
    },
    /** the small technical info after the status (plugin setting, on by default) */
    techInfo: {
      type: [Boolean, String],
      default: false
    },
    /**
     * the website's time zone as Matomo stores it: a zone name or a manual offset such as
     * "UTC+5.5"; '' for the browser's
     */
    timeZone: {
      type: String,
      default: ''
    },
    /** where admins of the website find its tracking code, '' for other viewers */
    trackingCodeUrl: {
      type: String,
      default: ''
    }
  },
  provide() {
    // what screen readers hear in a panel that waits (Placeholder)
    return {
      loadingText: Object(external_CoreHome_["translate"])('FeinwerkLiveDashboard_Loading')
    };
  },
  data() {
    return {
      state: {
        data: null,
        error: false,
        loading: true,
        nextAt: 0
      },
      pageLabel: sharedOptions().get().pageLabel,
      mapCountry: '',
      mapChosen: false,
      listWindow: sharedOptions().get().listWindow,
      moreTab: readOption(viewerStorage(), 'moreTab', ['events', 'downloads', 'outlinks', 'search'], 'events'),
      now: Date.now(),
      fullscreen: false,
      inWidget: false,
      unsubscribe: null,
      unsubscribeOptions: null,
      startMark: sharedMark(viewerStorage(), this.idSite).get(),
      unsubscribeMark: null,
      ticker: null,
      attached: false,
      announced: '',
      logColumns: 3,
      mapColumns: 3,
      boardWidth: 0,
      bandWidth: 0,
      resizeObserver: null
    };
  },
  mounted() {
    // the date does not matter for live data: hide the period selector like Matomo's own real-time
    // pages, but not on a dashboard, where the other widgets need it
    this.inWidget = inWidget(this.$el);
    if (!this.inWidget) {
      external_CoreHome_["Matomo"].postEvent('hidePeriodSelector');
    }
    this.unsubscribe = sharedPoller(Number(this.idSite), 0).subscribe(state => {
      this.state = state;
      this.checkAttached();
    });
    // the time window and URL or title are one choice for every live board and widget of the page
    this.unsubscribeOptions = sharedOptions().subscribe(options => {
      this.listWindow = options.listWindow;
      this.pageLabel = options.pageLabel;
    });
    this.unsubscribeMark = sharedMark(viewerStorage(), this.idSite).subscribe(mark => {
      this.startMark = mark;
    });
    this.ticker = window.setInterval(() => {
      this.now = Date.now();
      this.checkAttached();
    }, 1000);
    document.addEventListener('fullscreenchange', this.onFullscreenChange);
    this.measureGrid();
    if (typeof ResizeObserver === 'function') {
      this.resizeObserver = new ResizeObserver(() => this.measureGrid());
      this.resizeObserver.observe(this.$refs.grid);
      const band = this.band();
      if (band) {
        this.resizeObserver.observe(band);
      }
    }
  },
  beforeUnmount() {
    this.teardown();
  },
  watch: {
    'status.kind': {
      immediate: true,
      handler() {
        this.announced = this.statusText;
      }
    },
    /** the map opens on the country with the most visits, once there are visits */
    topCountry(code) {
      if (!this.mapChosen && this.mapCountry === '' && code !== '') {
        this.mapCountry = code;
      }
    },
    pageLabel(value) {
      sharedOptions().set('pageLabel', value);
    },
    listWindow(value) {
      sharedOptions().set('listWindow', value);
    },
    moreTab(value) {
      writeOption(viewerStorage(), 'moreTab', value);
    }
  },
  computed: {
    show() {
      return sectionsOf(this.variant);
    },
    language() {
      return pageLanguage();
    },
    fast() {
      var _this$state$data;
      return ((_this$state$data = this.state.data) === null || _this$state$data === void 0 ? void 0 : _this$state$data.payload.fast) || {};
    },
    /** the window shown: the viewer's choice where the answer has its lists */
    shownWindow() {
      return windowShown(this.state.data, this.listWindow);
    },
    /** the lists of the window shown; the key numbers and bars of minutes are always in "slow" */
    lists() {
      return listsOf(this.state.data, this.shownWindow);
    },
    waitingLists() {
      return this.shownWindow === 'today' ? !this.state.data : this.waitingSlow;
    },
    /** pages and events are read after the visits: a calculation can end before them */
    waitingActions() {
      return this.waitingLists || !this.lists.topPages;
    },
    /** when the lists were counted: a list compares with its last computation */
    listsRevision() {
      return this.shownWindow === 'today' ? String(this.lists.end || '') : this.revision('slow');
    },
    slow() {
      var _this$state$data2;
      return ((_this$state$data2 = this.state.data) === null || _this$state$data2 === void 0 ? void 0 : _this$state$data2.payload.slow) || {};
    },
    today() {
      var _this$state$data3;
      return ((_this$state$data3 = this.state.data) === null || _this$state$data3 === void 0 ? void 0 : _this$state$data3.payload.today) || {};
    },
    status() {
      return boardStatus(this.state);
    },
    segmentText() {
      const segment = external_CoreHome_["MatomoUrl"].parsed.value.segment;
      return segmentNote(segment, !!this.proHint && this.proHint !== '0', this.tr);
    },
    /** the calculation note: only on the board's own page, never in a widget */
    techText() {
      if (!this.techInfo || this.techInfo === '0' || this.inWidget || this.status.kind === 'loading' || !this.state.data) {
        return '';
      }
      return techLine(this.fast, this.slow, this.tr);
    },
    statusText() {
      var _data$lag, _data$overdue;
      const {
        data
      } = this.state;
      switch (this.status.kind) {
        case 'loading':
          return this.tr('Loading');
        case 'offline':
          // while the retry runs there is no next try time to count down
          if (this.state.loading) {
            return data ? this.tr('OfflineRetry', this.clock(dataTime(data))) : this.tr('Loading');
          }
          return data ? this.tr('OfflineNumbers', this.clock(dataTime(data)), retryInSeconds(this.state.nextAt, this.now)) : this.tr('Offline', retryInSeconds(this.state.nextAt, this.now));
        case 'delayed':
        case 'stale':
          return this.tr('Delayed', ageText(Math.max((_data$lag = data === null || data === void 0 ? void 0 : data.lag) !== null && _data$lag !== void 0 ? _data$lag : 0, (_data$overdue = data === null || data === void 0 ? void 0 : data.overdue) !== null && _data$overdue !== void 0 ? _data$overdue : 0), plainTranslate));
        default:
          return this.tr('Updated', this.clock(dataTime(data)));
      }
    },
    /**
     * The status as shown: in a widget the live state is only its time beside the green dot, so
     * the header stays one row; every other state in words. The whole sentence is the tooltip, and
     * screen readers hear it from a visually hidden copy beside it.
     */
    shownStatus() {
      return this.shortStatus ? this.clock(dataTime(this.state.data)) : this.statusText;
    },
    /** the status line shows only the time (a live widget) */
    shortStatus() {
      return this.inWidget && this.status.kind === 'live';
    },
    canFullscreen() {
      return typeof document !== 'undefined' && !!document.fullscreenEnabled;
    },
    /** phones and narrow dashboard columns */
    slim() {
      return this.boardWidth > 0 && this.boardWidth < 480;
    },
    windowLabel() {
      if (this.shownWindow !== 'today') {
        return this.tr('WindowMinutes', this.shownWindow);
      }
      // read every 5 minutes: say from when they are, like the key numbers of today
      const {
        data
      } = this.state;
      const end = this.lists.end || 0;
      return data && end > 0 && data.generatedAt - end > 60 ? `${this.tr('Today')}, ${this.tr('AsOf', this.clock(end).substring(0, 5))}` : this.tr('Today');
    },
    sparkValues() {
      return sparkFor(this.slow.visitSparkline || [], this.shownWindow);
    },
    sparkTop() {
      return scaleMax(Math.max(0, ...this.sparkValues));
    },
    /** the Unix time each bar's minute starts */
    sparkBarMinutes() {
      return barMinutes(this.sparkValues.length, sparkEnd(this.state.data));
    },
    /** the minutes are projected from a sample of the visits */
    barsEstimated() {
      return (this.slow.kVisits || 1) > 1;
    },
    /** no start mark while Matomo rounds the numbers: rounded minutes add up to a wrong sum */
    markable() {
      var _this$state$data4;
      return this.sparkValues.length > 0 && !((_this$state$data4 = this.state.data) !== null && _this$state$data4 !== void 0 && _this$state$data4.rounded);
    },
    mark() {
      return this.startMark && this.markable ? markResult(this.startMark, this.slow.visitSparkline || [], sparkEnd(this.state.data)) : null;
    },
    markText() {
      if (!this.mark || !this.startMark) {
        return '';
      }
      const {
        minute,
        since,
        before
      } = this.mark;
      const time = this.clock(minute).substring(0, 5);
      const now = since === null ? '…' : this.barNumber(since);
      return before === null ? this.tr('MarkSinceOnly', time, now) : this.tr('MarkSince', time, now, this.barNumber(before, this.startMark.estimated));
    },
    sparkTitles() {
      const minutes = this.sparkBarMinutes;
      return this.sparkValues.map((value, i) => this.tr(i === minutes.length - 1 ? 'BarTitleRunning' : 'BarTitle', this.clock(minutes[i]).substring(0, 5), this.barNumber(value)));
    },
    sparkTimeLabels() {
      const minutes = this.sparkMinutes;
      return [this.tr('MinutesAgo', minutes), this.tr('MinutesAgo', Math.round(minutes / 2)), this.tr('WindowNow')];
    },
    sparkMinutes() {
      return sparkMinutes(this.shownWindow);
    },
    sparkBars() {
      return bars(this.sparkValues, this.sparkTop);
    },
    sparkSummary() {
      // no minutes to sum up while the slow tier is missing: no claim of zero visits, but the
      // chart keeps a name
      if (this.waitingSlow) {
        return this.tr('Loading');
      }
      const values = this.sparkValues;
      const total = values.reduce((sum, v) => sum + v, 0);
      const busiest = Math.max(0, ...values);
      return this.tr('VisitsPerMinuteSummary', this.sparkMinutes, this.barNumber(total), this.barNumber(busiest));
    },
    todayNote() {
      var _this$state$data5;
      // the today counters are computed every 5 minutes: say how old they are
      const age = (_this$state$data5 = this.state.data) === null || _this$state$data5 === void 0 ? void 0 : _this$state$data5.ages.today;
      if (age === null || age === undefined || age <= 60 || !this.state.data) {
        return '';
      }
      const time = this.clock(this.state.data.generatedAt - age);
      return this.tr('AsOf', time.substring(0, 5));
    },
    /** today's visits against the same weekday last week at this time, when that can be told */
    todayChange() {
      var _this$state$data6;
      const change = weekChange(this.today, !!((_this$state$data6 = this.state.data) !== null && _this$state$data6 !== void 0 && _this$state$data6.rounded));
      if (change === null || !this.today.since) {
        return undefined;
      }
      // noon of the day the numbers count for
      const weekday = weekdayName(this.today.since + 43200, this.language, this.timeZone);
      let direction = 'same';
      if (change !== 0) {
        direction = change > 0 ? 'up' : 'down';
      }
      return {
        percent: formatChange(change, this.language),
        direction,
        against: this.tr('VersusLastWeek'),
        help: this.tr('VersusLastWeekHelp', weekday, this.number(this.today.visitsLastWeek || 0))
      };
    },
    /**
     * The visits of the time window. The visitors active now are counted more often and belong to
     * them, so while traffic rises the older number is never shown below the newer one.
     */
    windowVisits() {
      const visits = inWindow(this.slow.visits, this.shownWindow, undefined);
      return visits !== undefined && Number(this.activeMinutes) <= Number(this.shownWindow) ? Math.max(visits, this.fast.activeNow || 0) : visits;
    },
    /** no visit in the last hour, as far as current and exact numbers say */
    quiet() {
      var _this$state$data7, _this$slow$visits;
      return this.variant === 'full' && this.status.kind === 'live' && !((_this$state$data7 = this.state.data) !== null && _this$state$data7 !== void 0 && _this$state$data7.rounded) && this.fast.activeNow === 0 && ((_this$slow$visits = this.slow.visits) === null || _this$slow$visits === void 0 ? void 0 : _this$slow$visits[60]) === 0;
    },
    /**
     * The key numbers band: the chosen window and today; with "today" chosen only today, then
     * with its conversions. Revenue in both groups or in neither, so the columns stay 4 + 2 or
     * 3 + 1. A value the tier has not computed yet (no answer, or a
     * partial run that ended before it) shows its placeholder, never a zero.
     */
    kpiGroups() {
      const w = this.shownWindow;
      const slowMissing = this.waitingSlow;
      const todayMissing = this.waitingToday;
      const inSlow = map => inWindow(map, w, undefined);
      const cell = (key, label, value, missing, shown) => ({
        key,
        label,
        value: shown(value !== null && value !== void 0 ? value : 0),
        waiting: missing || value === undefined
      });
      const count = n => this.number(n);
      const money = n => this.money(n);
      const revenue = inSlow(this.slow.revenue);
      const windowCells = [cell('visits', this.tr('Visits'), this.windowVisits, slowMissing, count), Object.assign(Object.assign({}, cell('pageviews', this.tr('Pageviews'), inSlow(this.slow.pageviews), slowMissing, count)), {}, {
        // counted from the action rows, which are sampled on very busy websites; visits,
        // conversions and revenue are counted exactly
        estimated: (this.slow.kActions || 1) > 1
      }), cell('conversions', this.tr('Conversions'), inSlow(this.slow.conversions), slowMissing, count)];
      const todayCells = [Object.assign(Object.assign({}, cell('visits', this.tr('Visits'), this.today.visits, todayMissing, count)), {}, {
        change: this.todayChange
      })];
      if (w === 'today') {
        todayCells.push(cell('conversions', this.tr('Conversions'), this.today.conversions, todayMissing, count));
      }
      if ((revenue || 0) > 0 || (this.today.revenue || 0) > 0) {
        windowCells.push(cell('revenue', this.tr('Revenue'), revenue, slowMissing, money));
        todayCells.push(cell('revenue', this.tr('Revenue'), this.today.revenue, todayMissing, money));
      }
      const todayGroup = {
        key: 'today',
        title: this.tr('Today'),
        note: this.todayNote,
        help: this.tr('TodayHelp'),
        cells: todayCells
      };
      if (w === 'today') {
        return [todayGroup];
      }
      return [
      // a group per window: a switch to another window shows its numbers without lighting
      // them up as changes
      {
        key: `window:${w}`,
        title: this.tr('WindowMinutes', w),
        cells: windowCells
      }, todayGroup];
    },
    // a tier without numbers yet (no answer, or left out of it): placeholders, no false zeros
    waitingFast() {
      return tierMissing(this.state.data, 'fast');
    },
    waitingSlow() {
      return tierMissing(this.state.data, 'slow');
    },
    waitingToday() {
      return tierMissing(this.state.data, 'today');
    },
    logHidden() {
      return this.variant === 'visits' ? logHiddenText(this.state.data, this.tr) : '';
    },
    logRows() {
      const {
        data
      } = this.state;
      if (!data || !this.fast.newestVisits) {
        return [];
      }
      const seen = {};
      return this.fast.newestVisits.map(visit => {
        const page = this.pageLabel === 'title' ? visit.title : pathLabel(visit.page);
        // stable while the visit is unchanged; a visit with a new action is a new row
        const base = [visit.time, visit.country, visit.source, visit.device, visit.page, visit.actions].join('|');
        seen[base] = (seen[base] || 0) + 1;
        return {
          key: `${base}|${seen[base]}`,
          time: visitTime(visit.time, data.generatedAt, this.language, this.timeZone),
          duration: durationText(visit.duration || 0, plainTranslate),
          country: visit.countryLabel,
          source: visit.source || visit.channel,
          channel: visit.channel,
          device: visit.device,
          page,
          pageTitle: this.pageLabel === 'title' ? visit.page : visit.title,
          actions: this.number(visit.actions),
          icons: visit.icons || []
        };
      });
    },
    mapRegions() {
      return inWindow(this.lists.regions, this.shownWindow, []);
    },
    /** the countries list opens only countries the map knows (not Matomo's "unknown") */
    mapCountryIds() {
      return this.list(this.lists.countries).map(row => String(row.id)).filter(id => iso3(id) !== '');
    },
    topCountry() {
      const top = this.list(this.lists.countries).find(row => iso3(String(row.id)) !== '');
      return top ? String(top.id).toLowerCase() : '';
    },
    mapCountries() {
      return this.list(this.lists.countries).map(row => ({
        code: String(row.id),
        label: row.label,
        count: row.count,
        title: this.tr('MapVisits', row.label, this.number(row.count))
      }));
    },
    mapCities() {
      return inWindow(this.lists.cities, this.shownWindow, []).map(city => ({
        key: `${city.country}|${city.region}|${city.city}`,
        country: city.country,
        name: city.city,
        lat: city.lat,
        lon: city.lon,
        count: city.count,
        title: this.tr('MapVisits', city.city ? `${city.city}, ${city.countryLabel}` : city.countryLabel, this.number(city.count))
      }));
    },
    mapTexts() {
      return {
        world: this.tr('MapWorld'),
        noMap: this.tr('MapNoMap'),
        notLoaded: this.tr('MapNotLoaded'),
        noRegions: this.tr('MapNoRegions'),
        noRegion: this.tr('MapRegionUnknown'),
        // the colour scale stands where the text has its placeholder
        legend: this.tr('MapLegend', '\n').split('\n').map(part => part.trim()),
        legendCities: this.tr('MapLegendCities', this.cityMinVisits),
        hint: this.tr('MapHint'),
        estimated: this.tr('Estimated'),
        estimatedHelp: this.tr('EstimatedHelp')
      };
    },
    logHeads() {
      return {
        time: this.tr('LogTime'),
        duration: this.tr('LogDuration'),
        country: this.tr('LogCountry'),
        source: this.tr('LogSource'),
        device: this.tr('LogDevice'),
        page: this.tr('LogPage'),
        actions: this.tr('LogActions'),
        marks: this.tr('LogMarks')
      };
    },
    pagesNowRows() {
      return linked(pagesNow(this.state.data, this.pageLabel), () => this.pagesHref);
    },
    topPageRows() {
      return linked(topPages(this.state.data, this.pageLabel, this.shownWindow), () => this.pagesHref);
    },
    /** the report pages, none where Matomo cannot open them (an embedded or shared widget) */
    linkedPages() {
      return inReportingPage(external_CoreHome_["MatomoUrl"].urlParsed.value) ? this.reportPages : {};
    },
    pagesHref() {
      const {
        pageUrls,
        pageTitles
      } = this.linkedPages;
      return reportHref(this.idSite, this.pageLabel === 'title' ? pageTitles : pageUrls);
    },
    channelRows() {
      const pages = this.linkedPages.channels || {};
      return linked(this.list(this.lists.channels), row => reportHref(this.idSite, pages[String(row.id)]));
    },
    campaignRows() {
      const href = reportHref(this.idSite, this.linkedPages.campaigns);
      return linked(this.list(this.lists.campaigns), () => href);
    },
    goalRows() {
      const w = this.shownWindow;
      const goals = inWindow(this.lists.goals, w, []);
      const pages = this.linkedPages;
      const rows = goals.map(goal => ({
        key: `goal${goal.id}`,
        label: goal.label,
        count: this.number(goal.conversions),
        money: goal.revenue > 0 ? this.money(goal.revenue) : '',
        href: reportHref(this.idSite, pages.goals ? [pages.goals, String(goal.id)] : undefined)
      }));
      const orders = inWindow(this.lists.orders, w, 0);
      if (orders > 0) {
        rows.push({
          key: 'orders',
          label: this.tr('Orders'),
          count: this.number(orders),
          money: this.money(inWindow(this.lists.orderRevenue, w, 0)),
          href: reportHref(this.idSite, pages.orders)
        });
      }
      return rows;
    },
    moreRows() {
      switch (this.moreTab) {
        case 'downloads':
          return this.list(this.lists.downloads);
        case 'outlinks':
          return this.list(this.lists.outlinks);
        case 'search':
          return this.list(this.lists.siteSearch);
        default:
          return this.list(this.lists.eventCategories);
      }
    },
    pageLabelOptions() {
      return [{
        value: 'url',
        label: this.tr('ByUrl')
      }, {
        value: 'title',
        label: this.tr('ByTitle')
      }];
    },
    windowOptions() {
      const {
        data
      } = this.state;
      // a narrow header has no room for the unit in every option: the last number names it for all
      const label = w => this.slim && w !== '60' ? {
        label: w,
        name: this.tr('Minutes', w)
      } : {
        label: this.tr('Minutes', w)
      };
      return LIST_WINDOWS.filter(w => {
        var _data$payload$today;
        return w !== 'today' || w === this.shownWindow || !!(data !== null && data !== void 0 && (_data$payload$today = data.payload.today) !== null && _data$payload$today !== void 0 && _data$payload$today.lists);
      }).map(w => Object.assign({
        value: w
      }, w === 'today' ? {
        label: this.tr('Today')
      } : label(w)));
    },
    moreOptions() {
      return [{
        value: 'events',
        label: this.tr('Events')
      }, {
        value: 'downloads',
        label: this.tr('Downloads')
      }, {
        value: 'outlinks',
        label: this.tr('Outlinks')
      }, {
        value: 'search',
        label: this.tr('SiteSearch')
      }];
    }
  },
  methods: {
    feedbackShown(settings, inAWidget) {
      return feedbackShown(settings, inAWidget);
    },
    mapVisits(label, count) {
      return this.tr('MapVisits', label, this.number(count));
    },
    /** Matomo has no map of the country: the one opened by itself gives way to the world map. */
    onMapMissing(code) {
      if (!this.mapChosen && code === this.mapCountry) {
        this.mapCountry = '';
        this.mapChosen = true;
      }
    },
    /** A country chosen on the world map or in the countries list ('' for the world map). */
    openCountry(code) {
      this.mapCountry = String(code).toLowerCase();
      this.mapChosen = true;
    },
    tr(key, ...values) {
      return Object(external_CoreHome_["translate"])(`FeinwerkLiveDashboard_${key}`, ...values.map(String));
    },
    /** when a tier was computed (its data time): a list compares with its last computation */
    revision(tier) {
      const {
        data
      } = this.state;
      const age = data === null || data === void 0 ? void 0 : data.ages[tier];
      return data && age !== null && age !== undefined ? String(data.generatedAt - age) : '';
    },
    list(map) {
      return inWindow(map, this.shownWindow, []);
    },
    number(value) {
      return value === undefined ? '0' : formatNumber(value, this.language);
    },
    /**
     * A number of the minute bars: new visits per minute, projected from a sample of the visits
     * on very busy websites, then with "≈" (a no-break space, so it never stands alone on a line).
     */
    barNumber(value, estimated) {
      return (estimated !== null && estimated !== void 0 ? estimated : this.barsEstimated) ? `≈\u00a0${this.number(value)}` : this.number(value);
    },
    /** a minute of the chart was clicked: the start mark, or none when it was the marked one */
    onMark(minute) {
      const removed = this.mark !== null && this.mark.minute === minute;
      sharedMark(viewerStorage(), this.idSite).set(removed ? null : createMark(minute, this.slow.visitSparkline || [], sparkEnd(this.state.data), this.barsEstimated));
    },
    /** a time of day in the website's time zone, like the day "Visits today" counts */
    clock(unixSeconds) {
      return timeOfDay(unixSeconds, this.language, this.timeZone);
    },
    /**
     * Matomo's dashboard drops a widget's content without unmounting the Vue app in it (a widget
     * removed or reloaded, another dashboard opened): a board whose element has left the page
     * stops polling and ticking for good.
     */
    checkAttached() {
      const el = this.$el;
      if (!el) {
        return;
      }
      if (el.isConnected) {
        this.attached = true;
      } else if (this.attached) {
        this.teardown();
      }
    },
    /** stops everything the board started; safe to run more than once */
    teardown() {
      if (this.unsubscribe) {
        this.unsubscribe();
        this.unsubscribe = null;
      }
      if (this.unsubscribeOptions) {
        this.unsubscribeOptions();
        this.unsubscribeOptions = null;
      }
      if (this.unsubscribeMark) {
        this.unsubscribeMark();
        this.unsubscribeMark = null;
      }
      if (this.ticker !== null) {
        window.clearInterval(this.ticker);
        this.ticker = null;
      }
      document.removeEventListener('fullscreenchange', this.onFullscreenChange);
      if (this.resizeObserver) {
        this.resizeObserver.disconnect();
        this.resizeObserver = null;
      }
    },
    money(value) {
      return formatMoney(value || 0, this.currencySymbol, this.language);
    },
    retry() {
      sharedPoller(Number(this.idSite), 0).refresh();
    },
    toggleFullscreen() {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => undefined);
      } else {
        this.$el.requestFullscreen().catch(() => undefined);
      }
    },
    /** the key numbers band, where the board shows one */
    band() {
      return this.$el.querySelector('.fwld-kpis');
    },
    measureGrid() {
      const grid = this.$refs.grid;
      if (grid) {
        this.boardWidth = grid.clientWidth;
        const gap = parseFloat(window.getComputedStyle(grid).columnGap);
        const mapWidget = this.variant === 'map';
        const columns = gridColumnsFor(grid.clientWidth, gap, mapWidget ? MAP_WIDGET_MIN_COLUMN : GRID_MIN_COLUMN);
        this.logColumns = logSpan(columns);
        this.mapColumns = mapSpan(columns, mapWidget);
      }
      const band = this.band();
      if (band) {
        this.bandWidth = band.clientWidth;
      }
    },
    onFullscreenChange() {
      this.fullscreen = document.fullscreenElement === this.$el;
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/LiveBoard.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/LiveBoard.vue



LiveBoardvue_type_script_lang_ts.render = render

/* harmony default export */ var LiveBoard = (LiveBoardvue_type_script_lang_ts);
// CONCATENATED MODULE: ./plugins/FeinwerkLiveDashboard/vue/src/index.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

// CONCATENATED MODULE: ./node_modules/@vue/cli-service/lib/commands/build/entry-lib-no-default.js




/***/ })

/******/ });
});
//# sourceMappingURL=FeinwerkLiveDashboard.umd.js.map