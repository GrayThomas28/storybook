<template>
  <button :class="classes" @click="scrollToTop()">
    <icon name="ri-arrow-up-line" class="icon-small" />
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
  .ri-arrow-up-line {
    color: inherit;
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
    props: {
      /**
       * CTA type.
       * @since 1.0.0
       * @var {string}
       */
      type: {
        type: String,
        default: 'primary',
        validator: function (value) {
          return [
            'alternative',
            'critical',
            'primary',
            'secondary',
            'success',
            'tertiary',
          ].indexOf(value) !== -1;
        },
      },
    },
    computed: {
      /**
       * Returns css classes.
       * @since 1.0.0
       * @return {array}
       */
      classes() {
        return [
          'btn-back-to-top',
          'btn-' + this.type,
        ];
      },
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
