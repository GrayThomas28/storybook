import RoastProfileLevelIcon from '../../../components/Roasting/RoastProfileLevelIcon.vue';

export default {
  title: 'Vue/Roasting/RoastProfileLevelIcon',
  component: RoastProfileLevelIcon,
  argTypes: {
    /**
     * Props
     */
    roastProfile: {
      description: 'Roastprofile object. property roastLevel indicates the circles fill',
      control: {
        type: 'object',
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
    roastProfile: {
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
    title: 'Medium',
  }
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { RoastProfileLevelIcon },
  template: `
    <roast-profile-level-icon v-bind="$props">
      ${ args.default }
    </roast-profile-level-icon>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> RoastProfileLevelIcon <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const RoasterThemeRoastProfileLevelIcon = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { RoastProfileLevelIcon },
  template: `
    <div class="roaster-theme bg-primary" style="margin: -3rem -2rem; padding: 3rem 2rem;">
      <roast-profile-level-icon v-bind="$props">
        ${ args.default }
      </roast-profile-level-icon>
    </div>
  `,
});
