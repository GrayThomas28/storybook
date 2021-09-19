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
    roastLevel: {
      defaultValue: 1,
      control: {
        type: 'select',
        options: [1, 2, 3, 4, 5, 6, 7],
      },
    },
    type: {
      description: 'Background color type.',
      defaultValue: 'black',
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
    ctaAppearance: {
      control: {
        type: 'select',
        options: ['default', 'light', 'white', 'outline'],
      },
    },
    ctaType: {
      description: 'CTA button color type.',
      defaultValue: 'plain',
      control: {
        type: 'select',
        options: [
          'black',
          'blue',
          'critical',
          'dark-grey',
          'grey',
          'plain',
          'primary',
          'secondary',
          'success',
          'tertiary',
          'true-black',
        ],
      },
    },
    ctaVariant: {
      control: {
        type: 'select',
        options: [
          'default',
          'round',
          'no-radius',
          'circle',
          'square',
          'border-thick',
        ],
      },
    },
    showStartRoast: {
      description: 'Flag that indicates if the card should display the "Start roast" cta.',
      defaultValue: true,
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
    <roast-profile-card v-bind="$props" @roast="roast">${ args.default }</roast-profile-card>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> RoastProfileCard <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});
