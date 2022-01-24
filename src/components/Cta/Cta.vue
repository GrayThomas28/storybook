<template>
  <button :id="id" :is="tag" :class="classes" :disabled="disabled" @click.stop="click">
    <slot></slot>
  </button>
</template>

<script>
  /**
   * CTA Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.19
   */
  export default {
    name: 'cta',
    inheritAttrs: false,
    props: {
      /**
       * DOM ID.
       * @since 1.0.19
       * @var {string}
       */
      id: {
        type: String,
        default: undefined,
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
       * Roaster CTA size.
       * @since 1.0.0
       * @var {string}
       */
      size: {
        type: String,
        default: 'default',
        validator: function (value) {
          return [
            'default',
            'large',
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
          'btn-cta': true,
          [`btn-${this.type}`]: true,
          'btn-large': this.size === 'large',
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
