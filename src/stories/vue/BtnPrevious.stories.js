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
    referrer: {
      description: 'Flag that indicates if the document referrer will be used to go back instead of the browser\'s history. This is useful if the previous page needs to load again.',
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
        <btn-previous type="black" style="position: static;">black</btn-previous>
        <btn-previous type="blue" style="position: static;">blue</btn-previous>
        <btn-previous type="critical" style="position: static;">critical</btn-previous>
        <btn-previous type="dark-grey" style="position: static;">dark-grey</btn-previous>
        <btn-previous type="grey" style="position: static;">grey</btn-previous>
        <btn-previous type="plain" style="position: static;">plain</btn-previous>
      </div>
      <br />
      <div class="flex flex-wrap justify-space-around">
        <btn-previous style="position: static;">primary (default)</btn-previous>
        <btn-previous type="secondary" style="position: static;">secondary</btn-previous>
        <btn-previous type="success" style="position: static;">success</btn-previous>
        <btn-previous type="tertiary" style="position: static;">tertiary</btn-previous>
        <btn-previous type="true-black" style="position: static;">true-black</btn-previous>
      </div>
    </div>
  `,
});
