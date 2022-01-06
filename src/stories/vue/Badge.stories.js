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
          'alternative',
          'critical',
          'success',
          'tertiary',
        ],
      },
    },
    /**
     * Slots
     * */
    default: {
      control: 'text',
      description: 'Badge Text',
    },
  },
  args: {
    default: 'Badge Text',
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

export const TypeAlternative = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Badge },
  template: '<badge type="alternative">Badge Alternative</badge>',
});

export const TypeCritical = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Badge },
  template: '<badge type="critical">Badge Critical</badge>',
});

export const TypeSuccess = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Badge },
  template: '<badge type="success">Badge Success</badge>',
});

export const TypeTertiary = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Badge },
  template: '<badge type="tertiary">Badge Tertiary</badge>',
});
