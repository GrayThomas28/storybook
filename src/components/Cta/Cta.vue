<template>
  <button :is="tag" :class="classes" :disabled="disabled" @click.stop="click">
    <slot></slot>
  </button>
</template>

<script>
  /**
   * CTA Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'cta',
    inheritAttrs: false,
    props: {
      /**
       * CTA appearance style.
       * @since 1.0.0
       * @var {string}
       */
      appearance: {
        type: String,
        validator: function (value) {
          return ['light', 'white', 'outline'].indexOf(value) !== -1;
        },
      },
      /**
       * CTA tag (button or a).
       * @since 1.0.0
       * @var {string}
       */
      tag: {
        type: String,
        default: 'button',
        validator: function (value) {
          return [
            'a',
            'button',
          ].indexOf(value) !== -1;
        },
      },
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
       * CTA variation style.
       * @since 1.0.0
       * @var {string}
       */
      variant: {
        type: String,
        validator: function (value) {
          return [
            'round',
            'no-radius',
            'circle',
            'square',
            'border-thick',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * Flag that indicates if CTA is disabled.
       * @since 1.0.0
       * @var {bool}
       */
      disabled: {
        type: Boolean,
        default: false,
      },
    },
    computed: {
      /**
       * Returns css classes.
       * @since 1.0.0
       * @return {array}
       */
      classes() {
        return {
          [`btn-${this.appearance}`]: true,
          [`btn-${this.type}`]: true,
          [`btn-${this.variant}`]: true,
        };
      },
    },
    methods: {
      /**
       * CTA click.
       * @since 1.0.0
       * 
       * @param {object} event
       */
      click(event) {
        this.$emit('click', event);
      },
    },
  };
</script>
