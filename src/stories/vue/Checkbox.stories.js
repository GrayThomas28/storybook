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
    small: {
      defaultValue: false,
      control: {
        type: 'boolean',
      },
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
      <span class="code-pink">import</span> { Checkbox } <span class="code-pink">from</span> <span class="code-yellow">"..."</span>;
    </code>
  `,
});

export const CheckboxSmall = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Checkbox },
  template: `
    <checkbox small>
      Label
    </checkbox>
  `,
});
