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
        options: ['critical', 'default', 'success', 'tertiary'],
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
      <span class="code-pink">import</span> { Alert } <span class="code-pink">from</span> <span class="code-yellow">"..."</span>;
    </code>
  `,
});

export const TypeCritical = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: '<alert type="critical">Alert Critical</alert>',
});

export const TypeDefault = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Alert },
  template: '<alert>Alert Default</alert>',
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
