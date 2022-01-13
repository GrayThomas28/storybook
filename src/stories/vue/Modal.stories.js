import Modal from '../../components/Modal/Modal.vue';

export default {
  title: 'Vue/Modal',
  component: Modal,
  argTypes: {
    /**
     * Events
     * */
    close: {
      action: 'close',
      description: 'Event triggered when modal is closed.',
      table: {
        category: 'Events',
      },
    },
    open: {
      action: 'open',
      description: 'Event triggered when modal is opened.',
      table: {
        category: 'Events',
      },
    },
    input: {
      action: 'input',
      description: 'Event triggered to update v-model value.',
      table: {
        category: 'Events',
      },
    },
    /**
     * Props
     * */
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
      description: 'Modal Content',
    },
    title: {
      control: 'text',
      description: 'Modal Title Content',
    },
    subtitle: {
      control: 'text',
      description: 'Modal Subtitle Content',
    },
  },
  args: {
    default: `
      <p>Text</p>
      <button class="btn-secondary">Button</button>
    `,
    title: 'Modal Title',
    subtitle: 'Modal Subtitle',
    value: true,
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Modal },
  template: `
    <modal
      v-bind="$props"
      :isOpened="true"
      @close="close"
      @input="input"
      @open="open"
      style="position: relative;"
    >
      <template #title>${ args.title }</template>
      <template #subtitle>${ args.subtitle }</template>
      ${ args.default }
    </modal>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Modal <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});
