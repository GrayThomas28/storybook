import Icon from '../../components/Icon/Icon.vue';

export default {
  title: 'Vue/Icon',
  component: Icon,
  argTypes: {
    /**
     * Props
     * */
    color: {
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
    size: {
      control: {
        type: 'select',
        options: ['small', 'default', 'medium', 'large', 'xl'],
      }
    },
    /**
     * Slots
     * */
    default: {
      description: 'Icon Name',
      defaultValue: 'local_cafe',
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
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Icon },
  template: `
    <div class="flex justify-center">
      <icon v-bind="$props">${ args.default }</icon>
    </div>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Icon <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const Overview = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Icon },
  template: `
    <ul class="preview-list">
      <li>
        <p><small>account_balance</small></p>
        <icon>account_balance</icon>
      </li>
      <li>
        <p><small>account_circle</small></p>
        <icon>account_circle</icon>
      </li>
      <li>
        <p><small>add_circle</small></p>
        <icon>add_circle</icon>
      </li>
      <li>
        <p><small>alarm_add</small></p>
        <icon>alarm_add</icon>
      </li>
      <li>
        <p><small>all_inbox</small></p>
        <icon>all_inbox</icon>
      </li>
      <li>
        <p><small>arrow_back</small></p>
        <icon>arrow_back</icon>
      </li>
      <li>
        <p><small>arrow_drop_down</small></p>
        <icon>arrow_drop_down</icon>
      </li>
      <li>
        <p><small>arrow_forward_ios</small></p>
        <icon>arrow_forward_ios</icon>
      </li>
      <li>
        <p><small>arrow_left</small></p>
        <icon>arrow_left</icon>
      </li>
      <li>
        <p><small>arrow_right</small></p>
        <icon>arrow_right</icon>
      </li>
      <li>
        <p><small>attachment</small></p>
        <icon>attachment</icon>
      </li>
      <li>
        <p><small>blur_circular</small></p>
        <icon>blur_circular</icon>
      </li>
      <li>
        <p><small>branding_watermark</small></p>
        <icon>branding_watermark</icon>
      </li>
      <li>
        <p><small>build</small></p>
        <icon>build</icon>
      </li>
      <li>
        <p><small>call_to_action</small></p>
        <icon>call_to_action</icon>
      </li>
      <li>
        <p><small>chevron_left</small></p>
        <icon>chevron_left</icon>
      </li>
      <li>
        <p><small>clear</small></p>
        <icon>clear</icon>
      </li>
      <li>
        <p><small>cloud_circle</small></p>
        <icon>cloud_circle</icon>
      </li>
      <li>
        <p><small>collections_bookmark</small></p>
        <icon>collections_bookmark</icon>
      </li>
      <li>
        <p><small>crop_free</small></p>
        <icon>crop_free</icon>
      </li>
      <li>
        <p><small>dashboard</small></p>
        <icon>dashboard</icon>
      </li>
      <li>
        <p><small>description</small></p>
        <icon>description</icon>
      </li>
      <li>
        <p><small>done</small></p>
        <icon>done</icon>
      </li>
      <li>
        <p><small>download</small></p>
        <icon>download</icon>
      </li>
      <li>
        <p><small>error_outline</small></p>
        <icon>error_outline</icon>
      </li>
      <li>
        <p><small>exit_to_app</small></p>
        <icon>exit_to_app</icon>
      </li>
      <li>
        <p><small>favorite</small></p>
        <icon>favorite</icon>
      </li>
      <li>
        <p><small>featured_video</small></p>
        <icon>featured_video</icon>
      </li>
      <li>
        <p><small>filter_none</small></p>
        <icon>filter_none</icon>
      </li>
      <li>
        <p><small>find_in_page</small></p>
        <icon>find_in_page</icon>
      </li>
      <li>
        <p><small>forward</small></p>
        <icon>forward</icon>
      </li>
      <li>
        <p><small>help_outline</small></p>
        <icon>help_outline</icon>
      </li>
      <li>
        <p><small>home</small></p>
        <icon>home</icon>
      </li>
      <li>
        <p><small>info</small></p>
        <icon>info</icon>
      </li>
      <li>
        <p><small>keyboard</small></p>
        <icon>keyboard</icon>
      </li>
      <li>
        <p><small>keyboard_arrow_down</small></p>
        <icon>keyboard_arrow_down</icon>
      </li>
      <li>
        <p><small>keyboard_hide</small></p>
        <icon>keyboard_hide</icon>
      </li>
      <li>
        <p><small>launch</small></p>
        <icon>launch</icon>
      </li>
      <li>
        <p><small>local_cafe</small></p>
        <icon>local_cafe</icon>
      </li>
      <li>
        <p><small>loop</small></p>
        <icon>loop</icon>
      </li>
      <li>
        <p><small>meeting_room</small></p>
        <icon>meeting_room</icon>
      </li>
      <li>
        <p><small>mobile_screen_share</small></p>
        <icon>mobile_screen_share</icon>
      </li>
      <li>
        <p><small>mode</small></p>
        <icon>mode</icon>
      </li>
      <li>
        <p><small>monetization_on</small></p>
        <icon>monetization_on</icon>
      </li>
      <li>
        <p><small>more_vert</small></p>
        <icon>more_vert</icon>
      </li>
      <li>
        <p><small>new_releases</small></p>
        <icon>new_releases</icon>
      </li>
      <li>
        <p><small>offline_bolt</small></p>
        <icon>offline_bolt</icon>
      </li>
      <li>
        <p><small>open_with</small></p>
        <icon>open_with</icon>
      </li>
      <li>
        <p><small>perm_identity</small></p>
        <icon>perm_identity</icon>
      </li>
      <li>
        <p><small>photo</small></p>
        <icon>photo</icon>
      </li>
      <li>
        <p><small>picture_in_picture</small></p>
        <icon>picture_in_picture</icon>
      </li>
      <li>
        <p><small>picture_in_picture_alt</small></p>
        <icon>picture_in_picture_alt</icon>
      </li>
      <li>
        <p><small>playlist_add_check</small></p>
        <icon>playlist_add_check</icon>
      </li>
      <li>
        <p><small>receipt</small></p>
        <icon>receipt</icon>
      </li>
      <li>
        <p><small>refresh</small></p>
        <icon>refresh</icon>
      </li>
      <li>
        <p><small>repeat</small></p>
        <icon>repeat</icon>
      </li>
      <li>
        <p><small>replay</small></p>
        <icon>replay</icon>
      </li>
      <li>
        <p><small>search</small></p>
        <icon>search</icon>
      </li>
      <li>
        <p><small>send</small></p>
        <icon>send</icon>
      </li>
      <li>
        <p><small>share</small></p>
        <icon>share</icon>
      </li>
      <li>
        <p><small>sort</small></p>
        <icon>sort</icon>
      </li>
      <li>
        <p><small>star</small></p>
        <icon>star</icon>
      </li>
      <li>
        <p><small>star_border</small></p>
        <icon>star_border</icon>
      </li>
      <li>
        <p><small>star_half</small></p>
        <icon>star_half</icon>
      </li>
      <li>
        <p><small>storage</small></p>
        <icon>storage</icon>
      </li>
      <li>
        <p><small>supervisor_account</small></p>
        <icon>supervisor_account</icon>
      </li>
      <li>
        <p><small>supervised_user_circle</small></p>
        <icon>supervised_user_circle</icon>
      </li>
      <li>
        <p><small>trending_up</small></p>
        <icon>trending_up</icon>
      </li>
      <li>
        <p><small>tune</small></p>
        <icon>tune</icon>
      </li>
      <li>
        <p><small>upload</small></p>
        <icon>upload</icon>
      </li>
      <li>
        <p><small>view_carousel</small></p>
        <icon>view_carousel</icon>
      </li>
      <li>
        <p><small>warning</small></p>
        <icon>warning</icon>
      </li>
      <li>
        <p><small>watch_later</small></p>
        <icon>watch_later</icon>
      </li>
      <li>
        <p><small>waves</small></p>
        <icon>waves</icon>
      </li>
      <li>
        <p><small>wifi_tethering</small></p>
        <icon>wifi_tethering</icon>
      </li>
      <li>
        <p><small>zoom_out_map</small></p>
        <icon>zoom_out_map</icon>
      </li>
    </ul>
  `,
});

export const Color = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Icon },
  template: `
    <ul class="preview-list">
      <li>
        <p><small>color="black" (default)</small></p>
        <icon>local_cafe</icon>
      </li>
      <li>
        <p><small>color="blue"</small></p>
        <icon color="blue">local_cafe</icon>
      </li>
      <li>
        <p><small>color="critical"</small></p>
        <icon color="critical">local_cafe</icon>
      </li>
      <li>
        <p><small>color="dark-grey"</small></p>
        <icon color="dark-grey">local_cafe</icon>
      </li>
      <li>
        <p><small>color="grey"</small></p>
        <icon color="grey">local_cafe</icon>
      </li>
      <li>
        <p><small>color="primary"</small></p>
        <icon color="primary">local_cafe</icon>
      </li>
      <li>
        <p><small>color="secondary"</small></p>
        <icon color="secondary">local_cafe</icon>
      </li>
      <li>
        <p><small>color="success"</small></p>
        <icon color="success">local_cafe</icon>
      </li>
      <li>
        <p><small>color="tertiary"</small></p>
        <icon color="tertiary">local_cafe</icon>
      </li>
      <li>
        <p><small>color="true-black"</small></p>
        <icon color="true-black">local_cafe</icon>
      </li>
      <li class="bg-true-black">
        <p class="color-white"><small>color="white"</small></p>
        <icon color="white">local_cafe</icon>
      </li>
    </ul>
  `,
});

export const Size = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Icon },
  template: `
    <ul class="preview-list">
      <li>
        <p><small>size="small"</small></p>
        <icon size="small">local_cafe</icon>
      </li>
      <li>
        <p><small>default</small></p>
        <icon>local_cafe</icon>
      </li>
      <li>
        <p><small>size="medium"</small></p>
        <icon size="medium">local_cafe</icon>
      </li>
      <li>
        <p><small>size="large"</small></p>
        <icon size="large">local_cafe</icon>
      </li>
      <li>
        <p><small>size="xl"</small></p>
        <icon size="xl">local_cafe</icon>
      </li>
    </ul>
  `,
});
