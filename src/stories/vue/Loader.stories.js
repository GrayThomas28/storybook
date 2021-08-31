import Loader from '../../components/Loader/Loader.vue';

export default {
  title: 'Vue/Loader',
  component: Loader,
  argTypes: {
    /**
     * Props
     * */
    fullscreen: { 
      control: {
        type: 'boolean',
      },
    },
    message: {
      control: 'text',
      description: 'Loader Text',
    },
    position: {
      control: {
        type: 'select',
        options: [
          'center-center',
          'top-center',
          'bottom-center',
          'center-left',
          'center-right',
        ],
      }
    },
  },
};

// TODO: Add message control
export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Loader },
  template: `
    <div style="position: relative; height: 40rem;">
      <loader v-bind="$props" />
    </div>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Loader <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const Default = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Loader },
  template: `
    <div style="position: relative; height: 20rem;">
      <loader />
    </div>
  `,
});

export const LoaderWithMessage = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Loader },
  template: `
    <div style="position: relative; height: 20rem;">
      <loader message="Loader with message" />
    </div>
  `,
});

export const PositionCenterCenter = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Loader },
  template: `
    <div style="position: relative; height: 20rem;">
      <loader />
    </div>
  `,
});

export const PositionTopCenter = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Loader },
  template: `
    <div style="position: relative; height: 20rem;">
      <loader position="top-center" />
    </div>
  `,
});

export const PositionBottomCenter = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Loader },
  template: `
    <div style="position: relative; height: 20rem;">
      <loader position="bottom-center" />
    </div>
  `,
});

export const PositionCenterLeft = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Loader },
  template: `
    <div style="position: relative; height: 20rem;">
      <loader position="center-left" />
    </div>
  `,
});

export const PositionCenterRight = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Loader },
  template: `
    <div style="position: relative; height: 20rem;">
      <loader position="center-right" />
    </div>
  `,
});
