import Segment from '../../components/Segment/Segment.vue';
import Toolbar from '../../components/Toolbar/Toolbar.vue';

export default {
  title: 'Vue/Segment',
  component: Segment,
  argTypes: {
    /**
     * Events
     * */
    click: {
      action: 'click',
      description: 'Triggered when a segment is clicked.',
      table: {
        category: 'Events',
      }
    },
    change: {
      action: 'change',
      description: 'Event triggered when the selected tab has changed.',
      table: {
        category: 'Events',
      }
    },
    input: {
      action: 'input',
      description: 'Triggered when a tab is selected. Returns selected tab index or object key, auto-bind for v-model.',
      table: {
        category: 'Events',
      }
    },
    option: {
      action: 'option',
      description: 'Triggered when a tab is selected. Returns the selected option.',
      table: {
        category: 'Events',
      }
    },
    /**
     * Props
     */
    options: {
      description: 'Tab options (array or object)',
      control: {
        type: 'array',
      },
    },
    value: {
      description: '[v-model] Selected segment tab {index or object key}.',
      control: {
        type: 'text'
      },
    },
  },
  args: {
    options: ['Segment 1', 'Segment 2', 'Segment 3'],
    value: undefined,
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Segment },
  template: `
    <segment
      v-model="value"
      :options="options"
      @change="change"
      @click="click"
      @input="input"
      @option="option"
    />
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Segment <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const WithToolbarComponent = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Toolbar, Segment },
  template: `
    <div class="web-theme">
      <p>
        segment will look like this within a toolbar.
      </p>
      <toolbar v-bind="$props">
        <segment :options="['Tab 1', 'Tab 2']"/>
      </toolbar>
    </div>
  `,
});

export const SemengtToolbarStyle = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Toolbar, Segment },
  template: `
    <div class="web-theme segment-toolbar">
      <p>
        Add .segment-toolbar class to the parent to use this style.
      </p>
      <segment :options="['Tab 1', 'Tab 2', 'Tab 3']"/>
    </div>
  `,
});

export const SemengtAlternativeStyle = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Toolbar, Segment },
  template: `
    <div class="web-theme segment-alternative">
      <p>
        Add .segment-alternative class to the parent to use this style.
      </p>
      <segment :options="['Tab 1', 'Tab 2', 'Tab 3']"/>
    </div>
  `,
});
