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
      description: 'Closes the modal',
      table: {
        category: 'Events',
      },
    },
    /**
     * Props
     * */
    isOpened: { 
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
      defaultValue: `
        <p>Text</p>
        <button class="btn-secondary">Button</button>
      `,
    },
    title: {
      control: 'text',
      description: 'Modal Title Content',
      defaultValue: 'Modal Title',
    },
    subtitle: {
      control: 'text',
      description: 'Modal Subtitle Content',
      defaultValue: 'Modal Subtitle',
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Modal },
  template: `
    <modal
      v-bind="$props"
      isOpened={true}
      @close="close"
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

