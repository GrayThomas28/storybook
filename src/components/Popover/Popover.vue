<template>
  <div :class="wrapperCss" @click="hideMobile">
    <div ref="popper" v-show="isVisible" :class="css" :style="style" @click.stop="preventHide">
      <slot></slot>
    </div>
  </div>
</template>

<style>
  .popover-component {
    padding: 40px;
    z-index: 2;
  }
  .popover-component-wrapper.is-mobile {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.3);
    z-index: 9;
  }
  .popover-component-wrapper.is-mobile.is-visible {
    display: flex;
    align-items: center;
    justify-content: center;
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
       * Placement position Where the popover should display in relation to the target. (DESKTOP and TABLET ONLY)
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
       * Defines the target's action trigger that will display the popover.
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
      /**
       * Minimum width (in px). Leave it undefined or 0 to make it auto.
       * @since 1.0.0
       * @var {number}
       */
      minWidth: {
        type: [String, Number],
        default: undefined,
      },
      /**
       * Maximum width (in px). Leave it undefined or 0 to make it auto.
       * @since 1.0.0
       * @var {number}
       */
      maxWidth: {
        type: [String, Number],
        default: undefined,
      },
      /**
       * Mobile width breakpoint in pixels.
       * @since 1.0.0
       * @var {number}
       */
      mobileBreakpoint: {
        type: Number,
        required: true,
        default: 425,
      },
    },
    data() {
      return {
        isMobile: false,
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
      /**
       * Returns popver DOM CSS styles.
       * @since 1.0.19
       * 
       * @return {object}
       */
      style() {
        var styles = {};
        if (this.minWidth)
          styles.minWidth = this.minWidth+'px';
        if (this.maxWidth)
          styles.maxWidth = this.maxWidth+'px';
        return styles;
      },
      /**
       * Returns popover's wrapper DOM CSS classes.
       * @since 1.0.19
       * 
       * @return {array}
       */
      wrapperCss() {
        return [
          'popover-component-wrapper',
          {
            'is-visible': this.isVisible,
            'is-mobile': this.isMobile,
          }
        ];
      },
    },
    watch: {
      /**
       * Watches visibility flag to update poppers position.
       * @since 1.0.19
       */
      isVisible() {
        if (this.popper === undefined)
          return;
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
        if (this.isMobile) {
          // Mobile version
          if (this.popper)
            this.popper.destroy();
          this.popper = undefined;
          var style = 'display:'+(this.isVisible ? 'block;':'none;');
          if (this.minWidth)
            style += 'min-width:'+this.minWidth+'px';
          if (this.maxWidth)
            style += 'max-width:'+this.maxWidth+'px';
          this.$refs.popper.setAttribute('style', style);
        } else {
          // Desktop version
          if (this.popper)
            this.popper.destroy();
          this.popper = createPopper(this.targetElement, this.$refs.popper, {
            placement: this.placement,
          });
        }
      },
      /**
       * Toggles visibility.
       * @since 1.0.19
       */
      toggle() {
        if (this.popper)
          this.popper.update();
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
      /**
       * Hides popover if mobile mode.
       * @since 1.0.19
       */
      hideMobile() {
        if (this.isMobile)
          this.isVisible = false;
      },
      /**
       * Does nothing, prevents wrapper click from closing the popover.
       * @since 1.0.19
       */
      preventHide() {
        // Does nothing, prevents wrapper click from closing the popover.
      },
      /**
       * Checks if we are running on mobile or not.
       * @since 1.0.19
       */
      mobileCheck() {
        this.isMobile = Math.max(
          document.body.scrollWidth,
          document.body.offsetWidth,
        ) <= this.mobileBreakpoint;
      },
      /**
       * Handles resize.
       * @since 1.0.19
       */
      onResize() {
        this.hide();
        this.mobileCheck();
        this.initPopper();
        this.hide();
        if (this.popper)
          this.popper.update();
      },
    },
    mounted() {
      this.mobileCheck();
      this.initTarget();
      this.initPopper();
      window.onresize = this.onResize;
    },
  };
</script>