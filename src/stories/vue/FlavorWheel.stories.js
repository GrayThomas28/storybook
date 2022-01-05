import FlavorWheel from '../../components/FlavorWheel/FlavorWheel.vue';

export default {
  title: 'Vue/FlavorWheel',
  component: FlavorWheel,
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
    change: {
      action: 'change',
      description: 'Event triggered the wheel has changed.',
      table: {
        category: 'Events',
      }
    },
    loaded: {
      action: 'loaded',
      description: 'Event triggered the component is created',
      table: {
        category: 'Events',
      }
    },
    rendered: {
      action: 'rendered',
      description: 'Event triggered the component is mounted',
      table: {
        category: 'Events',
      }
    },
    ready: {
      action: 'ready',
      description: 'Event triggered the component is ready',
      table: {
        category: 'Events',
      }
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
    maxHeight: {
     description: 'sets a max-height to the wheel, default is 850px',
     control: {
       type: 'text',
     },
    },
    maxWidth: {
     description: 'sets a max-width to the wheel, default is 850px',
     control: {
       type: 'text',
     },
    },
    opacity: {
     description: 'sets an opacity to the wheel when highligthed, default is 0.5',
     control: {
       type: 'number',
     },
    },
    roasterTheme: {
     description: 'sets diferent background colors depending on roaster theme',
     control: {
       type: 'boolean',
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
  components: { FlavorWheel },
  template: `
    <div class="flex justify-center">
      <flavor-wheel
        v-bind="$props"
        @input="input" @change="change"
      >
        ${ args.default }
      </flavor-wheel>
    </div>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> FlavorWheel <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const RoasterThemeFlavorWheel = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { FlavorWheel },
  template: `
    <div class="roaster-theme bg-primary flex justify-center">
      <flavor-wheel
        v-bind="$props"
        @input="input" @change="change"
        :roasterTheme="true"
      >
        ${ args.default }
      </flavor-wheel>
    </div>
  `,
});
