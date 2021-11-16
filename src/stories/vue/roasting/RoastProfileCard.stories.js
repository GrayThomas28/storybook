import RoastProfileCard from '../../../components/Roasting/RoastProfileCard.vue';

export default {
  title: 'Vue/Roasting/RoastProfileCard',
  component: RoastProfileCard,
  argTypes: {
    /**
     * Props
     */
    roastProfile: {
      description: 'Roast profile data object.',
      defaultValue: {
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
      control: {
        type: 'object',
      },
    },
    useRoastProfileName: {
      description: 'Flag that indicates if profile name should be displayed as a title.',
      defaultValue: false,
      control: {
        type: 'boolean',
      },
    },
    roastLevelTitle: {
      description: 'Roast level title.',
      defaultValue: undefined,
      control: {
        type: 'text',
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
      description: 'Flag that indicates if the card should display the "Start roast" cta.',
      defaultValue: false,
      control: {
        type: 'boolean',
      },
    },
    isHidden: {
      description: 'Flag that indicates if the card should display as hidden.',
      defaultValue: false,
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
    fallbackUrl: {
      description: 'Fallback url if the attachment is invalid.',
      defaultValue: undefined,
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
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { RoastProfileCard },
  template: `
    <roast-profile-card v-bind="$props" @roast="roast">
      ${ args.default }
    </roast-profile-card>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> RoastProfileCard <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const RoasterThemeRoastProfileCard = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { RoastProfileCard },
  template: `
    <div class="roaster-theme bg-primary" style="margin: -3rem -2rem; padding: 3rem 2rem;">
      <roast-profile-card v-bind="$props" @roast="roast" type="dark" showStartRoast>
        ${ args.default }
      </roast-profile-card>
    </div>
  `,
});
