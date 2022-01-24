import Popover from '../../components/Popover/Popover.vue';
import Cta from '../../components/Cta/Cta.vue';

export default {
  title: 'Vue/Popover',
  component: Popover,
  argTypes: {
    /**
     * Props
     * */
    target: {
      control: 'text',
    },
    placement: {
      control: {
        type: 'select',
        options: [
          'auto',
          'auto-start',
          'auto-end',
          'top',
          'top-start',
          'top-end',
          'bottom',
          'bottom-start',
          'bottom-end',
          'right',
          'right-start',
          'right-end',
          'left',
          'left-start',
          'left-end',
        ],
      },
    },
    trigger: {
      control: {
        type: 'select',
        options: [
          'click',
          'hover',
        ],
      },
    },
    type: {
      control: {
        type: 'select',
        options: [
          'alternative',
          'critical',
          'dark',
          'light',
          'primary',
          'secondary',
          'success',
          'tertiary',
        ],
      },
    },
    minWidth: {
      control: 'number',
    },
    maxWidth: {
      control: 'number',
    },
    mobileBreakpoint: {
      control: 'number',
    },
    /**
     * Slots
     */
    default: {
      control: 'text',
    },
  },
  args: {
    target: 'target',
    placement: 'bottom-start',
    trigger: 'click',
    type: 'light',
    mobileBreakpoint: 425,
    default: 'Popover [slot] content.',
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Popover, Cta },
  template: `
    <div class="flex align-center " style="height: 300px">
      <cta id="target">#target button</cta>
      <popover v-bind="$props">${ args.default }</popover>
    </div>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Popover <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});
