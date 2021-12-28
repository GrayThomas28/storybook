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
    /**
     * Slots
     * */
    default: {
      control: 'text',
      description: 'Button Text',
    },
  },
  args: {
    default: 'Back to top',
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
      <span class="code-pink">import</span> <span class="code-yellow">{</span> BtnBackToTop <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const Type = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { BtnBackToTop },
  template: `
    <div>
      <div class="flex flex-wrap justify-space-around">
        <btn-back-to-top type="alternative" style="position: static;">alternative</btn-back-to-top>
        <btn-back-to-top type="critical" style="position: static;">critical</btn-back-to-top>
        <btn-back-to-top style="position: static;">primary</btn-back-to-top>
      </div>
      <br />
      <div class="flex flex-wrap justify-space-around">
        <btn-back-to-top type="secondary" style="position: static;">secondary</btn-back-to-top>
        <btn-back-to-top type="success" style="position: static;">success</btn-back-to-top>
        <btn-back-to-top type="tertiary" style="position: static;">tertiary</btn-back-to-top>
      </div>
    </div>
  `,
});
