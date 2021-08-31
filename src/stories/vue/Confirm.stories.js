import Confirm from '../../components/Confirm/Confirm.vue';

export default {
  title: 'Vue/Confirm',
  component: Confirm,
  argTypes: {
    /**
     * Events
     * */
    cancel: {
      action: 'cancel',
      description: 'Handles cancel CTA event',
      table: {
        category: 'Events',
      },
    },
    confirm: {
      action: 'confirm',
      description: 'Handles confirm CTA event',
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
    cancelLabel: {
      control: 'text',
      description: 'Label for cancel button',
      defaultValue: 'Cancel',
    },
    confirmLabel: {
      control: 'text',
      description: 'Label for confirm button',
      defaultValue: 'Ok',
    },
    confirmType: {
      control: {
        type: 'select',
        options: [
          'black',
          'blue',
          'critical',
          'dark-grey',
          'grey',
          'plain',
          'primary',
          'secondary',
          'success',
          'tertiary',
          'true-black',
        ],
      },
    },
    value: { 
      control: {
        type: 'boolean',
      },
    },
    /**
     * Slots
     * */
    default: {
      control: 'text',
      description: 'Confirm Question',
      defaultValue: 'Confirm Question',
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Confirm },
  template: `
    <div style="position: relative; height: 20rem;">
      <confirm
        v-bind="$props"
        @cancel="cancel"
        @confirm="confirm"
      >
        ${ args.default }
      </confirm>
    </div>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Confirm <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});
