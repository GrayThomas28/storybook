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
    size: {
      control: {
        type: 'select',
        defaultValue: 'default',
        options: [
          'default',
          'small',
        ],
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
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Checkbox <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const CheckboxType = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Checkbox },
  template: `
    <div>
      <div class="flex flex-wrap justify-space-between">
        <checkbox type="black">black</checkbox>
        <checkbox type="blue">blue</checkbox>
        <checkbox type="critical">critical</checkbox>
        <checkbox type="dark-grey">dark-grey</checkbox>
        <checkbox type="grey">grey</checkbox>
        <checkbox type="primary">primary</checkbox>
      </div>
      <br />
      <div class="flex flex-wrap justify-space-between">
        <checkbox type="secondary">secondary</checkbox>
        <checkbox type="success">success</checkbox>
        <checkbox type="tertiary">tertiary</checkbox>
        <checkbox type="true-black">true-black</checkbox>
        <checkbox type="white">white</checkbox>
      </div>
    </div>
  `,
});

export const CheckboxSmall = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Checkbox },
  template: `
    <checkbox size="small">
      Label
    </checkbox>
  `,
});
