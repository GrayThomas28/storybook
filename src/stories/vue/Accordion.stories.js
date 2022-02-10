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
    },
    title: {
      control: 'text',
      description: 'Accordion Title',
    },
  },
  args: {
    default: `
      <p>Accordion Content</p>
    `,
    title: 'Title',
  }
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

export const RoasterTheme = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Accordion },
  template: `
    <div class="roaster-theme bg-primary" style="margin: -3rem -2rem; padding: 4rem;">
      <accordion v-bind="$props">
        <template #title>${ args.title }</template>
        ${ args.default }
      </accordion>
    </div>
  `,
});

export const MultipleExample = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Accordion },
  template: `
    <div style="margin: -3rem -2rem; padding: 4rem;">
      <accordion v-bind="$props">
        <template #title>First accordion</template>
        This content has a <select style="width: 150px"><option>Option A</option><option>Option B</option></select> form.
      </accordion>
      <accordion v-bind="$props">
        <template #title>Second accordion</template>
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
      </accordion>
    </div>
  `,
});
