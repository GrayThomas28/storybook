<template>
  <div v-show="isVisible" :class="css">
    <slot></slot>
  </div>
</template>

<style>
  .popover-component {
    padding: 40px;
    z-index: 2;
  }
</style>

<script>
  import {createPopper} from '@popperjs/core';
  /**
   * Popover. Uses <a href="https://popper.js.org/">popper.js</a> to function correctly.
   * 
   * @link https://popper.js.org/
   *
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @package ecommerce
   * @version 1.0.19
   */
  export default {
    name: 'popover',
    props: {
      /**
       * Indicates the DOM target ID that will trigger the popover.
       * @since 1.0.19
       * @var {string}
       */
      target: {
        type: String,
        required: true,
      },
      /**
       * Where should the popover display.
       * @since 1.0.19
       * @var {string}
       */
      placement: {
        type: String,
        default: 'bottom-start',
        validator: function (value) {
          return [
            'auto',
            'auto-start',
            'auto-end',
            'top',
            'top-start',
            'top-end',
            'bottom',
            'bottom-start',
            'bottom-end',
            'right',
            'right-start',
            'right-end',
            'left',
            'left-start',
            'left-end',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * Defines what action triggers the popover display.
       * @since 1.0.19
       * @var {string}
       */
      trigger: {
        type: String,
        default: 'click',
        validator: function (value) {
          return [
            'click',
            'hover',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * Background color type.
       * @since 1.0.0
       * @var {string}
       */
      type: {
        type: String,
        default: 'light',
        validator: function (value) {
          return [
            'alternative',
            'critical',
            'dark',
            'light',
            'primary',
            'secondary',
            'success',
            'tertiary',
          ].indexOf(value) !== -1;
        },
      },
    },
    data() {
      return {
        /**
         * Flag that indicates if the popover is visible.
         * @since 1.0.19
         * @var {bool}
         */
        isVisible: false,
        /**
         * Popper.js instance.
         * @since 1.0.19
         * @var {object}
         */
        popper: undefined,
        /**
         * Target DOM element.
         * @since 1.0.19
         * @var {object}
         */
        targetElement: undefined,
      };
    },
    computed: {
      /**
       * Returns popover DOM CSS classes.
       * @since 1.0.19
       * 
       * @return {array}
       */
      css() {
        return [
          'popover-component',
          'bg-'+this.type,
        ];
      },
    },
    watch: {
      /**
       * Watches visibility flag to update poppers position.
       * @since 1.0.19
       */
      isVisible() {
        this.popper.update();
        setTimeout(() => {
          this.popper.update();
        }, 100);
      },
      /**
       * Watches if the placement has changed to init popper again.
       * @since 1.0.19
       */
      placement() {
        this.initPopper();
        this.popper.update();
      },
    },
    methods: {
      /**
       * Initializes popover target trigger.
       * @since 1.0.19
       */
      initTarget() {
        this.targetElement = document.querySelector('#'+this.target);
        if (!this.targetElement)
          return;
        switch (this.trigger) {
          case 'hover':
            this.targetElement.addEventListener('mouseenter', this.show);
            this.targetElement.addEventListener('mouseleave', this.hide);
            break;
          default:
            this.targetElement.onclick = this.toggle;
            break;
        }
      },
      /**
       * Initializes popper.
       * @since 1.0.19
       */
      initPopper() {
        if (this.popper)
          this.popper.destroy();
        this.popper = createPopper(this.targetElement, this.$el, {
          placement: this.placement,
        });
      },
      /**
       * Toggles visibility.
       * @since 1.0.19
       */
      toggle() {
        this.isVisible = !this.isVisible;
      },
      /**
       * Shows popover.
       * @since 1.0.19
       */
      show() {
        this.isVisible = true;
      },
      /**
       * Hides popover.
       * @since 1.0.19
       */
      hide() {
        this.isVisible = false;
      },
    },
    mounted() {
      this.initTarget();
      this.initPopper();
    },
  };
</script>