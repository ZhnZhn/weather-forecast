const _isArr = Array.isArray;

const _getCn = (arrOrStr) => _isArr(arrOrStr)
  ? arrOrStr[0] ? arrOrStr[1] : ''
  : arrOrStr || '';

export const crCn = (conf1, conf2) => {
  const _cl1 = _getCn(conf1)
  , _cl2 = _getCn(conf2);
  return _cl1
    ? _cl2 ? `${_cl1} ${_cl2}` : _cl1
    : _cl2 || void 0 ;
};

export const crStyle2 = (
  style1,
  style2
) => style2
 ? {...style1, ...style2}
 : style1;

export const CL_BG = 'bg'
export const CL_DIALOG = 'dialog';

const _fCrStyle = propName => value => ({
  [propName]: value
})
, _crDisplayStyle = _fCrStyle('display');
export const  S_BLOCK = _crDisplayStyle('block')
export const  S_NONE = _crDisplayStyle('none')
export const  S_INLINE_BLOCK = _crDisplayStyle('inline-block')

export const crColorStyle = _fCrStyle('color')

const CL_SHOW_POPUP = 'show-popup';
export const crShowHide = (
  is,
  className,
  withoutAnimation,
  animationClassName
) => is
  ? [
      crCn(
        className,
        [!withoutAnimation, animationClassName || CL_SHOW_POPUP]
      ),
      S_BLOCK
    ]
  : [
      className,
      S_NONE
    ]

export const crShowHideStyle = (
  is
) => is ? S_BLOCK : S_NONE
