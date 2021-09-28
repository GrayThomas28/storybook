import TeammateList from '../../../components/Teammates/TeammateList.vue';

export default {
  title: 'Vue/Teammates/TeammateList',
  component: TeammateList,
  argTypes: {
    /**
     * Props
     */
    teammates: {
      description: 'Array of teammate data object.',
      defaultValue: [
        {
          id: 123,
          firstname: 'Joe',
          lastname: 'Doe',
          fullname: 'Joe Doe',
          email: 'joe@test.doe',
          pin: '1234',
          roles: [{display_name: 'Teammate'},{name: 'Operator'}],
        },
        {
          id: 456,
          firstname: 'Natalie',
          lastname: 'Tron',
          fullname: 'Natalie Tron',
          email: 'natalie@test.tron',
          pin: '1234',
          roles: [{display_name: 'Teammate'},{name: 'Operator'}],
        },
        {
          id: 901,
          firstname: 'Otto',
          lastname: 'Octavio',
          fullname: 'Otto Octavio',
          email: 'otto@test.octavio',
          pin: '1234',
          roles: [{display_name: 'Teammate'},{name: 'Operator'}],
        },
        {
          id: 789,
          firstname: 'Xavier',
          lastname: 'Rains',
          fullname: 'Xavier Rains',
          email: 'xavier@test.rains',
          pin: '1234',
          roles: [{display_name: 'Teammate'},{name: 'Operator'}],
        },
      ],
      control: {
        type: 'array',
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
          'alternative',
          'default',
          'light',
          'dark',
        ],
      },
    },
    initialsTypes: {
      description: 'List of color types to apply to initials.',
      defaultValue: [
        'alternative',
        'critical',
        'tertiary',
      ],
      control: {
        type: 'array',
      },
    },
    countType: {
      description: 'Teammates count background color type.',
      defaultValue: 'light',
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
     * Slots
     */
    default: {
      control: 'text',
      description: 'Teammates text',
      defaultValue: 'Teammates',
    },
    /**
     * Events
     * */
    click: {
      action: 'click',
      description: 'Triggered when a teammate is clicked, return teammate id as parameter.',
      table: {
        category: 'Events',
      }
    },
    select: {
      action: 'select',
      description: 'Triggered when a teammate is clicked, return teammate id as parameter.',
      table: {
        category: 'Events',
      }
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { TeammateList },
  template: `
    <teammate-list v-bind="$props" @click="click" @select="select">${ args.default }</teammate-list>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> TeammateList <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});
