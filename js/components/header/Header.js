"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _styleFn = require("../styleFn");
var _useLayoutButton = _interopRequireDefault(require("../hooks/useLayoutButton"));
var _useHotKey = _interopRequireDefault(require("../hotkeys/useHotKey"));
var _hotkeys = require("../hotkeys/hotkeys");
var _HamburgerButton = _interopRequireDefault(require("../zhn/HamburgerButton"));
var _Gap = require("../zhn/Gap");
var _FlatButtons = require("../zhn-m/FlatButtons");
var _ProviderLink = _interopRequireDefault(require("../elements/ProviderLink"));
var _ProgressLoading = _interopRequireDefault(require("./ProgressLoading"));
var _GitHubLink = _interopRequireDefault(require("./GitHubLink"));
var _handlers = require("../../flux/handlers");
var _jsxRuntime = require("react/jsx-runtime");
const TITLE_TOGGLE_FORECAST = "Toggle Forecast Popup";
const TITLE_SETTINGS_DIALOG = "Open Settings Dialog";
const TITLE_APP = "Weather v0.3.0";
const CL_TITLE_APP = 'header__title',
  CL_LINK_PREF = 'header__link-pref',
  CL_LINK = 'header__link-provider',
  CL_GITHUB = 'header__github-link',
  S_BT_ICON = (0, _styleFn.crColorStyle)("#80c040"),
  S_BT_ICON_OPEN = (0, _styleFn.crColorStyle)("#795548");
const Header = props => {
  const [isActiveForecats, hForecast] = (0, _useLayoutButton.default)("isPopupForecast", _handlers.toggleLayout),
    [isActiveSettings, hSettings] = (0, _useLayoutButton.default)("isSettings", _handlers.showSettings);
  (0, _useHotKey.default)(_hotkeys.HK_FORECAST, hForecast);
  (0, _useHotKey.default)(_hotkeys.HK_SETTINGS, hSettings);
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("header", {
    role: "banner",
    className: _styleFn.CL_BG,
    style: props.style,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_ProgressLoading.default, {}), /*#__PURE__*/(0, _jsxRuntime.jsx)(_HamburgerButton.default, {
      storeKey: "isPushMenu",
      onClick: _handlers.toggleLayout
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
      className: CL_TITLE_APP,
      children: TITLE_APP
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_Gap.HGap, {
      w: 6
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_FlatButtons.FlatButtonForecast, {
      title: TITLE_TOGGLE_FORECAST,
      style: isActiveForecats ? S_BT_ICON_OPEN : S_BT_ICON,
      hotKey: _hotkeys.HK_FORECAST,
      timeout: 0,
      onClick: hForecast
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_Gap.HGap, {}), /*#__PURE__*/(0, _jsxRuntime.jsx)(_FlatButtons.FlatButtonSettings, {
      title: TITLE_SETTINGS_DIALOG,
      style: S_BT_ICON,
      hotKey: _hotkeys.HK_SETTINGS,
      timeout: 0,
      onClick: hSettings
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_ProviderLink.default, {
      className: CL_LINK,
      prefixCL: CL_LINK_PREF
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_GitHubLink.default, {
      className: CL_GITHUB,
      title: "GitHub Repository",
      href: "https://github.com/zhnzhn/weather-forecast"
    })]
  });
};
var _default = exports.default = Header;
//# sourceMappingURL=Header.js.map