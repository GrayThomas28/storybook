import YesNo from '../../components/YesNo/YesNo.vue';

export default {
  title: 'Vue/YesNo',
  component: YesNo,
  argTypes: {
    /**
     * Events
     * */
    change: {
      action: 'change',
      description: 'Handles radio input value change event',
      table: {
        category: 'Events',
      },
    },
    input: {
      action: 'input',
      description: 'Triggered when an input is selected. Returns selected input for v-model.',
      table: {
        category: 'Events',
      }
    },
    /**
     * Props
     * */
    name: {
      control: 'text',
      description: 'Input name',
    },
    options: {
      description: 'Component options (array or object)',
      control: {
        type: 'object',
      },
    },
    value: {
      description: '[v-model] value',
      control: {
        type: 'text'
      },
    },
  },
  args: {
    name: undefined,
    options: {'yes': 'Yes', 'no': 'No'},
    value: undefined,
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { YesNo },
  template: `
    <yes-no
      @change="change"
      @input="input"
      v-bind="$props"
    />
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> YesNo <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});
