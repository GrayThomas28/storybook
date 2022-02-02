import Dropdown from '../../components/Dropdown/Dropdown.vue';
import DropdownOption from '../../components/Dropdown/DropdownOption.vue';
import Icon from '../../components/Icon/Icon.vue';
import RoastProfileLevelIcon from '../../components/Roasting/RoastProfileLevelIcon.vue';

export default {
  title: 'Vue/Dropdown',
  component: Dropdown,
  argTypes: {
    /**
     * v-model prop
     */
    value: {
      description: '[v-model] Selected option value.',
      control: {
        type: 'text'
      },
    },
    placeholder: {
      control: {
        type: 'text'
      },
    },
    listHeight: {
      control: {
        type: 'number'
      },
    },
    /**
     * Events
     */
    input: {
      action: 'input',
      description: 'Vue event sent to sync v-model.',
      table: {
        category: 'Events',
      },
    },
    item: {
      action: 'item',
      description: 'Event triggered when an item is selected (an item object is passed as parameter).',
      table: {
        category: 'Events',
      },
    },
    change: {
      action: 'change',
      description: 'Event triggered when the option has changed.',
      table: {
        category: 'Events',
      },
    },
    click: {
      action: 'click',
      description: 'Event triggered when component is clicked.',
      table: {
        category: 'Events',
      },
    },
    focus: {
      action: 'focus',
      description: 'Event triggered when component is focused.',
      table: {
        category: 'Events',
      },
    },
    blur: {
      action: 'blur',
      description: 'Event triggered when component is blured.',
      table: {
        category: 'Events',
      },
    },
    /**
     * Slots
     */
    default: {
      control: 'text',
      description: '[slot] reserved for &lt;dropdown-option&gt; components.',
    },

  },
  args: {
    value: '',
    listHeight: 135,
    placeholder: 'Select an option...',
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Dropdown, DropdownOption, Icon },
  data() {
    return {
      selectedValue: args.value,
    };
  },
  template: `
    <div style="height: 200px">
      <dropdown v-model="selectedValue" value="${ args.value }" placeholder="${ args.placeholder }" listHeight="${ args.listHeight }" @input="input" @change="change" @click="click" @item="item" @focus="focus" @blur="blur">
        <dropdown-option text="Award icon" value="ri-award-line">
          <div class="flex align-center"><icon name="ri-award-line"/>&nbsp;&nbsp;Award icon</div>
        </dropdown-option>
        <dropdown-option text="Ball pen icon" value="ri-ball-pen-line">
          <div class="flex align-center"><icon name="ri-ball-pen-line"/>&nbsp;&nbsp;Ball pen icon</div>
        </dropdown-option>
        <dropdown-option text="Customer service icon" value="ri-customer-service-2-line">
          <div class="flex align-center"><icon name="ri-customer-service-2-line"/>&nbsp;&nbsp;Customer service icon</div>
        </dropdown-option>
        <dropdown-option text="Global icon" value="ri-global-line">
          <div class="flex align-center"><icon name="ri-global-line"/>&nbsp;&nbsp;Global icon</div>
        </dropdown-option>
        <dropdown-option text="Medal icon" value="ri-medal-line">
          <div class="flex align-center"><icon name="ri-medal-line"/>&nbsp;&nbsp;Medal icon</div>
        </dropdown-option>
        <dropdown-option text="Service icon" value="ri-service-line">
          <div class="flex align-center"><icon name="ri-service-line"/>&nbsp;&nbsp;Service icon</div>
        </dropdown-option>
      </dropdown>
    </div>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Dropdown, DropdownOption <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const RoasterTheme = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Dropdown, DropdownOption, Icon },
  template: `
    <div class="roaster-theme bg-primary" style="margin: -3rem -2rem; padding: 4rem; height: 270px">
      <dropdown placeholder="${ args.placeholder }">
        <dropdown-option text="Award icon" value="ri-award-line">
          <div class="flex align-center"><icon name="ri-award-line"/>&nbsp;&nbsp;Award icon</div>
        </dropdown-option>
        <dropdown-option text="Ball pen icon" value="ri-ball-pen-line">
          <div class="flex align-center"><icon name="ri-ball-pen-line"/>&nbsp;&nbsp;Ball pen icon</div>
        </dropdown-option>
        <dropdown-option text="Customer service icon" value="ri-customer-service-2-line">
          <div class="flex align-center"><icon name="ri-customer-service-2-line"/>&nbsp;&nbsp;Customer service icon</div>
        </dropdown-option>
        <dropdown-option text="Global icon" value="ri-global-line">
          <div class="flex align-center"><icon name="ri-global-line"/>&nbsp;&nbsp;Global icon</div>
        </dropdown-option>
        <dropdown-option text="Medal icon" value="ri-medal-line">
          <div class="flex align-center"><icon name="ri-medal-line"/>&nbsp;&nbsp;Medal icon</div>
        </dropdown-option>
        <dropdown-option text="Service icon" value="ri-service-line">
          <div class="flex align-center"><icon name="ri-service-line"/>&nbsp;&nbsp;Service icon</div>
        </dropdown-option>
      </dropdown>
    </div>
  `,
});

export const WithLabelAndCustomizations = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Dropdown, DropdownOption, RoastProfileLevelIcon, Icon },
  data() {
    return {
      roastLevel: undefined,
      selectedItem: undefined,
      roastProfile1: {roastLevel: 0, name: 'Light'},
      roastProfile2: {roastLevel: 1, name: 'Medium Light'},
      roastProfile3: {roastLevel: 2, name: 'Medium'},
      roastProfile4: {roastLevel: 3, name: 'Medium Dark'},
      roastProfile5: {roastLevel: 4, name: 'Dark'},
    };
  },
  computed: {
    roastProfile() {
      if (this.selectedItem === undefined || this.selectedItem.value === undefined)
        return undefined;
      switch (this.selectedItem.value) {
        case 1:
          return this.roastProfile2;
        case 2:
          return this.roastProfile3;
        case 3:
          return this.roastProfile4;
        case 4:
          return this.roastProfile5;
        default:
          return this.roastProfile1;
      }
    },
  },
  methods: {
    onItem(item) {
      this.selectedItem = item;
    },
  },
  template: `
    <div class="web-theme" style="margin: -3rem -2rem; padding: 4rem; min-height: 270px">
      <div class="flex align-end" style="width: 100%">
        <div style="width: 64px">
          <div class="bg-light rounded-circle flex align-center justify-center" style="width:48px;height:48px;margin: 0 0 2.4rem;">
            <icon color="critical" name="ri-cup-fill"/>
          </div>
        </div>
        <div class="input-group" style="width: 100%">
          <label for="dropdown321">Label</label>
          <dropdown v-model="roastLevel" id="dropdown321" placeholder="Select a roast level..." @item="onItem">
            <template v-if="roastProfile" #item><div class="flex align-center"><roast-profile-level-icon :roastProfile="roastProfile"/>&nbsp;&nbsp;{{roastProfile.name}}</div></template>
            <dropdown-option :text="roastProfile1.name" :value="roastProfile1.roastLevel">
              <div class="flex align-center"><roast-profile-level-icon :roastProfile="roastProfile1"/>&nbsp;&nbsp;{{roastProfile1.name}}</div>
            </dropdown-option>
            <dropdown-option :text="roastProfile2.name" :value="roastProfile2.roastLevel">
              <div class="flex align-center"><roast-profile-level-icon :roastProfile="roastProfile2"/>&nbsp;&nbsp;{{roastProfile2.name}}</div>
            </dropdown-option>
            <dropdown-option :text="roastProfile3.name" :value="roastProfile3.roastLevel">
              <div class="flex align-center"><roast-profile-level-icon :roastProfile="roastProfile3"/>&nbsp;&nbsp;{{roastProfile3.name}}</div>
            </dropdown-option>
            <dropdown-option :text="roastProfile4.name" :value="roastProfile4.roastLevel">
              <div class="flex align-center"><roast-profile-level-icon :roastProfile="roastProfile4"/>&nbsp;&nbsp;{{roastProfile4.name}}</div>
            </dropdown-option>
            <dropdown-option :text="roastProfile5.name" :value="roastProfile5.roastLevel">
              <div class="flex align-center"><roast-profile-level-icon :roastProfile="roastProfile5"/>&nbsp;&nbsp;{{roastProfile5.name}}</div>
            </dropdown-option>
          </dropdown>
        </div>
      </div>
      <hr/>
      <p>
        The example above uses the &lt;slot&gt; <span class="bg-light">#item</span> to change the display of the selected item.
        This can be done by using <span class="bg-light">v-model</span> or the event <span class="bg-light">item</span> to retrieve the selected item,
        and be able to display something custom instead.
        Check the <span class="bg-light">Dropdown.stories.js</span> file the repository to see how this example was implemented.
      </p>
    </div>
  `,
});
