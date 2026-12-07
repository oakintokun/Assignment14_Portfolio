import type { ImgHTMLAttributes } from 'react';

export interface ImgProps extends ImgHTMLAttributes<HTMLImageElement> {
  backgroundColor?: string;
  disabled?: boolean;
}
