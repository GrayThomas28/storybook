<template>
  <button
    class="btn-primary btn-white btn-back-to-top"
    @click="scrollToTop()"
  >
    <icon class="icon-small">arrow_upward</icon>
    <span class="btn-text">
      <slot>Back to top</slot>
    </span>
  </button>
</template>

<style scoped>
  .btn-back-to-top {
    position: fixed;
    bottom: 4rem;
    left: 2rem;
  }
  @media only screen and (max-width: 991px) {
    .btn-back-to-top {
      display: none;
    }
  }
  .btn-text {
    margin: 0 0 0 1rem;
  }
</style>

<script>
  import Icon from '../Icon/Icon.vue';
  /**
   * BtnBackToTop Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'btn-back-to-top',
    components: {
      Icon,
    },
    methods: {
      /**
       * Scroll to the top of the page.
       * @since 1.0.0
       */
      scrollToTop() {
        window.scrollTo(0, 0);
        this.$emit('scrollToTop');
      },
    },
  };
</script>
