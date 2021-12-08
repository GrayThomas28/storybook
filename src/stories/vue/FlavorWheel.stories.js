import FlavorWheel from '../../components/FlavorWheel/FlavorWheel.vue';

export default {
  title: 'Vue/FlavorWheel',
  component: FlavorWheel,
  argTypes: {
    /**
     * Events
     * */
    input: {
      action: 'input',
      description: 'Triggered when a node is selected. Returns all selected nodes',
      table: {
        category: 'Events',
      },
    },
    change: {
      action: 'change',
      description: 'Event triggered the wheel has changed.',
      table: {
        category: 'Events',
      }
    },
    /**
     * Props
     */
    value: {
      description: 'Array initial nodes, each one string path.',
      control: {
        type: 'array',
      },
    },
    disabled: {
      description: 'Allows click events if is true.',
      control: {
        type: 'boolean',
      },
    },
  },
  args: {
    value: [
      'Clove-Brown Spice-Spices-base',
      'Blackberry-Berry-Fruity-base',
      'Pomegranate-Other Fruit-Fruity-base',
      'Green Vegetative-Green Vegetative-base',
      'Other-base',
    ],
    disabled: false,
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { FlavorWheel },
  template: `
    <div class="flex justify-center">
      <flavor-wheel
        v-bind="$props"
        @input="input" @change="change"
      >
        ${ args.default }
      </flavor-wheel>
    </div>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> FlavorWheel <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});
