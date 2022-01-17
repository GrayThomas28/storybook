import DockedFooter from '../../components/DockedFooter/DockedFooter.vue';
import Cta from '../../components/Cta/Cta.vue';

export default {
  title: 'Vue/DockedFooter',
  component: DockedFooter,
  argTypes: {
    /**
     * Slots
     * */
    default: {
      control: 'text',
      description: 'Default slot',
    },
    /**
     * Props
     * */
    height: {
      control: 'number',
    },
    fixed: {
      control: 'boolean',
    },
    bordered: {
      control: 'boolean',
    },
    type: {
      control: {
        type: 'select',
        options: [
          'alternative',
          'critical',
          'default',
          'primary',
          'light',
          'secondary',
          'success',
          'tertiary',
        ],
      },
    },
    border: {
      control: {
        type: 'select',
        options: [
          'alternative',
          'critical',
          'dark',
          'primary',
          'light',
          'secondary',
          'soft',
          'success',
          'tertiary',
        ],
      },
    },
  },
  args: {
    height: 80,
    fixed: false,
    bordered: true,
    type: 'secondary',
    border: 'soft',
    default: 'Docked footer content.',
  }
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { DockedFooter },
  template: `
    <div style="height:80px;position:relative;">
    <docked-footer v-bind="$props">${ args.default }</docked-footer>
    </div>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> DockedFooter <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const ContainerButtonsExample = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { DockedFooter, Cta },
  data() {
    return {
      showFooter: false,
    };
  },
  methods: {
    toggle() {
      this.showFooter = !this.showFooter;
    },
  },
  template: `
    <div>
      <p>Click the button <cta @click="toggle" type="alternative">Toogle</cta> to toggle example's visibility.</p>
      <docked-footer v-show="showFooter" type="alternative" border="primary">
        <div class="container flex align-items-center justify-space-around">
          <cta type="critical" @click="toggle">Hide me</cta>
          <cta type="secondary" @click="toggle">Hide me</cta>
        </div>
      </docked-footer>
    </div>
  `,
});
