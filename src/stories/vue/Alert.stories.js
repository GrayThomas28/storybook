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
    },
  },
  args: {
    default: '<p>Alert Default</p>',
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
  template: '<alert type="confirmation"><p>Alert Confirmation</p></alert>',
});

export const TypeCritical = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: '<alert type="critical"><p>Alert Critical</p></alert>',
});

export const TypeWarning = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: '<alert type="warning"><p>Alert Warning</p></alert>',
});

export const TypeAlertWithIcon = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: `
    <alert type="confirmation">
      <p>
        <i class="ri-information-line"></i>
        Alert with icon
      </p>
    </alert>
  `,
});
