<template>
  <div class="yes-no-input">
    <label
      v-for="(option, key) in options"
      :key="option.id"
      class="radio-option" :for="option"
    >
      <input v-model="selectedYesNo"
        type="radio"
        :id="option"
        :class="css"
        :name="name"
        :value="key"
        @change="change"
      />
      <span class="radio-option-label bold-medium">{{option}}</span>
    </label>
  </div>
</template>

<style scoped>
  .yes-no-input {
    display: flex;
    align-items: center;
    min-width: 26rem;
  }
  .yes-no-input input[type="radio"] {
    margin: 0 1rem 0 0;
  }
  @media screen and (min-width: 576px) {
    .yes-no-input label {
      margin-right: 2rem;
    }
  }
  @media screen and (max-width: 575px) {
    .yes-no-input {
      flex-direction: column;
      justify-content: space-around;
    }
  }
</style>

<script>
  /**
   * YesNo Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'yes-no',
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
        default: undefined,
      },
      /**
       * List of options available.
       * @since 1.0.0
       * @var {object}|{array}
       */
      options: {
        type: [Object, Array],
        required: true,
        default() {
          return {'yes': 'Yes', 'no': 'No'};
        }
      },
      /**
       * Radio Option type.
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
    },
    data() {
      return {
        /**
         * yes or no selected value.
         * @since 1.0.0
         * @var {string}
         */
        selectedYesNo: this.value,
      }
    },
    computed: {
      /**
       * Returns list of CSS classes to apply to the radio options.
       * @since 1.0.0
       * @return {array}
       */
      css() {
        return {
          [`input-${this.type}`]: true,
        };
      },
    },
    watch: {
      /**
       * Watchs parent changes on v-model.
       * @since 1.0.0
       */
      value() {
        this.selectedYesNo = this.value;
      },
    },
    methods: {
      /**
       * Handles radio input value change event.
       * @since 1.0.0
       */
      change() {
        this.$emit( 'input', this.selectedYesNo );
        this.$emit( 'change' );
      },
    },
  };
</script>
