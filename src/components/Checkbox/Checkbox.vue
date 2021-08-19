<template>
  <label class="checkbox-input" :for="name">
    <input v-model="checkboxValue"
      ref="input"
      type="checkbox"
      :id="name"
      :class="css"
      :name="name"
      :value="val"
      @change="onChange"
    />
    <span class="checkbox-label">
      <slot></slot>
    </span>
  </label>
</template>

<script>
  /**
   * Checkbox Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'checkbox',
    props: {
      /**
       * v-model value.
       * @since 1.0.0
       */
      value: {
        default: undefined,
      },
      /**
       * Input name.
       * @since 1.0.0
       */
      name: {
        type: String,
        required: true,
      },
      /**
       * Handles checkbox size (default | small).
       * @since 1.0.0
       * @var {bool}
       */
      size: {
        type: String,
        default: 'default',
        validator: function (value) {
          return [
            'default',
            'small',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * Checkbox type.
       * @since 1.0.0
       * @var {string}
       */
      type: {
        type: String,
        default: 'primary',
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
       * Checkbox value.
       * @since 1.0.0
       */
      val: {
        default: 'yes',
      },
    },
    computed: {
      /**
       * Returns list of CSS classes to apply to main element.
       * @since 1.0.0
       * @return {array}
       */
      css() {
        return [ {
          'input-small': this.size === 'small',
          [`input-${this.type}`]: true,
        }, ];
      },
    },
    data() {
      return {
        checkboxValue: this.value,
      }
    },
    watch: {
      /**
       * Watch value changes. Prevent mutating value.
       * @since 1.0.0
       */
      value() {
        this.checkboxValue = this.value;
      },
    },
    methods: {
      /**
       * Handles checkbox input value change event.
       * @since 1.0.0
       */
      onChange() {
        this.$emit( 'input', this.checkboxValue );
        this.$emit( 'change' );
      },
    },
  };
</script>
