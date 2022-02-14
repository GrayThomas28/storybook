import FlavorPills from '../../components/FlavorPills/FlavorPills.vue';

export default {
  title: 'Vue/FlavorPills',
  component: FlavorPills,
  argTypes: {
    /**
     * Events
     * */
    input: {
      action: 'input',
      description: 'Triggered when a node is selected. Returns all selected nodes',
      table: {
        category: 'Events',
      },
    },
    /**
     * Props
     */
    value: {
      description: 'Array initial nodes, each one string path.',
      control: {
        type: 'array',
      },
    },
    /**
     * Optional props
     */
    disabled: {
     description: 'Allows click events if is false. default is true.',
     control: {
       type: 'boolean',
     },
    },
    field: {
      description: `
        selects which type of value is goning to bind to v-model. default is id
        available options (id, object, slug, name)
      `,
      control: {
        type: 'text',
      },
    },
    apiUrl: {
     description: `Base url used to fetch cupping notes, by default it fetches
      to the store production URL (https://store.bellwethercoffee.com/).`,
     control: {
       type: 'text',
     },
    },
    endpoint: {
     description: 'endpoint to fetch data(cuppingNotes).',
     control: {
       type: 'text',
     },
    },
  },
  args: {
    value: [83, 42, 36, 131, 40, 30],
    disabled: false,
    field: 'id',
    // dev url
    apiUrl: 'https://coderoastdev.wpengine.com/',
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { FlavorPills },
  template: `
    <div class="flex justify-center">
      <flavor-pills
        v-bind="$props"
        @input="input"
      >
        ${ args.default }
      </flavor-pills>
    </div>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span>
      <span class="code-yellow">{
        </span> FlavorPills <span class="code-yellow">
      }</span>
      <span class="code-pink">from</span>
      <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});


export const RoasterThemeFlavorPills = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { FlavorPills },
  template: `
    <div class="roaster-theme bg-primary flex justify-center">
      <flavor-pills
        v-bind="$props"
        @input="input"
      >
        ${ args.default }
      </flavor-pills>
    </div>
  `,
});
