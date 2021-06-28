import { mainTheme } from '../src/themes';

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  backgrounds: {
    default: 'White',
    values: [
      {
        name: 'White',
        value: mainTheme.backgroundColor.white,
      },
      {
        name: 'Dark',
        value: mainTheme.backgroundColor.black,
      },
      {
        name: 'Light Grey',
        value: mainTheme.backgroundColor.light,
      },
    ],
  },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
}
