import Checkbox from '../../components/Checkbox/Checkbox.vue';
import Icon from '../../components/Icon/Icon.vue';
import ListItem from '../../components/ListItem/ListItem.vue';

export default {
  title: 'Vue/ListItem',
  component: ListItem,
  argTypes: {
    /**
     * Slots
     * */
    default: {
      control: 'text',
      description: 'Item content.',
    },
  },
  args: {
    default: 'Item content (<b>HTML</b>)',
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { ListItem },
  template: `
    <div class="web-theme">
      <list-item v-bind="$props">${ args.default }</list-item>
    </div>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> ListItem <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const WrappedInAList = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { ListItem },
  template: `
    <div class="web-theme">
      <span class="color-critical">list-item</span> tag
      wrapped in a
      <span class="color-critical">div</span> tag
      container with class
      <span class="color-critical">.list</span>.
      <div class="list">
        <list-item>Item 1</list-item>
        <list-item>Item 2</list-item>
        <list-item>Item 3</list-item>
      </div>
    </div>
  `,
});

export const RoasterTheme = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { ListItem },
  template: `
    <div class="roaster-theme bg-primary" style="margin: -3rem -2rem; padding: 4rem">
      <div class="list">
        <list-item>Item 1</list-item>
        <list-item>Item 2</list-item>
        <list-item>Item 3</list-item>
      </div>
    </div>
  `,
});

export const ComplexItem = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Checkbox, Icon,ListItem },
  template: `
    <div class="web-theme">
      <list-item>
        <div class="flex align-items-center justify-content-between" style="width: 100%">
          <div class="text-wrapper flex align-center">
            <checkbox name="example" :val="1" style="margin: 0"/>&nbsp;<span>Text of item</span>
          </div>
          <icon name="ri-arrow-right-line"/>
        </div>
      </list-item>
    </div>
  `,
});
