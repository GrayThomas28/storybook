<template>
  <p :class="classes">
    <slot></slot>
  </p>
</template>

<script>
  /**
   * Badge Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'badge',
    props: {
      /**
       * Badge type.
       * @since 1.0.0
       * @var {string}
       */
      type: {
        type: String,
        default: 'success',
        validator: function (value) {
          return [
            'alternative',
            'critical',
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
          'badge-' + this.type,
        ];
      },
    }
  };
</script>
