import Cta from '../../components/Cta/Cta.vue';

export default {
  title: 'Vue/Cta',
  component: Cta,
  argTypes: {
    /**
     * Events
     * */
    click: {
      action: 'click',
      table: {
        category: 'Events',
      },
    },
    /**
     * Props
     * */
    type: {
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
    size: {
      control: {
        type: 'select',
        options: [
          'default',
          'large',
        ],
      },
    },
    tag: {
      control: {
        type: 'select',
        options: ['a', 'button'],
      },
    },
    disabled: {
      description: 'Flag that indicates if the CTA is disabled or not.',
      control: {
        type: 'boolean',
      },
    },
    /**
     * Slots
     * */
    default: {
      control: 'text',
      description: 'Button Text',
    },
  },
  args: {
    disabled: false,
    default: 'Text',
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Cta },
  template: `<cta @click="click" v-bind="$props">${ args.default }</cta>`,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Cta <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const TypeWeb = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Cta },
  template: `
    <div>
      <div class="flex flex-wrap justify-space-around">
        <cta type="alternative">alternative</cta>
        <cta type="critical">critical</cta>
        <cta>primary</cta>
      </div>
      <br />
      <div class="flex flex-wrap justify-space-around">
        <cta type="secondary">secondary</cta>
        <cta type="success">success</cta>
        <cta type="tertiary">tertiary</cta>
      </div>
    </div>
  `,
});

export const TypeRoaster = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Cta },
  template: `
    <div class="flex justify-space-around roaster-theme bg-primary" style="margin: -3rem -2rem; padding: 2rem;">
      <cta>primary</cta>
      <cta type="secondary">secondary</cta>
    </div>
  `,
});

export const RoasterSize = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Cta },
  template: `
    <div class="flex align-center justify-space-around roaster-theme bg-primary" style="margin: -3rem -2rem; padding: 2rem;">
      <cta>size default</cta>
      <cta size="large">size large</cta>
    </div>
  `,
});

export const Tag = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Cta },
  template: `
    <div class="flex align-start justify-space-around">
      <cta>button</cta>
      <cta tag="a">a</cta>
    </div>
  `,
});

export const Disabled = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Cta },
  template: `
    <div class="flex align-start justify-space-around">
      <cta>default</cta>
      <cta disabled>disabled</cta>
    </div>
  `,
});
