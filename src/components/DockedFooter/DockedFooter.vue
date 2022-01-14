<template>
  <div :class="css" :style="style">
    <slot></slot>
  </div>
</template>

<style>
  .docker-footer-component {
    position: relative;
    margin: 0;
    padding: 0;
    width: 100%;
  }
  .docker-footer-component.fixed {
    position: fixed;
    bottom: 0;
    left: 0;
    z-index: 9;
  }
  .docker-footer-component .container {
    padding-bottom: 0 !important;
    min-height: inherit;
  }
</style>

<script>
  /**
   * Footer component with the ability to dock itself to the bottom of the screen.
   *
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.19
   */
  export default {
    name: 'docked-footer',
    props: {
      /**
       * Footer height in pixels.
       * @since 1.0.19
       * @var {string}
       */
      height: {
        type: [String,Number],
        default: 80,
      },
      /**
       * Flag that indicates if footer is fixed at the bottom.
       * @since 1.0.19
       * @var {string}
       */
      fixed: {
        type: Boolean,
        default: true,
      },
      /**
       * Flag that indicates if footer a has border divider.
       * @since 1.0.19
       * @var {string}
       */
      bordered: {
        type: Boolean,
        default: true,
      },
      /**
       * Background color.
       * @since 1.0.19
       * @var {string}
       */
      type: {
        type: String,
        default: 'secondary',
        validator: function (value) {
          return [
            'alternative',
            'critical',
            'default',
            'primary',
            'light',
            'secondary',
            'success',
            'tertiary',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * Background color.
       * @since 1.0.19
       * @var {string}
       */
      border: {
        type: String,
        default: 'soft',
        validator: function (value) {
          return [
            'alternative',
            'critical',
            'dark',
            'primary',
            'light',
            'secondary',
            'soft',
            'success',
            'tertiary',
          ].indexOf(value) !== -1;
        },
      },
    },
    computed: {
      /**
       * Returns CSS class HTML attribut definition.
       * @since 1.0.19
       * 
       * @return {object}
       */
      css() {
        return [
          'docker-footer docker-footer-component border-top',
          'bg-' + this.type,
          'border-' + (this.bordered ? this.border : '0'),
          {
            'fixed': this.fixed,
          }
        ];
      },
      /**
       * Returns style HTML attribut definition.
       * @since 1.0.19
       * 
       * @return {object}
       */
      style() {
        return {
          minHeight: this.height + 'px',
        };
      },
    },
  };
</script>