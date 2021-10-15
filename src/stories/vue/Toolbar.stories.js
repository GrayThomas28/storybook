import Toolbar from '../../components/Toolbar/Toolbar.vue';
import Segment from '../../components/Segment/Segment.vue';
import Icon from '../../components/Icon/Icon.vue';

export default {
  title: 'Vue/Toolbar',
  component: Toolbar,
  argTypes: {
    /**
     * Props
     */
    bordered: {
      description: 'Flag that indicates if toolbar should display with bottom border.',
      defaultValue: true,
      control: {
        type: 'boolean'
      },
    },
    containerType: {
      description: 'Container type.',
      defaultValue: 'container',
      control: {
        type: 'select',
        options: [
          'container',
          'container-fluid',
        ],
      },
    },
    type: {
      description: 'Color type.',
      defaultValue: 'light',
      control: {
        type: 'select',
        options: [
          'light',
          'default',
          'primary',
          'secondary',
          'success',
          'critical',
          'tertiary',
          'alternative',
          'dark',
        ],
      },
    },
    mobileHideRight: {
      description: 'Flag that indicates if right slot should remain hidden under mobile resolution.',
      defaultValue: false,
      control: {
        type: 'boolean'
      },
    },
    /**
     * Slots
     */
    default: {
      description: 'Left options. Default <slot>',
      defaultValue: 'Left options',
      control: {
        type: 'text',
      }
    },
    right: {
      description: 'Right options. Right <slot>',
      defaultValue: 'Right options',
      control: {
        type: 'text',
      }
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Toolbar },
  template: `
    <toolbar v-bind="$props">
      ${ args.default }
      <template #right>${ args.right }</template>
    </toolbar>`,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Toolbar <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const WithSegmentComponent = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Toolbar, Segment },
  template: `
    <div class="web-theme">
      <toolbar v-bind="$props">
        <segment :options="['Tab 1', 'Tab 2']"/>
      </toolbar>
    </div>
  `,
});

export const WithLinks = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Toolbar, Icon },
  template: `
    <div class="web-theme">
      <span class="color-critical">&lt;ul&gt;</span> with class <span class="color-critical">.toolbar-actions</span>.
      <toolbar v-bind="$props">
        <ul class="toolbar-actions">
          <li><a href="#link1" class="link-primary no-underline flex align-items-center" @click.prevent><icon name="ri-image-line"/>&nbsp;&nbsp;Action 1</a></li>
          <li><a href="#link1" class="link-primary no-underline flex align-items-center" @click.prevent><icon name="ri-image-line"/>&nbsp;&nbsp;Action 2</a></li>
        </ul>
      </toolbar>
    </div>
  `,
});

export const WithSegmentAndLinks = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Toolbar, Icon, Segment },
  template: `
    <div class="web-theme">
      <span class="color-critical">&lt;ul&gt;</span> with class <span class="color-critical">.toolbar-actions</span>.
      <toolbar v-bind="$props">
        <segment :options="['Tab 1', 'Tab 2']"/>
        <template #right>
          <ul class="toolbar-actions">
            <li><a href="#link1" class="link-primary no-underline flex align-items-center" @click.prevent><icon name="ri-image-line"/>&nbsp;&nbsp;Action 1</a></li>
            <li><a href="#link1" class="link-primary no-underline flex align-items-center" @click.prevent><icon name="ri-image-line"/>&nbsp;&nbsp;Action 2</a></li>
          </ul>
        </template>
      </toolbar>
    </div>
  `,
});