<template>
  <div class="tags tag-cloud-control">
    <label
      v-for="(label, option, index) in options"
      :key="index"
      :class="cssOption( option )"
      :for="name + '-' + option"
      v-on:click="onChange( isNaN( option ) ? option : parseInt( option ) )"
      v-tooltip="typeof label === 'object' ? label.hint : undefined"
    >
      <input
        type="checkbox"
        :id="name"
        :name="name"
        :value="option"
      />
      <span
        class="tag-label"
        v-html="typeof label === 'object' ? label.label : label"
      />
      <slot></slot>
    </label>
  </div>
</template>

<style scoped>
  .tag-cloud-control {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    flex-wrap: wrap;
    padding: 0 7px;
  }
  .tag {
    display: flex;
    flex-direction: row;
    align-items: center;
    font-weight: 400;
    margin: 0 1rem 2rem;
    padding: .8rem 1.5rem;
    background-color: #f2f2f2;
    color: #3c434a;
    border-radius: 1.5rem;
    box-shadow: 0 0 10px #aaa;
    cursor: pointer;
    transition: all .35s;
  }
  .tag:hover {
    background-color: #8c8c8c;
  }
  .tag.active {
    background-color: #7876e0;
    color: #fff;
  }
  .tag.active:hover {
    background-color: #4f4cd7;
  }
  .tag input[type="checkbox"] {
    display: none !important;
  }

  /* Admin Styles */
  .tag.admin:not(.active) {
    background-color: #fff;
  }
  .tag.admin:not(.active):hover {
    background-color: #e5e5e5;
  }
</style>

<script>
  /**
   * Tag cloud (pill option) component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'tag-cloud',
    props: {
      /**
       * Flag that indicates if admin styles should be applied or not.
       * @since 1.0.0
       * @var {bool}
       */
      adminStyles: {
        type: Boolean,
        default: false,
      },
      /**
       * Input name and DOM id.
       * @since 1.0.0
       * @var {string}
       */
      name: {
        type: String,
        required: true,
        default: undefined,
      },
      /**
       * List of options available.
       * @since 1.0.0
       * @var {array}|{object}
       */
      options: {
        type: [ Array, Object ],
        required: true,
        default() {
          return [];
        }
      },
      /**
       * v-model value.
       * @since 1.0.0
       */
      value: {
        default: undefined,
      },
    },
    data() {
      return {
        css: {},
      }
    },
    watch: {
      value() {
        this.setCss();
      }
    },
    methods: {
      setCss() {
        var css = {};

        for ( var option in this.options ) {
          var isActive = this.value && this.value.find( function( value ) {
            return option == value;
          } ) !== undefined;

          css[option] = 'tag' + ( isActive ? ' active' : '' );
        }

        this.css = css;
      },
      /**
       * Handles checkbox input value change event.
       * @since 1.0.0
       * @param {string} option
       */
      onChange( option ) {
        if ( this.value === undefined || this.value === null ) {
          this.value = [];
        }

        var index = this.value.findIndex( function( value ) {
          return option == value;
        } );

        if ( index >= 0 ) {
          this.value.splice( index, 1 );
        } else {
          this.value.push( option );
        }

        this.$emit( 'input', this.value );
        this.$emit( 'change' );
      },
      /**
       * Returns list of CSS classes to attach to a tag option.
       * @since 1.0.0
       * @param {string} option
       * @return {array}
       */
      cssOption( option ) {
        return [
          'tag',
          {
            'active': this.value && this.value.find( function( value ) {
              return option == value;
            } ) !== undefined,
            'admin': this.adminStyles,
          }
        ];
      },
    },
    mounted() {
      this.setCss();
    },
  };
</script>
