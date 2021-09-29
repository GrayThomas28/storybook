<template>
  <p :class="classes">
    <span v-if="this.position === 'top'" v-tooltip.top="tooltip">
      <slot></slot>
    </span>
    <span v-if="this.position === 'top-start'" v-tooltip.top-start="tooltip">
      <slot></slot>
    </span>
    <span v-if="this.position === 'top-end'" v-tooltip.top-end="tooltip">
      <slot></slot>
    </span>
    <span v-if="this.position === 'bottom'" v-tooltip.bottom="tooltip">
      <slot></slot>
    </span>
    <span v-if="this.position === 'bottom-start'" v-tooltip.bottom-start="tooltip">
      <slot></slot>
    </span>
    <span v-if="this.position === 'bottom-end'" v-tooltip.bottom-end="tooltip">
      <slot></slot>
    </span>
  </p>
</template>

<style>
  .tooltip .tooltip-arrow {
    z-index: 1;
    position: absolute;
    width: 0;
    height: 0;
    border-left: 1rem solid transparent;
    border-right: 1rem solid transparent;
  }
  .tooltip .tooltip-inner {
    background-color: #424242;
    color: #fff;
    margin: .95rem 0;
    padding: .6rem 1.2rem;
  }
  .tooltip[x-placement^="top"] .tooltip-arrow {
    bottom: 0;
    border-top: .95rem solid #424242;
  }
  .tooltip[x-placement^="bottom"] .tooltip-arrow {
    top: 0;
    border-bottom: .95rem solid #424242;
  }
  .tooltip[x-placement*="start"] .tooltip-arrow {
    left: 1rem !important;
  }
  .tooltip[x-placement*="end"] .tooltip-arrow {
    left: auto !important;
    right: 1rem !important;
  }
</style>

<script>
  import Vue from 'vue';
  import VTooltip from 'v-tooltip';
  Vue.use(VTooltip);
  /**
   * Tooltip Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'tooltip',
    props: {
      /**
       * Tooltip text.
       * @since 1.0.0
       */
      tooltip: {
        type: String,
        required: true,
      },
      /**
       * Tooltip position.
       * @since 1.0.0
       * @var {string}
       */
      position: {
        type: String,
        default: 'top',
        validator: function (value) {
          return [
            'top',
            'top-start',
            'top-end',
            'bottom',
            'bottom-start',
            'bottom-end',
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
          'tooltip inline-block bottom-left',
          ' ' + this.position,
        ];
      },
    }
  };
</script>
