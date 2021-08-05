import Segment from '../../components/segment/Segment.vue';

export default {
  title: 'Vue/Segment',
  component: Segment,
  argTypes: {
    /**
     * Slots
     * */
    default: {
      control: 'text',
      description: 'Segment Content',
      defaultValue: `
        <li class="active">Text 1</li>
        <li>Text 2</li>
        <li>Text 3</li>
      `,
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Segment },
  template: `
    <segment v-bind="$props">${ args.default }</segment>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> { Segment } <span class="code-pink">from</span> <span class="code-yellow">"..."</span>;
    </code>
  `,
});
