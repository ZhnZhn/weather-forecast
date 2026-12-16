import {
  CL_BG,
  crColorStyle
} from '../styleFn';

import useLayoutButton from '../hooks/useLayoutButton';
import useHotKey from '../hotkeys/useHotKey';
import {
  HK_FORECAST,
  HK_SETTINGS
} from '../hotkeys/hotkeys';

import HamburgerButton from '../zhn/HamburgerButton';
import { HGap } from '../zhn/Gap';
import {
  FlatButtonForecast,
  FlatButtonSettings
} from '../zhn-m/FlatButtons';
import ProviderLink from '../elements/ProviderLink';

import ProgressLoading from './ProgressLoading';
import GitHubLink from './GitHubLink';

import {
  toggleLayout,
  showSettings
} from '../../flux/handlers';

const TITLE_TOGGLE_FORECAST = "Toggle Forecast Popup";
const TITLE_SETTINGS_DIALOG = "Open Settings Dialog";
const TITLE_APP = "Weather v0.3.0";

const CL_TITLE_APP = 'header__title'
, CL_LINK_PREF = 'header__link-pref'
, CL_LINK = 'header__link-provider'
, CL_GITHUB = 'header__github-link'
, S_BT_ICON = crColorStyle("#80c040")
, S_BT_ICON_OPEN = crColorStyle("#795548");

const Header = (props) => {
  const [
    isActiveForecats,
    hForecast
  ] = useLayoutButton(
    "isPopupForecast",
    toggleLayout
  )
  , [
    isActiveSettings,
    hSettings
  ] = useLayoutButton(
    "isSettings",
    showSettings
  );

  useHotKey(HK_FORECAST, hForecast)
  useHotKey(HK_SETTINGS, hSettings)

  return (
    <header
       role="banner"
       className={CL_BG}
       style={props.style}
    >
      <ProgressLoading />
      <HamburgerButton
         storeKey="isPushMenu"
         onClick={toggleLayout}
      />
      <span className={CL_TITLE_APP}>
        {TITLE_APP}
      </span>
      <HGap w={6} />
       <FlatButtonForecast
          title={TITLE_TOGGLE_FORECAST}
          style={isActiveForecats ? S_BT_ICON_OPEN : S_BT_ICON}
          hotKey={HK_FORECAST}
          timeout={0}
          onClick={hForecast}
       />
       <HGap />
       <FlatButtonSettings
          title={TITLE_SETTINGS_DIALOG}
          style={S_BT_ICON}
          hotKey={HK_SETTINGS}
          timeout={0}
          onClick={hSettings}
       />
       <ProviderLink
         className={CL_LINK}
         prefixCL={CL_LINK_PREF}
       />
       <GitHubLink
         className={CL_GITHUB}
         title="GitHub Repository"
         href="https://github.com/zhnzhn/weather-forecast"
       />
     </header>
  );
};

export  default Header
