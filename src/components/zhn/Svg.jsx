import { useId } from '../uiApi';

export const Svg100 = ({
  w,
  h=w,
  children,
  ...restProps
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="100%"
    height="100%"
    viewBox={`0 0 ${w} ${h}`}
    preserveAspectRatio="none"
    {...restProps}
  >
    {children}
  </svg>
)

export const Svg100WithTitle = ({
  title,
  children,
  ...restProps
}) => {
  const _titleId = useId();
  return (
    <Svg100
      {...restProps}
      aria-labelledby={_titleId}
    >
      <title id={_titleId}>{title}</title>
      {children}
    </Svg100>)
}

const SVG_LINECAP_PROPS = {
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round"
};

const _crWidthHeightViewBoxProps = (
  width,
  height,
  viewBox
) => ({
  "aria-hidden": "true",
  xlmns: "http://www.w3.org/2000/svg",
  width,
  height,
  viewBox,
  ...SVG_LINECAP_PROPS
});

const Svg = ({
  w,
  h=w,
  children,
  ...restProps
}) => (
  <svg
    {..._crWidthHeightViewBoxProps(
      `${w}px`,
      `${h}px`,
      `0 0 ${w} ${h}`
    )}
    {...restProps}
  >
    {children}
  </svg>
)

const SvgIcon = ({
  color='currentColor',
  size='24',
  children,
  ...restProps
}) => (
  <Svg
    w={size}
    fill="none"
    stroke={color}
    {...restProps}
  >
    {children}
  </Svg>
);

export const SvgSettings = (props) => (
  <SvgIcon {...props}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </SvgIcon>
)

export const SvgUmbrella = (props) => (
  <SvgIcon {...props}>
     <path d="M23 12a11 11 0 0 0-22 0zm-5 7a3 3 0 0 1-6 0v-7" />
  </SvgIcon>
)
