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

export const Type = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { RadioOption },
  template: `
    <div>
      <div class="flex justify-space-between">
        <radio-option type="black">black</radio-option>
        <radio-option type="blue">blue</radio-option>
        <radio-option type="critical">critical</radio-option>
        <radio-option type="dark-grey">dark-grey</radio-option>
        <radio-option type="grey">grey</radio-option>
        <radio-option type="primary">primary</radio-option>
      </div>
      <br />
      <div class="flex justify-space-between">
        <radio-option type="secondary">secondary</radio-option>
        <radio-option type="success">success</radio-option>
        <radio-option type="tertiary">tertiary</radio-option>
        <radio-option type="true-black">true-black</radio-option>
        <radio-option type="white">white</radio-option>
      </div>
    </div>
  `,
});
