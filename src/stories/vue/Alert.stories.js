import Alert from '../../components/Alert/Alert.vue';

export default {
  title: 'Vue/Alert',
  component: Alert,
  argTypes: {
    /**
     * Props
     * */
    type: {
      control: {
        type: 'select',
        options: [
          'black',
          'blue',
          'critical',
          'dark-grey',
          'default',
          'green',
          'input',
          'success',
          'tertiary',
          'true-black',
          'white',
        ],
      },
    },
    /**
     * Slots
     * */
    default: {
      control: 'text',
      description: 'Alert Content',
      defaultValue: 'Alert Default',
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: `<alert v-bind="$props">${ args.default }</alert>`,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Alert <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const TypeBlack = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: '<alert type="black">Alert Black</alert>',
});

export const TypeBlue = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: '<alert type="blue">Alert Blue</alert>',
});

export const TypeCritical = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: '<alert type="critical">Alert Critical</alert>',
});

export const TypeDarkGrey = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: '<alert type="dark-grey">Alert Dark Grey</alert>',
});

export const TypeDefault = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: '<alert>Alert Default</alert>',
});

export const TypeGreen = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: '<alert type="green">Alert Green</alert>',
});

export const TypeInput = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: '<alert type="input">Alert Input</alert>',
});

export const TypeSuccess = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: '<alert type="success">Alert Success</alert>',
});


export const TypeTertiary = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: '<alert type="tertiary">Alert Tertiary</alert>',
});

export const TypeTrueBlack = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: '<alert type="true-black">Alert TrueBlack</alert>',
});

export const TypeWhite = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: '<alert type="white">Alert White</alert>',
});
