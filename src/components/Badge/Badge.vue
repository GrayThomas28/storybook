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
        default: 'default',
        validator: function (value) {
          return [
            'blue',
            'critical',
            'dark-grey',
            'default',
            'grey',
            'input',
            'primary',
            'secondary',
            'tertiary',
            'true-black',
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
