import { APP_INPUT_STYLES } from '../constants';
import { inputStylesType } from '../types';

export function DefineInputStyles(
  value: inputStylesType,
  theme?: 'light' | 'dark',
) {
  if (value === 'default') {
    if (theme === 'light') {
      return APP_INPUT_STYLES.default;
    } else {
      return APP_INPUT_STYLES.defaultDark;
    }
  } else if (value === 'borderRadius') {
    if (theme === 'light') {
      return APP_INPUT_STYLES.borderRadius;
    } else {
      return APP_INPUT_STYLES.borderRadiusDark;
    }
  } else {
    return {};
  }
}
