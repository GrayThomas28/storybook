<template>
  <div :class="css">
    <slot></slot>
  </div>
</template>

<style>
  .spacer {
    min-height: 2rem;
    margin: 2rem 0;
  }
  .spacer.no-margin {
    margin: 0;
  }
</style>

<script>
  /**
   * Spacer Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'spacer',
    props: {
      /**
       * Flag that indicates if we should include a margin or not.
       * @since 1.0.0
       * @var {bool}
       */
      noMargin: {
        type: Boolean,
        default: false,
      },
      /**
       * Selected option color type.
       * @since 1.0.0
       * @var {string}
       */
      type: {
        type: String,
        default: 'none',
        validator: function (value) {
          return [
            'black',
            'blue',
            'critical',
            'dark-grey',
            'default',
            'grey',
            'none',
            'primary',
            'secondary',
            'success',
            'tertiary',
            'true-black',
          ].indexOf(value) !== -1;
        },
      },
    },
    computed: {
      /**
       * Returns list of CSS classes to apply to main element.
       * @since 1.0.0
       * @return {array}
       */
      css() {
        return [
          'spacer',
          'bg-' + this.type,
          {
            'no-margin': this.noMargin,
          },
        ];
      },
    },
  };
</script>
