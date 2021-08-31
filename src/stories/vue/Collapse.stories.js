import Collapse from '../../components/Collapse/Collapse.vue';

export default {
  title: 'Vue/Collapse',
  component: Collapse,
  argTypes: {
    /**
     * v-model prop
     */
    value: {
      description: '[v-model] Selected collapse key value. If the **v-model** matches the **collapse** prop then it will expand.',
      defaultValue: undefined,
      control: {
        type: 'text'
      },
    },
    /**
     * Props
     */
    collapse: {
      description: 'Unique collapse key value assign to the component.',
      defaultValue: 'collapse1',
      control: {
        type: 'text'
      },
    },
    title: {
      description: 'Title (prop or <slot>).',
      defaultValue: 'Collapse title',
      control: {
        type: 'text'
      },
    },
    icon: {
      description: 'Icon name to show in title (only works if the title is sent as prop, <slot> will not show icon).',
      defaultValue: '',
      control: {
        type: 'select',
        options: [
          'account_balance',
          'account_circle',
          'add_circle',
          'alarm_add',
          'all_inbox',
          'arrow_back',
          'arrow_drop_down',
          'arrow_forward_ios',
          'arrow_left',
          'arrow_right',
          'attachment',
          'blur_circular',
          'branding_watermark',
          'build',
          'call_to_action',
          'chevron_left',
          'clear',
          'cloud_circle',
          'collections_bookmark',
          'crop_free',
          'dashboard',
          'description',
          'done',
          'download',
          'error_outline',
          'exit_to_app',
          'favorite',
          'featured_video',
          'filter_none',
          'find_in_page',
          'forward',
          'help_outline',
          'home',
          'info',
          'keyboard',
          'keyboard_arrow_down',
          'keyboard_hide',
          'launch',
          'local_cafe',
          'loop',
          'meeting_room',
          'mobile_screen_share',
          'mode',
          'monetization_on',
          'more_vert',
          'new_releases',
          'offline_bolt',
          'open_with',
          'perm_identity',
          'photo',
          'picture_in_picture',
          'picture_in_picture_alt',
          'playlist_add_check',
          'receipt',
          'refresh',
          'repeat',
          'replay',
          'search',
          'send',
          'share',
          'sort',
          'star',
          'star_border',
          'star_half',
          'storage',
          'supervisor_account',
          'supervised_user_circle',
          'trending_up',
          'tune',
          'upload',
          'view_carousel',
          'warning',
          'watch_later',
          'waves',
          'wifi_tethering',
          'zoom_out_map',
        ],
      }
    },
    clickable: {
      description: 'Flag that indicates if v-model value can be changed when the collapse is clicked.',
      defaultValue: true,
      control: {
        type: 'boolean'
      },
    },
    highlighted: {
      description: 'Flag that indicates if the collapse needs to be highlighted or not',
      defaultValue: false,
      control: {
        type: 'boolean'
      },
    },
    highlightType: {
      description: 'Highlight color type.',
      defaultValue: 'critical',
      control: {
        type: 'select',
        options: ['tertiary', 'critical'],
      },
    },
    maxHeight: {
      description: 'Maximum height allowed for the body to expand.',
      defaultValue: 1500,
      control: {
        type: 'number',
      },
    },
    /**
     * Slots
     */
    default: {
      description: 'Collpase body. Default <slot>',
      defaultValue: 'Collapse body',
      control: {
        type: 'text',
      }
    },
    /**
     * Events
     * */
    input: {
      action: 'input',
      description: 'Triggered when the collapse is clicked and the collapse key value is assigned to the v-model. Returns the collapse key value, auto-bind for v-model.',
      table: {
        category: 'Events',
      }
    },
    click: {
      action: 'click',
      description: 'Event triggered when the collapse is clicked.',
      table: {
        category: 'Events',
      }
    },
    change: {
      action: 'change',
      description: 'Event triggered when the collapse is clicked and the collapse key is changed in the v-model.',
      table: {
        category: 'Events',
      }
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Collapse },
  template: `
    <collapse v-bind="$props" @input="input" @click="click" @change="change">${ args.default }</collapse>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Collapse <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});
