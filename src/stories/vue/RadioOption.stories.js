import RadioOption from '../../components/RadioOption/RadioOption.vue';

export default {
  title: 'Vue/RadioOption',
  component: RadioOption,
  argTypes: {
    /**
     * Events
     * */
    change: {
      action: 'change',
      description: 'Handles radio input value change event',
      table: {
        category: 'Events',
      }
    },
    /**
     * Props
     * */
    name: {
      control: 'text',
      description: 'Input Name',
    },
    val: {
      control: 'text',
      description: 'Input Value',
      defaultValue: 'yes',
    },
    value: {
      control: 'text',
      description: 'V-model Value',
    },
    /**
     * Slots
     * */
    default: {
      control: 'text',
      description: 'Input Label',
      defaultValue: 'Label',
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { RadioOption },
  template: `
    <radio-option @change="change" v-bind="$props">
      ${ args.default }
    </radio-option>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> RadioOption <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});
