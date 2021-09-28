import { mainTheme } from '../src/themes';
import '@bellwethercoffee/roasted-styles';

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  backgrounds: {
    default: 'White',
    values: [
      {
        name: 'White',
        value: mainTheme.backgroundColor.secondary,
      },
      {
        name: 'Black',
        value: mainTheme.backgroundColor.primary,
      },
      {
        name: 'Dark',
        value: mainTheme.backgroundColor.dark,
      },
      {
        name: 'Light',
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
