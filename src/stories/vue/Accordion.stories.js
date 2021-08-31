import Accordion from '../../components/Accordion/Accordion.vue';

export default {
  title: 'Vue/Accordion',
  component: Accordion,
  argTypes: {
    /**
     * Slots
     * */
    default: {
      control: 'text',
      description: 'Accordion Content',
      defaultValue: `
        <p>Accordion Content</p>
      `,
    },
    title: {
      control: 'text',
      description: 'Accordion Title',
      defaultValue: 'Title',
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Accordion },
  template: `
    <accordion v-bind="$props">
      <template #title>${ args.title }</template>
      ${ args.default }
    </accordion>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Accordion <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});
