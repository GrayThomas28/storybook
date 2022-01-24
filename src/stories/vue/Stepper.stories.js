import Stepper from '../../components/Stepper/Stepper.vue';

export default {
  title: 'Vue/Stepper',
  component: Stepper,
  argTypes: {
    /**
     * Props
     * */
    step: {
      control: 'number',
    },
    steps: {
      control: 'array',
    },
    showCountdown: {
      control: 'boolean',
    },
    showText: {
      control: 'boolean',
    },
    canComplete: {
      control: 'boolean',
    },
    /**
     * Events
     * */
    complete: {
      action: 'complete',
      description: 'Triggered when component\'s canComplete flag is marked as true and last step is shown.',
      table: {
        category: 'Events',
      },
    },
  },
  args: {
    step: 1,
    steps: [
      {value: 0, text: 'Label for step 1'},
      {value: 1, text: 'The step 2'},
      {value: 2, text: 'Step 3'},
      {value: 3, text: 'Last, step 4'},
    ],
    showCountdown: true,
    showText: true,
    canComplete: false,
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Stepper },
  template: `
    <stepper v-bind="$props" @complete="complete"></stepper>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Stepper <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const InContainer = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Stepper },
  template: `
    <div class="bg-light">
      <div class="container">
        <stepper v-bind="$props"></stepper>
      </div>
    </div>
  `,
});

export const RoasterTheme = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Stepper },
  template: `
    <div class="roaster-theme bg-dark">
      <div class="container">
        <stepper v-bind="$props"></stepper>
      </div>
    </div>
  `,
});
