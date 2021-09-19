<template>
  <a v-show="showButton" :class="classes" @click="goToPreviousPage()">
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
  import Icon from '../Icon/Icon.vue';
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
            'black',
            'blue',
            'critical',
            'dark-grey',
            'grey',
            'plain',
            'primary',
            'secondary',
            'success',
            'tertiary',
            'true-black',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * Flag that indicates if the document referrer will be used to go back instead
       * of the browser's history. This is useful if the previous page needs to load again.
       * @since 1.0.0
       * @var {bool}
       */
      referrer: {
        type: Boolean,
        default: false,
      },
    },
    data() {
      return {
        showButton: false,
      };
    },
    computed: {
      /**
       * Returns css classes.
       * @since 1.0.0
       * @return {array}
       */
      classes() {
        return [
          'btn-white btn-previous',
          'btn-' + this.type,
        ];
      },
    },
    methods: {
      /**
       * Links to previously visited page.
       * @since 1.0.0
       */
      goToPreviousPage() {
        if (this.referrer && 'referrer' in document) {
          window.location = document.referrer;
        } else {
          window.history.back();
        }
        this.$emit('back');
      },
    },
    beforeMount() {
      /**
       * Only show previous button if previous page is from the same domain
       * @since 1.0.0
       */
      if( window.history.length > 1
        && document.referrer.indexOf( window.location.host ) !== -1 ) {
        this.showButton = true;
      }
    },
  };
</script>
