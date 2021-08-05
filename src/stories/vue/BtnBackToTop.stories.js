import BtnBackToTop from '../../components/BtnBackToTop/BtnBackToTop.vue';

export default {
  title: 'Vue/BtnBackToTop',
  component: BtnBackToTop,
  argTypes: {
    /**
     * Events
     * */
    scrollToTop: {
      action: 'scrollToTop',
      description: 'Scroll to the top of the page',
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
      defaultValue: 'Back to top',
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { BtnBackToTop },
  template: `
    <div style="position: relative; height: 10rem;">
      <btn-back-to-top @scrollToTop="scrollToTop" v-bind="$props" style="position: absolute;">
        ${ args.default }
      </btn-back-to-top>
    </div>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> { BtnBackToTop } <span class="code-pink">from</span> <span class="code-yellow">"..."</span>;
    </code>
  `,
});
