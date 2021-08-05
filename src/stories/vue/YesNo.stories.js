import YesNo from '../../components/YesNo/YesNo.vue';

export default {
  title: 'Vue/YesNo',
  component: YesNo,
  argTypes: {
    /**
     * Events
     * */
    change: {
      action: 'change',
      description: 'Handles radio input value change event',
      table: {
        category: 'Events',
      },
    },
    input: {
      action: 'input',
      table: {
        disable: true,
      },
    },
    /**
     * Props
     * */
    // cancelLabel: {
    //   control: 'text',
    //   description: 'Label for cancel button',
    //   defaultValue: 'Cancel',
    // },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { YesNo },
  template: `
    <yes-no
      id="loading_dock"
      name="loading_dock"
      @change="change"
    />
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> { YesNo } <span class="code-pink">from</span> <span class="code-yellow">"..."</span>;
    </code>
  `,
});
