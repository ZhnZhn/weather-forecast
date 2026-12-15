"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.FlatButtonSettings = exports.FlatButtonForecast = void 0;
var _Svg = require("../zhn/Svg");
var _FlatButton = _interopRequireDefault(require("./FlatButton"));
var _jsxRuntime = require("react/jsx-runtime");
const S_SVG_ICON = {
  verticalAlign: 'middle',
  margin: '0 8px'
};
const _fFlatButton = SvgIcon => ({
  svgStyle = S_SVG_ICON,
  children,
  ...restProps
}) => /*#__PURE__*/(0, _jsxRuntime.jsx)(_FlatButton.default, {
  ...restProps,
  children: /*#__PURE__*/(0, _jsxRuntime.jsx)(SvgIcon, {
    style: svgStyle
  })
});
const FlatButtonSettings = exports.FlatButtonSettings = _fFlatButton(_Svg.SvgSettings);
const FlatButtonForecast = exports.FlatButtonForecast = _fFlatButton(_Svg.SvgUmbrella);
//# sourceMappingURL=FlatButtons.js.map