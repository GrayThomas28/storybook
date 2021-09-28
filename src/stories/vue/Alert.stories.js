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
          'confirmation',
          'critical',
          'warning',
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

export const TypeConfirmation = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: '<alert type="confirmation">Alert Confirmation</alert>',
});

export const TypeCritical = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: '<alert type="critical">Alert Critical</alert>',
});

export const TypeWarning = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: '<alert type="warning">Alert Warning</alert>',
});

export const TypeAlertWithIcon = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: `
    <alert type="confirmation">
      <i class="ri-information-line"></i>
      Alert with icon
    </alert>
  `,
});
