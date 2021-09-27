import TeammateCard from '../../../components/Teammates/TeammateCard.vue';

export default {
  title: 'Vue/Teammates/TeammateCard',
  component: TeammateCard,
  argTypes: {
    /**
     * Props
     */
    teammate: {
      description: 'Teammate data object.',
      defaultValue: {
        id: 123,
        firstname: 'Joe',
        lastname: 'Doe',
        fullname: 'Joe Doe',
        email: 'joe@test.doe',
        pin: '1234',
        roles: [{display_name: 'Teammate'},{name: 'owner'}],
      },
      control: {
        type: 'object',
      },
    },
    type: {
      description: 'Background color type.',
      defaultValue: 'default',
      control: {
        type: 'select',
        options: [
          'primary',
          'secondary',
          'success',
          'critical',
          'tertiary',
          'alternative',
          'default',
          'light',
          'dark',
        ],
      },
    },
    textType: {
      description: 'Text color type.',
      defaultValue: 'default',
      control: {
        type: 'select',
        options: [
          'primary',
          'secondary',
          'success',
          'critical',
          'tertiary',
          'light',
          'dark',
          'default',
        ],
      },
    },
    initialsType: {
      description: 'Name initials background color type.',
      defaultValue: 'tertiary',
      control: {
        type: 'select',
        options: [
          'primary',
          'secondary',
          'success',
          'critical',
          'tertiary',
          'alternative',
          'default',
          'light',
          'dark',
        ],
      },
    },
    initialsTextType: {
      description: 'Name initials text color type.',
      defaultValue: 'secondary',
      control: {
        type: 'select',
        options: [
          'primary',
          'secondary',
          'success',
          'critical',
          'tertiary',
          'light',
          'dark',
          'default',
        ],
      },
    },
    showId: {
      description: 'Flag that indicates if id should be visible.',
      defaultValue: false,
      control: {
        type: 'boolean',
      },
    },
    showEmail: {
      description: 'Flag that indicates if email should be visible.',
      defaultValue: false,
      control: {
        type: 'boolean',
      },
    },
    showRoles: {
      description: 'Flag that indicates if roles should be visible.',
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    },
    /**
     * Events
     * */
    click: {
      action: 'click',
      description: 'Triggered when the component is clicked, return teammate id as parameter.',
      table: {
        category: 'Events',
      }
    },
    select: {
      action: 'select',
      description: 'Triggered when the component is clicked, return teammate id as parameter.',
      table: {
        category: 'Events',
      }
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { TeammateCard },
  template: `
    <teammate-card v-bind="$props" @click="click" @select="select"/>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> TeammateCard <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});
