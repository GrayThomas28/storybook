<template>
  <ul :class="`segment${type ? ` segment-${type}` : ''}`">
    <li
      v-for="(item, tab) in options"
      :key="item.id"
      :class="getTabCss(tab)"
      @click="selectTab(tab)"
    >
      {{item}}
    </li>
  </ul>
</template>

<script>
  /**
   * Segment Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.6
   */
  export default {
    name: 'segment',
    props: {
      /**
       * v-model value will hold the selected tab.
       * @since 1.0.0
       * @var {mixed}
       */
      value: {
        default: undefined,
      },
      /**
       * List of options available in for segment tabs.
       * @since 1.0.0
       * @var {object}|{array}
       */
      options: {
        type: [Object, Array],
        required: true,
        default() {
          return [];
        }
      },
      /**
       * style of segment.
       * @since 1.0.19
       * @var {string}
       */
      type: {
        type: String,
        default: undefined,
        validator: (value) => {
          return [
              'alternative',
              'toolbar',
          ].indexOf(value) !== -1;
        },
      },
    },
    data() {
      return {
        /**
         * Selected tab.
         * @since 1.0.0
         * @var {mixed}
         */
        selectedTab: this.value,
      }
    },
    watch: {
      /**
       * Watch value changes. Prevent mutating value.
       * @since 1.0.6
       */
      value() {
        this.selectedTab = this.value;
      },
    },
    methods: {
      /**
       * Returns the list of css classes to assign to a segment tab.
       * @since 1.0.0
       *
       * @param {mixed} tab
       *
       * @return {array}
       */
      getTabCss( tab )
      {
        return [
          'segment-tab',
          {
            'active': this.selectedTab === tab,
          },
        ];
      },
      /**
       * Selects a tab within the segment and emit events.
       * @since 1.0.0
       *
       * @param {mixed} tab
       */
      selectTab( tab ) {
        this.selectedTab = tab;
        this.$emit('input', this.selectedTab);
        this.$emit('change', this.selectedTab);
        this.$emit('option', this.options[this.selectedTab]);
        this.$emit('click');
      },
    },
  };
</script>
