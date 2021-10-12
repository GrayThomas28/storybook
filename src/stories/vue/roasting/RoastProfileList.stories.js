import RoastProfileList from '../../../components/Roasting/RoastProfileList.vue';

export default {
  title: 'Vue/Roasting/RoastProfileList',
  component: RoastProfileList,
  argTypes: {
    /**
     * v-model prop
     */
    value: {
      description: '[v-model] Selected roast profile IDs.',
      defaultValue: [],
      control: {
        type: 'array'
      },
    },
    /**
     * Props
     */
    roastProfiles: {
      description: 'Roast profiles array.',
      defaultValue: [
        {
          _id: 123,
          name: 'Medium',
          roastLevel: 2,
          beanData: {
            name: 'Cafe 1980',
            cover: {
              mime: 'image/jpg',
              type: 'image',
              subtype: 'jpg',
              url: 'https://cdn.shopify.com/s/files/1/0049/7644/3503/articles/farm-to-cup1_1200x.progressive.jpg',
            }
          },
        },
        {
          _id: 456,
          name: 'Expreso',
          roastLevel: 6,
          beanData: {
            name: 'Cafe 2020',
            cover: {
              mime: 'image/jpg',
              type: 'image',
              subtype: 'jpg',
              url: 'https://static.reuters.com/resources/r/?m=02&d=20190703&t=2&i=1404056642&r=LYNXNPEF6210U&w=800',
            }
          },
        }
      ],
      control: {
        type: 'array',
      },
    },
    type: {
      description: 'Background color type.',
      defaultValue: 'secondary',
      control: {
        type: 'select',
        options: [
          'alternative',
          'critical',
          'dark',
          'light',
          'primary',
          'secondary',
          'success',
          'tertiary',
        ],
      },
    },
    ctaType: {
      description: 'CTA button color type.',
      defaultValue: 'primary',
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
    showStartRoast: {
      description: 'Flag that indicates if the cards should display the "Start roast" cta.',
      defaultValue: false,
      control: {
        type: 'boolean',
      },
    },
    enableSelection: {
      description: 'Flag that indicates if roast profiles can be selected and binded to v-model.',
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    },
    showSelectionAsHidden: {
      description: 'Flag that indicates if the selected roast profiles should display as hidden.',
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    },
    attachmentHeight: {
      description: 'Bean cover image attachment height.',
      defaultValue: '120px',
      control: {
        type: 'text',
      },
    },
    attachmentSize: {
      description: 'Bean cover attachment resolution size.',
      defaultValue: '',
      control: {
        type: 'text',
      },
    },
    /**
     * Slots
     */
    default: {
      control: 'text',
      description: 'Start to roast button label',
      defaultValue: 'Start Roast',
    },
    /**
     * Events
     */
    roast: {
      action: 'roast',
      description: 'Triggered when the "Start roast" button is clicked.',
      table: {
        category: 'Events',
      }
    },
    input: {
      action: 'input',
      description: 'Triggered when an enableSelection is true and a roast profile is selected. Returns the selected roast profile IDs, auto-bind for v-model.',
      table: {
        category: 'Events',
      }
    },
    change: {
      action: 'change',
      description: 'Event triggered when the roast profiles selection has changed.',
      table: {
        category: 'Events',
      }
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { RoastProfileList },
  template: `
    <roast-profile-list v-bind="$props" @roast="roast" @input="input" @change="change">${ args.default }</roast-profile-list>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> RoastProfileList <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const RoasterThemeRoastProfileList = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { RoastProfileList },
  template: `
    <div class="roaster-theme bg-primary" style="margin: -3rem -2rem; padding: 3rem 2rem;">
      <roast-profile-list v-bind="$props" type="dark" showStartRoast>
        ${ args.default }
      </roast-profile-list>
    </div>
  `,
});

export const WebThemeRoastProfileList = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { RoastProfileList },
  template: `
    <div class="web-theme" style="margin: -3rem -2rem; padding: 3rem 2rem;">
      <roast-profile-list v-bind="$props">
        ${ args.default }
      </roast-profile-list>
    </div>
  `,
});
