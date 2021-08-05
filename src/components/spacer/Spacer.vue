<template>
  <div class="spacer">
    <slot></slot>
  </div>
</template>

<style>
  .spacer {
    min-height: 2rem;
    margin: 2rem 0;
  }
  .spacer.no-margin {
    margin: 0;
  }
</style>

<script>
  /**
   * Spacer Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'spacer',
  };
</script>
