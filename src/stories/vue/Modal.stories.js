import Modal from '../../components/Modal/Modal.vue';
import Cta from '../../components/Cta/Cta.vue';

export default {
  title: 'Vue/Modal',
  component: Modal,
  argTypes: {
    /**
     * Events
     */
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
    canClose: {
      control: {
        type: 'boolean',
      },
    },
    disabledDirective: {
      control: {
        type: 'boolean',
      },
    },
    /**
     * Slots
     */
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
    canClose: true,
    disabledDirective: false,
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

export const InteractableExample = (args, { argTypes }) => ({
  components: { Modal, Cta },
  data() {
    return {
      showModal: false,
    };
  },
  methods: {
    open() {
      this.$refs.interactableModal.open();
    },
    close() {
      this.$refs.interactableModal.close();
    },
    toggle() {
      this.$refs.interactableModal.toggle();
    },
  },
  template: `
    <div>
      <p>Click the open button to interact with a modal in this window.</p>
      <div>
        <cta @click="open">Open</cta>
      </div>
      <div>
        <modal ref="interactableModal" v-model="showModal">
          This is the interactable modal.
          <div>
            <cta @click="close" type="critical">Close me</cta>
            <cta @click="toggle" type="tertiary">Toggle me</cta>
          </div>
        </modal>
      </div>
    </div>
  `,
});

export const VModelExample = (args, { argTypes }) => ({
  components: { Modal, Cta },
  data() {
    return {
      showModal: false,
    };
  },
  methods: {
    open() {
      this.showModal = true;
    },
    close() {
      this.showModal = false;
    },
  },
  template: `
    <div>
      <p>Click the open button to interact with a modal in this window, it will hide/open using v-model (value <span color="color-critical">{{showModal}}</span>).</p>
      <div>
        <modal v-model="showModal">
          This is the interactable v-mdel modal.
          <div>
            <cta @click="close" type="critical">Close me</cta>
          </div>
        </modal>
      </div>
      <div>
        <cta @click="open">Open</cta>
      </div>
    </div>
  `,
});