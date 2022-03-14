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
      control: {
        type: 'array'
      },
    },
    /**
     * Props
     */
    roastProfiles: {
      description: 'Roast profiles array.',
      control: {
        type: 'array',
      },
    },
    type: {
      description: 'Background color type.',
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
      control: {
        type: 'boolean',
      },
    },
    enableSelection: {
      description: 'Flag that indicates if roast profiles can be selected and binded to v-model.',
      control: {
        type: 'boolean',
      },
    },
    showSelectionAsHidden: {
      description: 'Flag that indicates if the selected roast profiles should display as hidden.',
      control: {
        type: 'boolean',
      },
    },
    attachmentHeight: {
      description: 'Bean cover image attachment height.',
      control: {
        type: 'text',
      },
    },
    attachmentSize: {
      description: 'Bean cover attachment resolution size.',
      control: {
        type: 'text',
      },
    },
    roastProfileLevelTitles: {
      description: 'Roast profiles level titles array (for custom string titles).',
      control: {
        type: 'array',
      },
    },
    /**
     * Slots
     */
    default: {
      control: 'text',
      description: 'Start to roast button label',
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
  args: {
    value: [],
    roastProfiles: [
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
      },
      {
        _id: 657,
        name: 'Custom profile',
        roastLevel: 4,
        beanData: {
          name: 'Custom bean',
          cover: {
            mime: 'image/jpg',
            type: 'image',
            subtype: 'jpg',
            url: 'https://i.pinimg.com/736x/d9/d1/ab/d9d1abf76791a872cc889045189f82ee.jpg',
          },
          is_dummy: true,
        },
      }
    ],
    type: 'secondary',
    ctaType: 'primary',
    showStartRoast: false,
    enableSelection: true,
    showSelectionAsHidden: true,
    attachmentHeight: '120px',
    attachmentSize: '',
    default: 'Start Roast',
    roastProfileLevelTitles: [],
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

export const CustomProfileLevels = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { RoastProfileList },
  data() {
    return {
      levelTitles: [
        'Very soft',
        'Soft',
        'Normal blend',
        'Blend',
        'Strong',
        'Very strong',
        'Super strong',
        'Up to the moon',
      ],
    };
  },
  template: `
    <div class="web-theme" style="margin: -3rem -2rem; padding: 3rem 2rem;">
      <p>The example below uses property <span class="bg-primary color-secondary" style="padding: 1px 5px;">roast-profile-level-titles</span> to replace the title of the roast level for custom string, it is great for localization.</p>
      <roast-profile-list v-bind="$props" :roast-profile-level-titles="levelTitles">
        ${ args.default }
      </roast-profile-list>
    </div>
  `,
});
