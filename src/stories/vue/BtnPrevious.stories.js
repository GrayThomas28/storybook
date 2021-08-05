import BtnPrevious from '../../components/BtnPrevious/BtnPrevious.vue';

export default {
  title: 'Vue/BtnPrevious',
  component: BtnPrevious,
  argTypes: {
    /**
     * Events
     * */
    goToPreviousPage: {
      action: 'goToPreviousPage',
      description: 'Links to previously visited page',
      table: {
        category: 'Events',
      },
    },
    /**
     * Slots
     * */
    default: {
      control: 'text',
      description: 'Button Text',
      defaultValue: 'Previous',
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { BtnPrevious },
  template: `
    <btn-previous
      v-bind="$props"
      @goToPreviousPage="goToPreviousPage"
    >
      ${ args.default }
    </btn-previous>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> { BtnPrevious } <span class="code-pink">from</span> <span class="code-yellow">"..."</span>;
    </code>
  `,
});

