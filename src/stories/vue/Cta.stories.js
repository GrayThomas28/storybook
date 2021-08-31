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
    appearance: {
      control: {
        type: 'select',
        options: ['default', 'light', 'white', 'outline'],
      },
    },
    tag: {
      control: {
        type: 'select',
        options: ['a', 'button'],
      },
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
          'plain',
          'primary',
          'secondary',
          'success',
          'tertiary',
          'true-black',
        ],
      },
    },
    variant: {
      control: {
        type: 'select',
        options: [
          'default',
          'round',
          'no-radius',
          'circle',
          'square',
          'border-thick',
        ],
      },
    },
    disabled: {
      description: 'Flag that indicates if the CTA is disabled or not.',
      defaultValue: false,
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
      defaultValue: 'Text',
    },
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

export const Type = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Cta },
  template: `
    <div>
      <div class="flex flex-wrap justify-space-around">
        <cta type="black">black</cta>
        <cta type="blue">blue</cta>
        <cta type="critical">critical</cta>
        <cta type="dark-grey">dark-grey</cta>
        <cta type="grey">grey</cta>
        <cta type="plain">plain</cta>
      </div>
      <br />
      <div class="flex flex-wrap justify-space-around">
        <cta>primary (default)</cta>
        <cta type="secondary">secondary</cta>
        <cta type="success">success</cta>
        <cta type="tertiary">tertiary</cta>
        <cta type="true-black">true-black</cta>
      </div>
    </div>
  `,
});

export const Appearance = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Cta },
  template: `
    <div class="flex justify-space-around">
      <cta>default</cta>
      <cta appearance="light">light</cta>
      <cta appearance="white">white</cta>
      <cta appearance="outline">outline</cta>
    </div>
  `,
});

export const Variant = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Cta },
  template: `
    <div>
      <div class="flex align-start justify-space-around">
        <cta>default</cta>
        <cta variant="round">round</cta>
        <cta variant="no-radius">no-radius</cta>
      </div>
      <br />
      <br />
      <div class="flex align-start justify-space-around">
        <div>
          <cta variant="circle">+</cta>
          <small>circle</small>
        </div>
        <div>
          <cta variant="square">+</cta>
          <small>square</small>
        </div>
        <cta appearance="outline" variant="border-thick">border-thick</cta>
      </div>
    </div>
  `,
});

/**
 * This is a convenience function that wraps the story in a function.
 * It can be used to set aditional parameters in CSF stories.
 * For MDX stories, params much be set in the params() function.
 */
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
