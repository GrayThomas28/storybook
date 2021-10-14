import NavMenu from '../../components/NavMenu/NavMenu.vue';

export default {
  title: 'Vue/NavMenu',
  component: NavMenu,
  argTypes: {
    /**
     * Props
     */
    options: {
      description: 'NavMenu Options object.',
      defaultValue: {
        optionKey1: {
          label: 'Profiles',
          icon: 'ri-line-chart-line',
          mobileIconOnly: true,
          options: {
            optionKey1: {
              label: 'Profile 1',
            },
            optionKey2: {
              label: 'Profile 2',
            },
            optionKey3: {
              label: 'Profile 3',
            },
          },
        },
        optionKey2: {
          label: 'Store',
          icon: 'ri-store-line',
          mobileIconOnly: true,
        },
        optionKey3: {
          label: 'Account',
          icon: 'ri-account-circle-line',
          mobileIconOnly: true,
          options: {
            optionKey1: {
              label: 'Your Info',
            },
            optionKey2: {
              label: 'Team',
            },
            optionKey3: {
              label: 'Orders',
            },
            optionKey4: {
              label: 'Payment Info',
            },
            optionKey5: {
              label: 'Records',
            },
          },
        },
      },
      control: {
        type: 'object',
      },
    },
    userOptions: {
      description: 'NavMenu UserOptions object.',
      defaultValue: {
        optionKey1: {
          label: 'Cart',
          icon: 'ri-shopping-cart-2-line',
          mobileIconOnly: false,
        },
        optionKey2: {
          label: 'Help',
          icon: 'ri-information-line',
          mobileIconOnly: false,
        },
        optionKey3: {
          label: 'Logout',
          icon: 'ri-logout-box-line',
          mobileIconOnly: false,
        },
      },
      control: {
        type: 'object',
      },
    },
    /**
     * Events
     * */
    click: {
      action: 'click',
      description: 'Triggered when the component is clicked, return selected option as parameter.',
      table: {
        category: 'Events',
      }
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { NavMenu },
  template: `
    <div style="height: 55rem;">
      <header class="flex bg-primary color-secondary" style="position: absolute; top: 1rem; left: 0; width: 100%; padding: 0 2rem 0 4.5rem; border-bottom: 1px solid #000;">
        <nav-menu v-bind="$props" @click="click" />
      </header>
    </div>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> NavMenu <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});
