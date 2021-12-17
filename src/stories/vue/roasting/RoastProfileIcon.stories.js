import RoastProfileIcon from '../../../components/Roasting/RoastProfileIcon.vue';

export default {
  title: 'Vue/Roasting/RoastProfileIcon',
  component: RoastProfileIcon,
  argTypes: {
    /**
     * Props
     */
    level: {
      description: 'Indicates the level of roast',
      control: {
        type: 'number',
      },
    },
    title: {
      description: 'A title for the level of roast',
      control: {
        type: 'string',
      },
    },
  },
  args: {
    level: 3,
    title: 'Medium',
  }
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { RoastProfileIcon },
  template: `
    <roast-profile-icon v-bind="$props">
      ${ args.default }
    </roast-profile-icon>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> RoastProfileIcon <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const RoasterThemeRoastProfileIcon = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { RoastProfileIcon },
  template: `
    <div class="roaster-theme bg-primary" style="margin: -3rem -2rem; padding: 3rem 2rem;">
      <roast-profile-icon v-bind="$props">
        ${ args.default }
      </roast-profile-icon>
    </div>
  `,
});
