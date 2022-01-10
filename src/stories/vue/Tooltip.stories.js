import Tooltip from '../../components/Tooltip/Tooltip.vue';

export default {
  title: 'Vue/Tooltip',
  component: Tooltip,
  argTypes: {
    /**
     * Props
     * */
    tooltip: {
      control: 'text',
      description: 'Tooltip text',
    },
    position: {
      control: {
        type: 'select',
        options: [
          'top',
          'top-start',
          'top-end',
          'bottom',
          'bottom-start',
          'bottom-end',
        ],
      }
    },
    /**
     * Slots
     * */
    default: {
      control: 'text',
      description: 'Text',
    },
  },
  args: {
    tooltip: 'Tooltip text',
    default: 'Hover over me',
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Tooltip },
  template: `<tooltip v-bind="$props">${ args.default }</tooltip>`,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Tooltip <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});


export const TooltipTop = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Tooltip },
  template: `<tooltip position="top" v-bind="$props">${ args.default }</tooltip>`,
});


export const TooltipTopStart = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Tooltip },
  template: `<tooltip position="top-start" v-bind="$props">${ args.default }</tooltip>`,
});

export const TooltipTopEnd = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Tooltip },
  template: `<tooltip position="top-end" v-bind="$props">${ args.default }</tooltip>`,
});

export const TooltipBottom = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Tooltip },
  template: `<tooltip position="bottom" v-bind="$props">${ args.default }</tooltip>`,
});

export const TooltipBottomStart = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Tooltip },
  template: `<tooltip position="bottom-start" v-bind="$props">${ args.default }</tooltip>`,
});

export const TooltipBottomEnd = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Tooltip },
  template: `<tooltip position="bottom-end" v-bind="$props">${ args.default }</tooltip>`,
});
