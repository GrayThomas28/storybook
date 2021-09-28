<template>
  <div v-show="showConfirm" :class="css">
    <p ref="question" class="confirm-question"><slot></slot></p>
    <div class="ctas">
      <cta type="critical" @click.prevent="cancel">{{cancelLabel}}</cta>
      <cta :type="confirmType" @click.prevent="confirm">{{confirmLabel}}</cta>
    </div>
  </div>
</template>

<style>
  html {
    scroll-behavior: smooth;
  }
  .bw-confirm {
    z-index: 9999;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: calc(100%);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    background-color: rgba(255,255,255, .98);
  }
  @media only screen and (max-width: 575px) {
    .bw-confirm {
      justify-content: flex-start;
      padding: 5rem 2rem;
    }
  }
  .vertical-top {
    align-items: flex-start;
  }
  .vertical-bottom {
    align-items: flex-end;
  }
  .horizontal-left {
    justify-content: flex-start;
  }
  .horizontal-right {
    justify-content: flex-start;
  }
  .confirm-question {
    margin: 0 0 2.5rem;
  }
  .ctas {
    display: flex;
    justify-content: space-between;
    width: 100%;
    max-width: 36rem;
  }
</style>

<script>
  import Cta from '../Cta/Cta.vue';
  /**
   * Confirm Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'confirm',
    inheritAttrs: false,
    components: {
      Cta,
    },
    props: {
      /**
       * v-model flag that indicates if confirmation should be visible or not.
       * @since 1.0.0
       * @var {bool}
       */
      value: {
        type: Boolean,
        default: undefined,
      },
      /**
       * Cancel CTA label.
       * @since 1.0.0
       * @var {string}
       */
      cancelLabel: {
        type: String,
        default: 'Cancel',
      },
      /**
       * Confirm CTA label.
       * @since 1.0.0
       * @var {string}
       */
      confirmLabel: {
        type: String,
        default: 'Ok',
      },
      /**
       * Confirm CTA type.
       * @since 1.0.0
       * @var {string}
       */
      confirmType: {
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
      /**
       * Flag that indicates if we should scroll to confirm dialog.
       * @since 1.0.0
       * @var {bool}
       */
      scrollTo: {
        default: false,
        type: Boolean,
      },
    },
    data() {
      return {
        /**
         * Flag that indicates if confirmation should be visible or not.
         * @since 1.0.0
         * @var {bool}
         */
        showConfirm: this.value,
      };
    },
    watch:
    {
      /**
       * Reposition scroll if needed.
       * @since 1.3.0
       */
      value() {
        this.showConfirm = this.value;
        if (!this.scrollTo)
          return;
        if (this.value && this.$el.clientHeight > window.innerHeight) {
          setTimeout( this.scrollToQuestion, 300 );
        }
      },
    },
    computed: {
      /**
       * CSS classes.
       * @since 1.0.0
       * @return {array}
       */
      css: function() {
        let classes = ['bw-confirm'];
        switch ( this.position ) {
          case 'top-center':
            classes.push( 'vertical-top' );
            break;
          case 'bottom-center':
            classes.push( 'vertical-bottom' );
            break;
        }
        return classes;
      },
    },
    methods: {
      /**
       * Handles cancel cta event. Emits event.
       * @since 1.0.0
       */
      cancel() {
        this.showConfirm = false
        this.$emit('input', this.showConfirm);
        this.$emit('cancel');
      },
      /**
       * Handles ok cta event. Emits event.
       * @since 1.0.0
       */
      confirm() {
        this.showConfirm = false
        this.$emit('input', this.showConfirm);
        this.$emit('confirm');
      },
      /**
       * Scrolls to quesiton.
       * @since 1.0.0
       */
      scrollToQuestion() {
        window.scrollTo( 0, this.$refs.question.getBoundingClientRect().top - 150 );
      },
    },
  };
</script>
