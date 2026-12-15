"use strict";

exports.__esModule = true;
exports.default = void 0;
var _has = require("../has");
var _jsxRuntime = require("react/jsx-runtime");
const _crHotKeyIndex = (hotKey, caption) => hotKey ? caption.toUpperCase().indexOf(hotKey) : -1;
const _crCaption = (hotKey, caption, classHotKey) => {
  if (_has.HAS_TOUCH_EVENTS || !hotKey) {
    return caption;
  }
  const index = _crHotKeyIndex(hotKey, caption);
  if (index === -1) {
    return caption;
  }
  const _before = caption.substring(0, index),
    _key = caption.substring(index, index + 1),
    _after = caption.substring(index + 1);
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
      children: _before
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
      className: classHotKey,
      children: _key
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
      children: _after
    })]
  });
};
const BtCaption = ({
  className,
  classHotKey,
  caption,
  hotKey,
  children
}) => caption ? /*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
  className: className,
  children: [_crCaption(hotKey, caption, classHotKey), children]
}) : null;
var _default = exports.default = BtCaption;
//# sourceMappingURL=BtCaption.js.map