<template>
  <div :class="css" @click.stop="onClick"><slot></slot></div>
</template>

<style>
  .dropdown-option-component {
    background-color: #F5F5F5;
    cursor: pointer;
    padding: 1.2rem 1.6rem;
  }
  .dropdown-option-component.active {
    background-color: #E9F6FA;
  }
  .dropdown-option-component:hover {
    background-color: #E9F6FA;
  }
  .roaster-theme .dropdown-option-component {
    background-color: #222327;
    color: #ffffff;
  }
  .roaster-theme .dropdown-option-component .icon {
    color: #ffffff;
  }
  .roaster-theme .dropdown-option-component.active {
    background-color: #3f4048;
  }
  .roaster-theme .dropdown-option-component:hover {
    background-color: #3f4048;
  }
</style>

<script>
  /**
   * Dropdown Item component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.19
   */
  export default {
    name: 'dropdown-option',
    props: {
      /**
       * Dropdown item value.
       * @since 1.0.19
       * @var {mixed}
       */
      value: {
        required: true,
        default: undefined,
      },
      /**
       * Dropdown item text to show when the item is selected.
       * @since 1.0.19
       * @var {string}
       */
      text: {
        required: true,
        default: undefined,
      },
    },
    data() {
      return {
        /**
         * Flag that indicates if item is active.
         * @since 1.0.19
         * @var {bool}
         */
        isActive: false,
      }
    },
    computed: {
      /**
       * Returns list of CSS classes to apply to component.
       * @since 1.0.19
       * @return {array}
       */
      css() {
        return [
          'dropdown-option-component',
          {
            'active': this.isActive,
          },
        ];
      },
      /**
       * Returns item object.
       * @since 1.0.19
       *
       * @return {object}
       */
      item() {
        return {
          text: this.text,
          value: this.value,
        };
      },
    },
    methods: {
      /**
       * Activates if values match.
       * @since 1.0.19
       *
       * @param {mixed} value
       */
      activateIf(value) {
        this.isActive = value === this.value;
      },
      /**
       * Handles click event.
       * @since 1.0.19
       *
       * @param {event}
       */
      onClick(event) {
        // If the parent is not a dropdown, just return an onclick event.
        if (!this.$parent || !this.$parent.$options.name === 'dropdown') {
          this.$emit('click', event);
          return;
        }
        // If our parent is dropdown, lets call dropdown selection.
        this.$parent.select(this.item, event);
      },
    },
    mounted() {
      this.$parent.$emit('childMounted', this.item);
    }
  };
</script>
