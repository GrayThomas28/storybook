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
    value: { 
      description: 'Flag that indicates if confirmation dialog should be visible or not. When true, the confirmation dialog will be shown, the cancel or confirm buttons will close the confirmation and set this value to false.',
      control: {
        type: 'boolean',
      },
      defaultValue: true,
    },
    scrollTo: { 
      description: 'Flag that indicates if we should scroll to confirm dialog.',
      control: {
        type: 'boolean',
      },
      defaultValue: false,
    },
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
          'alternative',
          'critical',
          'primary',
          'secondary',
          'success',
          'tertiary',
        ],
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
