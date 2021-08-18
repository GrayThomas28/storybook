<template>
  <span :class="classes">
    <slot></slot>
  </span>
</template>

<script>
  /**
   * Icon Component - We are mostly using outlined Material UI Icons which can we viewed here:
   * https://fonts.google.com/icons?selected=Material+Icons
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'icon',
    props: {
      /**
       * Icon color.
       * @since 1.0.0
       * @var string
       */
      color: {
        type: String,
        default: 'black',
        validator: function (value) {
          return [
            'black',
            'blue',
            'critical',
            'dark-grey',
            'grey',
            'primary',
            'secondary',
            'success',
            'tertiary',
            'true-black',
            'white',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * Icon size.
       * @since 1.0.0
       * @var string
       */
      size: {
        type: String,
        default: 'default',
        validator: function (value) {
          return [
            'small',
            'default',
            'medium',
            'large',
            'xl'
          ].indexOf(value) !== -1;
        },
      },
    },
    computed: {
      classes() {
        return [
          'material-icons-outlined',
          'color-' + this.color,
          'icon-' + this.size,
        ];
      },
    },
  };
</script>
