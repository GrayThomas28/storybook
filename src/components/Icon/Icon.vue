<template>
  <i :class="classes" @click="$emit('click')"></i>
</template>

<script>
  /**
   * Icon Component
   * <br />
   * We are using Remix Icons which can we viewed here:
   * https://remixicon.com/
   * <br />
   * The icon names can also be looked up in roasted-styles:
   * https://bellwethercoffee.github.io/roasted-styles/#/icons
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.19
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
        default: 'primary',
        validator: function (value) {
          return [
            'alternative',
            'critical',
            'primary',
            'secondary',
            'success',
            'tertiary',
            '',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * Icon Name.
       * @since 1.0.0
       * @var string
       */
      name: {
        type: String,
        required: true,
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
          this.$options.name,
          this.name,
          'icon-' + this.color,
          'icon-' + this.size,
        ];
      },
    },
  };
</script>
