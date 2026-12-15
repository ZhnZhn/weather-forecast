"use strict";

exports.__esModule = true;
exports.SvgUmbrella = exports.SvgSettings = exports.Svg100WithTitle = exports.Svg100 = void 0;
var _uiApi = require("../uiApi");
var _jsxRuntime = require("react/jsx-runtime");
const Svg100 = ({
  w,
  h = w,
  children,
  ...restProps
}) => /*#__PURE__*/(0, _jsxRuntime.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: "100%",
  height: "100%",
  viewBox: `0 0 ${w} ${h}`,
  preserveAspectRatio: "none",
  ...restProps,
  children: children
});
exports.Svg100 = Svg100;
const Svg100WithTitle = ({
  title,
  children,
  ...restProps
}) => {
  const _titleId = (0, _uiApi.useId)();
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(Svg100, {
    ...restProps,
    "aria-labelledby": _titleId,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("title", {
      id: _titleId,
      children: title
    }), children]
  });
};
exports.Svg100WithTitle = Svg100WithTitle;
const SVG_LINECAP_PROPS = {
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const _crWidthHeightViewBoxProps = (width, height, viewBox) => ({
  "aria-hidden": "true",
  xlmns: "http://www.w3.org/2000/svg",
  width,
  height,
  viewBox,
  ...SVG_LINECAP_PROPS
});
const Svg = ({
  w,
  h = w,
  children,
  ...restProps
}) => /*#__PURE__*/(0, _jsxRuntime.jsx)("svg", {
  ..._crWidthHeightViewBoxProps(`${w}px`, `${h}px`, `0 0 ${w} ${h}`),
  ...restProps,
  children: children
});
const SvgIcon = ({
  color = 'currentColor',
  size = '24',
  children,
  ...restProps
}) => /*#__PURE__*/(0, _jsxRuntime.jsx)(Svg, {
  w: size,
  fill: "none",
  stroke: color,
  ...restProps,
  children: children
});
const SvgSettings = props => /*#__PURE__*/(0, _jsxRuntime.jsxs)(SvgIcon, {
  ...props,
  children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("circle", {
    cx: "12",
    cy: "12",
    r: "3"
  }), /*#__PURE__*/(0, _jsxRuntime.jsx)("path", {
    d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
  })]
});
exports.SvgSettings = SvgSettings;
const SvgUmbrella = props => /*#__PURE__*/(0, _jsxRuntime.jsx)(SvgIcon, {
  ...props,
  children: /*#__PURE__*/(0, _jsxRuntime.jsx)("path", {
    d: "M23 12a11 11 0 0 0-22 0zm-5 7a3 3 0 0 1-6 0v-7"
  })
});
exports.SvgUmbrella = SvgUmbrella;
//# sourceMappingURL=Svg.js.map