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
      defaultValue: undefined,
    },
    options: {
      description: 'Component options (array or object)',
      defaultValue: {'yes': 'Yes', 'no': 'No'},
      control: {
        type: 'object',
      },
    },
    type: {
      control: {
        type: 'select',
        options: [
          'black',
          'blue',
          'critical',
          'dark-grey',
          'grey',
          'primary',
          'secondary',
          'success',
          'tertiary',
          'true-black',
          'white',
        ],
      },
    },
    value: {
      description: '[v-model] value',
      defaultValue: undefined,
      control: {
        type: 'text'
      },
    },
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
