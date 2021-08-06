<template>
  <button :is="tag" :class="classes" @click="click">
    <slot></slot>
  </button>
</template>

<script>
  /**
   * CTA Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'cta',
    props: {
      appearance: {
        type: String,
        validator: function (value) {
          return ['light', 'white', 'outline'].indexOf(value) !== -1;
        },
      },
      tag: {
        type: String,
        default: 'button',
        validator: function (value) {
          return [
            'a',
            'button',
          ].indexOf(value) !== -1;
        },
      },
      type: {
        type: String,
        default: 'primary',
        validator: function (value) {
          return [
            'primary',
            'secondary',
            'tertiary',
            'success',
            'critical'
          ].indexOf(value) !== -1;
        },
      },
      variant: {
        type: String,
        validator: function (value) {
          return ['round', 'circle', 'square'].indexOf(value) !== -1;
        },
      },
    },
    computed: {
      classes() {
        return {
          [`btn-${this.appearance}`]: true,
          [`btn-${this.type}`]: true,
          [`btn-${this.variant}`]: true,
        };
      },
    },
    methods: {
      click() {
        this.$emit('click');
      },
    },
  };
</script>
