import { create } from '@storybook/theming';

import { mainTheme } from '../src/themes';

export default create({
  base: 'light',

  colorPrimary: mainTheme.textColor.primary,
  colorSecondary: mainTheme.textColor.primary,

  // UI
  appBg: mainTheme.backgroundColor.light,
  appContentBg: mainTheme.backgroundColor.white,
  appBorderColor: '#FFFFFF',
  appBorderRadius: 4,

  // Typography
  fontBase: mainTheme.font.default,
  fontCode: 'monospace',

  // Text colors
  textColor: mainTheme.textColor.default,
  textInverseColor: mainTheme.textColor.onDark,

  // Toolbar default and active colors
  barTextColor: mainTheme.textColor.onDark,
  barSelectedColor: mainTheme.textColor.onDark,
  barBg: mainTheme.backgroundColor.primary,

  // Form colors
  inputBg: mainTheme.backgroundColor.input,
  inputBorder: mainTheme.backgroundColor.input,
  inputTextColor: mainTheme.textColor.default,
  inputBorderRadius: 5,

  brandTitle: 'Roasted | Bellwether Coffee',
  brandUrl: 'https://www.bellwethercoffee.com/',
  brandImage: 'https://1wlmjw5vy7a2kdpb42r1sgg1-wpengine.netdna-ssl.com/wp-content/uploads/2019/03/Bellwether-Coffee-logo.png.webp',
});