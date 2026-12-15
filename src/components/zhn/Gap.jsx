import { S_INLINE_BLOCK } from '../styleFn';

const DF_WIDTH = 4;
export const HGap = ({
  w = DF_WIDTH
}) => (
  <span
    style={{ ...S_INLINE_BLOCK, width: `${w}px`}}
  />
)
