<template>
  <label class="checkbox-input" :for="name">
    <input v-model="checkboxValue"
      ref="input"
      type="checkbox"
      :id="name"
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
       * Checkbox value.
       * @since 1.0.0
       */
      val: {
        default: 'yes',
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
