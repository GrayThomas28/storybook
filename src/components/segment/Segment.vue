<template>
  <ul class="segment">
    <slot></slot>
  </ul>
</template>

<script>
  /**
   * Segment Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'segment',
    data() {
      return {
        selectedTab: 0,
      }
    },
    methods: {
      /**
       * Returns selected tab.
       * @since 1.0.0
       * @return {string}
       */
      getSelectedTab( index ) {
        return this.selectedTab == index ? 'active' : '';
      },
    },
  };
</script>
