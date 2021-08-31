import Spacer from '../../components/Spacer/Spacer.vue';

export default {
  title: 'Vue/Spacer',
  component: Spacer,
  argTypes: {
    /**
     * Props
     * */
    noMargin: {
      control: 'boolean',
      description: 'No margin flag',
      defaultValue: false,
    },
    type: {
      description: 'Color type.',
      defaultValue: 'none',
      control: {
        type: 'select',
        options: [
          'black',
          'blue',
          'critical',
          'dark-grey',
          'default',
          'grey',
          'none',
          'primary',
          'secondary',
          'success',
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
      description: 'Spacer Text',
      defaultValue: '-- Spacer Text --',
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Spacer },
  template: `
    <spacer v-bind="$props">${ args.default }</spacer>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Spacer <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});


export const SpacerWithoutSlot = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Spacer },
  template: `<spacer type="black"/>`,
});
