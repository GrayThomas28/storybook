<template>
  <div class="yes-no-input">
    <!-- <label v-for="option in options" :for="getOptionId( option.value )">
      <input v-model="value"
        type="radio"
        :id="getOptionId( option.value )"
        :name="name"
        :value="option.value"
        v-on:change="onChange"
      />
      <span class="yes-no-label color-primary bold-medium">{{option.text}}</span>
    </label> -->
    <label class="radio-option" for="option.value">
      <input v-model="value"
        type="radio"
        id="option.value"
        name="name"
        value="option.value"
        @change="change"
      />
      <span class="radio-option-label color-primary bold-medium">text</span>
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
        default: undefined,
      },
    },
    computed: {
      /**
       * Returns available options.
       * @since 1.0.0
       * @return {array}
       */
      options() {
        // let options = [];

        // if ( window.data.yes_no ) {
        //   for ( let value in window.data.yes_no ) {
        //     options.push( {value: value, text: window.data.yes_no[value]} );
        //   }
        // }

        // return options;
      },
    },
    methods: {
      /**
       * Returns option ID.
       * @since 1.0.0
       * @return {string}
       */
      // getOptionId( ref ) {
      //   return this.name + '-' + ref;
      // },
      /**
       * Handles radio input value change event.
       * @since 1.0.0
       */
      change() {
        this.$emit( 'input', this.value );
        this.$emit( 'change' );
      },
    },
    mounted() {
      if ( this.name === undefined )
        this.name = this.uniqid();
    },
  };
</script>
