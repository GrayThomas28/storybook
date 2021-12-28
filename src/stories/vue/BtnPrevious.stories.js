import BtnPrevious from '../../components/BtnPrevious/BtnPrevious.vue';

export default {
  title: 'Vue/BtnPrevious',
  component: BtnPrevious,
  argTypes: {
    /**
     * Events
     * */
    back: {
      action: 'back',
      description: 'Links to previously visited page',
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
    referrer: {
      description: 'Flag that indicates if the document referrer will be used to go back instead of the browser\'s history. This is useful if the previous page needs to load again.',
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
    referrer: false,
    default: 'Previous',
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { BtnPrevious },
  template: `
    <btn-previous
      v-bind="$props"
      @back="back"
    >
      ${ args.default }
    </btn-previous>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> BtnPrevious <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const Type = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { BtnPrevious },
  template: `
    <div>
      <div class="flex flex-wrap justify-space-around">
        <btn-previous type="alternative" style="position: static;">alternative</btn-previous>
        <btn-previous type="critical" style="position: static;">critical</btn-previous>
        <btn-previous style="position: static;">primary</btn-previous>
      </div>
      <br />
      <div class="flex flex-wrap justify-space-around">
        <btn-previous type="secondary" style="position: static;">secondary</btn-previous>
        <btn-previous type="success" style="position: static;">success</btn-previous>
        <btn-previous type="tertiary" style="position: static;">tertiary</btn-previous>
      </div>
    </div>
  `,
});
