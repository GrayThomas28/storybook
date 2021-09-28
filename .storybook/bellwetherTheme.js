import { create } from '@storybook/theming';

import { mainTheme } from '../src/themes';

export default create({
  base: 'light',

  colorPrimary: mainTheme.textColor.primary,
  colorSecondary: mainTheme.textColor.secondary,

  // UI
  appBg: mainTheme.backgroundColor.light,
  appContentBg: mainTheme.backgroundColor.secondary,
  appBorderColor: '#FFFFFF',
  appBorderRadius: 4,

  // Typography
  fontBase: mainTheme.font.default,
  fontCode: 'monospace',

  // Text colors
  textColor: mainTheme.textColor.primary,
  textInverseColor: mainTheme.textColor.secondary,

  // Toolbar default and active colors
  barTextColor: mainTheme.textColor.secondary,
  barSelectedColor: mainTheme.textColor.secondary,
  barBg: mainTheme.backgroundColor.primary,

  // Form colors
  inputBg: mainTheme.backgroundColor.light,
  inputBorder: mainTheme.backgroundColor.light,
  inputTextColor: mainTheme.textColor.primary,
  inputBorderRadius: 5,

  brandTitle: 'Roasted | Bellwether Coffee',
  brandUrl: 'https://www.bellwethercoffee.com/',
  brandImage: 'https://1wlmjw5vy7a2kdpb42r1sgg1-wpengine.netdna-ssl.com/wp-content/uploads/2019/03/Bellwether-Coffee-logo.png.webp',
});