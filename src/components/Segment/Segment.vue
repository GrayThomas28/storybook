<template>
  <ul class="segment">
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

<style>
/* alternative style */
.segment-alternative .segment {
  border: none;
  border-bottom: 4px solid #F5F5F5;
}
.segment-alternative .segment .segment-tab {
  border: none;
  flex: unset;
  padding: 15px 23px;
  font-size: 20px;
  font-weight: 400;
}
.segment-alternative .segment .segment-tab.active,
.segment-alternative .segment .segment-tab:hover {
  background-color: transparent;
  color: #000;
  position: relative;
}
.segment-alternative .segment .segment-tab::after {
  content: '';
  border-bottom: 4px solid #000;
  display: block;
  position: absolute;
  width: 100%;
  left: 0;
  bottom: -4px;
  opacity: 0;
  transition: opacity 0.5s;
}
.segment-alternative .segment .segment-tab:hover::after {
  opacity: 0.5;
}
.segment-alternative .segment .segment-tab.active::after{
  opacity: 1;
}
/* segment toolbar style */
.toolbar .segment, .segment-toolbar .segment {
  border-top: none;
  border-left: none;
  border-right: none;
  border-bottom: none;
  background-color: transparent;
}
.toolbar .segment li, .segment-toolbar .segment li {
  font-size: 1.6rem;
  font-weight: 400;
  border-bottom: 4px solid transparent;
}
.toolbar .segment li:hover, .segment-toolbar .segment li:hover {
  border-bottom: 4px solid #E0E0E0;
  background-color: transparent;
  color: #000;
}
.toolbar .segment li.active, .segment-toolbar .segment li.active {
  border-bottom: 4px solid #000;
  background-color: transparent;
  color: #000;
  font-weight: 600;
}
</style>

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
