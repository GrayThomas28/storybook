<template>
  <div :class="classes">
    <p><slot></slot></p>
  </div>
</template>

<script>
  /**
   * Alert Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'alert',
    props: {
      /**
       * Alert type.
       * @since 1.0.0
       * @var {string}
       */
      type: {
        type: String,
        default: 'default',
        validator: function (value) {
          return [
            'black',
            'blue',
            'critical',
            'dark-grey',
            'default',
            'green',
            'input',
            'success',
            'tertiary',
            'true-black',
            'white',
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
          'alert',
          'alert-' + this.type,
        ];
      },
    }
  };
</script>
