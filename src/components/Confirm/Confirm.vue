<template>
  <div :class="css">
    <p class="confirm-question"><slot></slot></p>
    <div class="ctas">
      <cta type="critical" @click="cancel">{{cancelLabel}}</cta>
      <cta :type="confirmType" @click="confirm">{{confirmLabel}}</cta>
    </div>
  </div>
</template>

<style scoped>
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
    components: {
      Cta,
    },
    props: {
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
       * v-model flag that indicates if confirmation should be visible or not.
       * @since 1.0.0
       * @var {bool}
       */
      value: {
        type: Boolean,
        default: undefined,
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
        this.$emit( 'input', false );
        this.$emit( 'cancel' );
      },
      /**
       * Handles ok cta event. Emits event.
       * @since 1.0.0
       */
      confirm() {
        this.$emit( 'input', false );
        this.$emit( 'confirm' );
      },
    },
  };
</script>
