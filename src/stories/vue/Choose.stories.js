import Choose from '../../components/Choose/Choose.vue';

export default {
  title: 'Vue/Choose',
  component: Choose,
  argTypes: {
    /**
     * v-model prop
     */
    value: {
      description: '[v-model] Selected choose option value.',
      defaultValue: undefined,
      control: {
        type: 'text'
      },
    },
    /**
     * Props
     */
    options: {
      description: 'Array of object options. Include "type" prop to indicate the type of option (avaialble "icon", "text", "image" and "html"). See the examples below to find how to use the other variations.',
      defaultValue: [
        {type: 'icon', icon: 'format_align_left', value: 'left'},
        {type: 'icon', icon: 'format_align_center', value: 'center'},
        {type: 'icon', icon: 'format_align_right', value: 'right'},
        {type: 'icon', icon: 'format_align_justify', value: 'justify'},
      ],
      control: {
        type: 'array',
      },
    },
    name: {
      description: 'Input name.',
      defaultValue: 'example',
      control: {
        type: 'text'
      },
    },
    type: {
      description: 'Selected option color type.',
      defaultValue: 'primary',
      control: {
        type: 'select',
        options: [
          'black',
          'blue',
          'critical',
          'dark-grey',
          'grey',
          'primary',
          'secondary',
          'success',
          'tertiary',
          'true-black',
          'white',
        ],
      },
    },
    textType: {
      description: 'Unselected option text color type.',
      defaultValue: 'default',
      control: {
        type: 'select',
        options: [
          'blue',
          'critical',
          'dark-grey',
          'default',
          'grey',
          'primary',
          'secondary',
          'success',
          'tertiary',
          'true-black',
          'white',
        ],
      },
    },
    bgType: {
      description: 'Unselected options background color type.',
      defaultValue: 'input',
      control: {
        type: 'select',
        options: [
          'black',
          'blue',
          'critical',
          'dark-grey',
          'default',
          'grey',
          'input',
          'primary',
          'secondary',
          'success',
          'tertiary',
          'true-black',
        ],
      },
    },
    /**
     * Events
     */
    input: {
      action: 'input',
      description: 'Triggered when an option is selected. Returns the selected option value, auto-bind for v-model.',
      table: {
        category: 'Events',
      }
    },
    change: {
      action: 'change',
      description: 'Event triggered when the selected option has changed.',
      table: {
        category: 'Events',
      }
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Choose },
  template: `
    <choose v-bind="$props" @input="input" @change="change"/>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Choose <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const ExampleWithText = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Choose },
  template: `
    <choose name="choose-with-text" :options="[
      {text: 'Hi', value: 'hi'},
      {text: 'Hey', value: 'hey'},
      {text: 'Hello', value: 'hello'},
      {text: 'Howdy', value: 'howdy'},
    ]" @input="input" @change="change"/>
  `,
});

export const ExampleWithImages = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Choose },
  template: `
    <choose name="choose-with-images" :options="[
      {type: 'image', url: 'https://iconarchive.com/download/i98401/dakirby309/simply-styled/OS-Android.ico', value: 'android'},
      {type: 'image', url: 'https://img.icons8.com/glyph-neue/2x/mac-os.png', value: 'iphone'},
    ]" @input="input" @change="change"/>
  `,
});

export const ExampleWithHtmlContent = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Choose },
  template: `
    <choose name="choose-with-html" :options="[
      {type: 'html', html: 'html', value: 'html'},
    ]" @input="input" @change="change"/>
  `,
});
