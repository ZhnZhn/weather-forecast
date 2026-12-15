import {
  SvgSettings,
  SvgUmbrella  
} from '../zhn/Svg';

import FlatButton from './FlatButton';

const S_SVG_ICON = {
  verticalAlign: 'middle',
  margin: '0 8px'
};

const _fFlatButton = (
  SvgIcon
) => ({
  svgStyle = S_SVG_ICON,
  children,
  ...restProps
}) => (
  <FlatButton {...restProps}>
    <SvgIcon style={svgStyle} />
  </FlatButton>
);

export const FlatButtonSettings = _fFlatButton(SvgSettings)
export const FlatButtonForecast = _fFlatButton(SvgUmbrella)
