<template>
  <div :class="css">
    <div :class="containerCss">
      <div class="toolbar-content flex align-items-center justify-content-between">
        <div class="toolbar-content-left flex align-items-center">
          <slot></slot><!--default slot-->
        </div>
        <div class="toolbar-content-right flex align-items-center" v-if="$slots.right">
          <slot name="right"></slot><!--default slot-->
        </div>
      </div>
    </div>
  </div>
</template>

<style>
  .toolbar .toolbar-content {
    width: 100%;
    min-height: 52px;
  }
  .toolbar .segment {
    border-top: none;
    border-left: none;
    border-right: none;
    border-bottom: none;
    background-color: transparent;
  }
  .toolbar .segment li {
    font-size: 1.6rem;
    font-weight: 400;
    border-bottom: 4px solid transparent;
  }
  .toolbar .segment li:hover {
    border-bottom: 4px solid #E0E0E0;
    background-color: transparent;
    color: #000;
  }
  .toolbar .segment li.active {
    border-bottom: 4px solid #000;
    background-color: transparent;
    color: #000;
    font-weight: 600;
  }
  .toolbar ul.toolbar-actions {
    display: flex;
  }
  .toolbar ul.toolbar-actions li {
    display: flex;
    text-align: center;
    font-weight: 600;
    font-size: 1.4rem;
  }
  .toolbar .toolbar-content-left ul.toolbar-actions li {
    padding: 1.2rem 5rem 1.2rem 0;
  }
  .toolbar .toolbar-content-right ul.toolbar-actions li {
    padding: 1.2rem 0 1.2rem 5rem;
  }
  @media only screen and (max-width: 450px) {
    .toolbar.mobile-hide-right .toolbar-content-right {
      display: none;
    }
  }
</style>

<script>
  /**
   * Toolbar Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.5
   */
  export default {
    name: 'toolbar',
    props: {
      /**
       * Flag that indicates if main toolbar should have a border or not.
       * @since 1.0.5
       */
      bordered: {
        type: Boolean,
        default: true,
      },
      /**
       * Container type.
       * @since 1.0.5
       */
      containerType: {
        type: String,
        default: 'container',
        validator: function (value) {
          return [
            'container',
            'container-fluid',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * Flag that indicates if right content should remain hidden under mobile resolution.
       * @since 1.0.5
       */
      mobileHideRight: {
        type: Boolean,
        default: false,
      },
      /**
       * Toolbar color type.
       * @since 1.0.5
       */
      type: {
        type: String,
        default: 'light',
        validator: function (value) {
          return [
            'light',
            'default',
            'primary',
            'secondary',
            'success',
            'critical',
            'tertiary',
            'alternative',
            'dark',
          ].indexOf(value) !== -1;
        },
      },
    },
    computed: {
      /**
       * Returns toolbar main element's CSS classes.
       * @since 1.0.5
       * 
       * @return {array}
       */
      css() {
        return [
          'toolbar',
          'bg-' + this.type,
          {
            'border-soft border-bottom': this.bordered,
            'mobile-hide-right': this.mobileHideRight,
          }
        ];
      },
      /**
       * Returns container element's CSS classes.
       * @since 1.0.5
       * 
       * @return {array}
       */
      containerCss() {
        return [
          this.containerType,
        ];
      },
    },
  };
</script>