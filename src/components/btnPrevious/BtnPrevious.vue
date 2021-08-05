<template>
  <a
    class="btn-primary btn-white btn-previous"
    @click="goToPreviousPage()"
  >
    <icon class="icon-small">arrow_back</icon>
    <span class="btn-text">
      <slot>Previous</slot>
    </span>
  </a>
</template>

<style scoped>
  .btn-text {
    margin: 0 0 0 1rem;
  }
  @media only screen and (max-width: 767px) {
    .btn-text {
      display: none;
    }
  }
</style>

<script>
  import Icon from '../icon/Icon.vue';
  /**
   * BtnPrevious Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'btn-previous',
    components: {
      Icon,
    },
    methods: {
      /**
       * Links to previously visited page.
       * @since 1.0.0
       */
      goToPreviousPage() {
        window.history.back();
        this.$emit('goToPreviousPage');
      },
    },
  };
</script>
