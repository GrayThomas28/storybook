import { mainTheme } from '../src/themes';
import '../node_modules/@bellwethercoffee/roasted-styles/dist/css/styles.css';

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
        value: mainTheme.backgroundColor.trueBlack,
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
