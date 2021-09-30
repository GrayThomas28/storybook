<template>
  <div :class="css" @click="onClick">
    <div class="collapse-title" v-if="!title"><slot name="title"></slot></div>
    <div class="collapse-title" v-if="title">
      <h5>
        <span v-if="icon" class="collapse-icon">
          <icon :class="icon"></icon>&nbsp;&nbsp;
        </span>
        {{title}}
      </h5>
    </div>
    <div class="collapse-body" :style="bodyStyles"><slot></slot></div>
  </div>
</template>

<style>
  .collapse {
    position: relative;
    display: flex;
    flex-direction: column;
    margin-bottom: 20px;
    padding: 20px;
    border: 1px solid #F4F5F9;
    border-radius: 15px;
    margin-bottom: 20px;
    background-color: transparent;
    box-shadow: 0 0 0 0 transparent;
    transition: border-color 0.5 ease, color 0.5 ease;
  }
  .collapse .collapse-title {
    margin: 0 !important;
    display: flex;
    align-items: center;
  }
  .collapse .collapse-body {
    position: relative;
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.7s ease, padding-top 0.7s ease;
    padding: 0 1px;
  }
  .collapse.with-hover {
    cursor: pointer;
  }
  .collapse.with-hover:hover {
    background-color: lighten(#F4F5F9, 2%);
  }
  .collapse.active {
    background-color: white;
    border-color: #000;
    box-shadow: 0 0 4px 1px lighten(#000, 20%);
  }
  .collapse.active .collapse-body {
    padding-top: 20px;
  }
  .collapse.has-errors {
    border-color: #EF6749;
  }
  .collapse.has-warning {
    border-color: #F9D159;
  }
  .collapse h3, .collapse h4, .collapse h5 {
      transition: color 0.5 ease;
      margin: 0;
      display: flex;
      align-items: center;
  }
</style>

<script>
  import Icon from './../Icon/Icon.vue';
  /**
   * Collapse component.
   * This component is similar to the "*Accordion*" with the difference that
   * it uses the v-model to expand or contract. If the **v-model** matches
   * the **collapse** prop then it will expand.
   * This is ideal to show/hide multiple contents.
   *
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @package ecommerce
   * @version 1.0.0
   */
  export default {
    name: 'collapse',
    components:
    {
        Icon,
    },
    props:
    {
      /**
       * v-model current active collapse
       * @since 1.0.0
       * @var {mixed}
       */
      value: {
        default: undefined,
      },
      /**
       * Collapse key that identifies when should this be active.
       * @since 1.0.0
       * @var {string}|{number}
       */
      collapse: {
        required: true,
      },
      /**
       * Flag that indicates if v-model value can be changed on click. 
       * @since 1.0.0
       * @var {bool}
       */
      clickable: {
        require: false,
        type: Boolean,
        default: true,
      },
      /**
       * Collapse title.
       * @since 1.0.0
       * @var {string}
       */
      title: {
        type: String,
        default: undefined,
      },
      /**
       * Collapse title icon.
       * @since 1.0.0
       * @var {string}
       */
      icon: {
        type: String,
        default: undefined,
      },
      /**
       * Flag that indicates if input needs to be highlighted or not.
       * @since 1.0.0
       * @var {bool}
       */
      highlighted: {
        required: false,
        type: Boolean,
        default: false,
      },
      /**
       * Highlight color type.
       * @since 1.0.0
       * @var {string}
       */
      highlightType: {
        required: false,
        type: String,
        default: 'critical',
        validator: function (value) {
          return [
            'tertiary',
            'success',
            'critical',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * Maximum height for the body to open in collapse.
       * @since 1.0.0
       * @var {int}
       */
      maxHeight: {
        type: Number,
        default: 1500
      },
    },
    data()
    {
      return {
        /**
         * Selected collapse key value.
         * @since 1.0.0
         * @var {string}
         */
        selectedCollapse: this.value,
      };
    },
    watch:
    {
      /**
       * Watch value changes. Prevent mutating value.
       * @since 1.0.0
       */
      value()
      {
        this.selectedCollapse = this.value;
      },
    },
    computed:
    {
      /**
       * Returns flag indicating if collapse is active or not.
       * @since 1.0.0
       *
       * @return {bool}
       */
      isActive()
      {
        return this.selectedCollapse === this.collapse;
      },
      /**
       * Returns component CSS.
       * @since 1.0.0
       *
       * @var {array}
       */
      css()
      {
        return [
          'collapse',
          {
            'active': this.isActive,
            'clickable with-hover': this.clickable && !this.isActive,
            'has-errors': this.highlighted && this.highlightType === 'critical',
            'has-warning': this.highlighted && (this.highlightType === 'tertiary' || this.highlightType === 'warning'),
          }
        ];
      },
      /**
       * Returns the CSS styles to apply to the body:
       * @since 1.0.0
       * @return {object}
       */
      bodyStyles()
      {
        var styles = {};
        if (this.isActive)
          styles['maxHeight'] = this.maxHeight + 'px';
        return styles;
      },
    },
    methods:
    {
      /**
       * Click event handler.
       * @since 1.0.0
       */
      onClick()
      {
        if ( this.clickable ) {
          this.selectedCollapse = this.collapse;
          this.$emit('input', this.selectedCollapse);
          this.$emit('change');
        }
        this.$emit('click');
      },
    },
  };
</script>