import Spacer from '../../components/spacer/Spacer.vue';

export default {
  title: 'Vue/Spacer',
  component: Spacer,
  argTypes: {
    /**
     * Slots
     * */
    default: {
      control: 'text',
      description: 'Spacer Text',
      defaultValue: 'Spacer Text',
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Spacer },
  template: `<spacer v-bind="$props">${ args.default }</spacer>`,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> { Spacer } <span class="code-pink">from</span> <span class="code-yellow">"..."</span>;
    </code>
  `,
});

export const SpacerWithText = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Spacer },
  template: `<spacer>Spacer with text</spacer>`,
});

export const SpacerWithoutText = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Spacer },
  template: `<spacer />`,
});

export const SpacerWithoutMargin = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Spacer },
  template: `<spacer class="no-margin">Spacer withot margin</spacer>`,
});
