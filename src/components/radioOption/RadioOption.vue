<template>
  <label class="radio-option" :for="name + val">
    <input v-model="value"
      type="radio"
      :id="name + val"
      :name="name"
      :value="val"
      v-on:change="change"
    />
    <span class="radio-option-label">
      <slot></slot>
    </span>
  </label>
</template>

<script>
  /**
   * RadioOption Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'radio-option',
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
       * Input value.
       * @since 1.0.0
       */
      val: {
        default: 'yes',
      },
    },
    methods: {
      /**
       * Handles radio input value change event.
       * @since 1.0.0
       */
      change() {
        this.$emit( 'change', this.value );
      },
    },
  };
</script>
