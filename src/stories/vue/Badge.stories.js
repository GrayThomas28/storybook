import Badge from '../../components/Badge/Badge.vue';

export default {
  title: 'Vue/Badge',
  component: Badge,
  argTypes: {
    /**
     * Props
     * */
    type: {
      control: {
        type: 'select',
        options: [
          'blue',
          'critical',
          'dark-grey',
          'default',
          'grey',
          'input',
          'primary',
          'secondary',
          'tertiary',
          'true-black',
        ],
      },
    },
    /**
     * Slots
     * */
    default: {
      control: 'text',
      description: 'Badge Text',
      defaultValue: 'Badge Text',
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Badge },
  template: `<badge v-bind="$props">${ args.default }</badge>`,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Badge <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const TypeBlue = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Badge },
  template: '<badge type="blue">Badge Blue</badge>',
});

export const TypeCritical = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Badge },
  template: '<badge type="critical">Badge Critical</badge>',
});

export const TypeDarkGrey = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Badge },
  template: '<badge type="dark-grey">Badge Dark Grey</badge>',
});

export const TypeDefault = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Badge },
  template: '<badge type="default">Badge Default</badge>',
});

export const TypeGrey = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Badge },
  template: '<badge type="grey">Badge Grey</badge>',
});

export const TypeInput = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Badge },
  template: '<badge type="input">Badge Input</badge>',
});

export const TypePrimary = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Badge },
  template: '<badge type="primary">Badge Primary</badge>',
});

export const TypeSecondary = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Badge },
  template: '<badge type="secondary">Badge Secondary</badge>',
});

export const TypeTertiary = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Badge },
  template: '<badge type="tertiary">Badge Tertiary</badge>',
});

export const TypeTrueBlack = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Badge },
  template: '<badge type="true-black">Badge True Black</badge>',
});
