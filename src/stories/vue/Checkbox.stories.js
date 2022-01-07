import Checkbox from '../../components/Checkbox/Checkbox.vue';

export default {
  title: 'Vue/Checkbox',
  component: Checkbox,
  argTypes: {
    /**
     * Events
     * */
    change: {
      action: 'change',
      description: 'Handles checkbox input value change event',
      table: {
        category: 'Events',
      },
    },
    input: {
      action: 'input',
      table: {
        disable: true,
      },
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
    },
  },
  args: {
    name: 'name',
    val: 'yes',
    default: 'Label',
  }
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Checkbox },
  template: `
    <checkbox @change="change" v-bind="$props">
      ${ args.default }
    </checkbox>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Checkbox <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});
