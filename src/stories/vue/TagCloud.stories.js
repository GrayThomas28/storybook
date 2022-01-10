import TagCloud from '../../components/TagCloud/TagCloud.vue';

export default {
  title: 'Vue/TagCloud',
  component: TagCloud,
  argTypes: {
    /**
     * Events
     * */
    click: {
      action: 'click',
      description: 'Triggered when a tag is clicked.',
      table: {
        category: 'Events',
      }
    },
    change: {
      action: 'change',
      description: 'Event triggered when the selected tag has changed.',
      table: {
        category: 'Events',
      }
    },
    input: {
      action: 'input',
      description: 'Triggered when a tag is selected and returns selected tag.',
      table: {
        category: 'Events',
      }
    },
    option: {
      action: 'option',
      description: 'Triggered when a tag is selected. Returns the selected option.',
      table: {
        category: 'Events',
      }
    },
    /**
     * Props
     * */
    adminStyles: {
      description: 'Flag that indicates if admin styles should be applied or not.',
      control: {
        type: 'boolean',
      },
    },
    name: {
      control: 'text',
      description: 'Input name',
    },
    options: {
      description: 'Tag options (array or object)',
      control: {
        type: 'array',
      },
    },
    value: {
      description: '[v-model] value',
      control: {
        type: 'text'
      },
    },
    /**
     * Slots
     * */
    default: {
      control: 'text',
      description: 'Slot text after label',
    },
  },
  args: {
    adminStyles: false,
    name: 'tag-cloud-name',
    options: ['Tag Cloud 1', 'Tag Cloud 2', 'Tag Cloud 3'],
    value: undefined,
    default: '',
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { TagCloud },
  template: `
    <tag-cloud
      v-bind="$props"
      @change="change"
      @click="click"
      @input="input"
      @option="option"
    >
      ${ args.default }
    </tag-cloud>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> TagCloud <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const AdminStyles = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { TagCloud },
  template: `
    <tag-cloud
      v-bind="$props"
      adminStyles
    >
      ${ args.default }
    </tag-cloud>
  `,
});
