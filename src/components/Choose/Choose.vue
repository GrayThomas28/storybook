<template>
  <div class="choose">
    <label
      v-for="(option, index) in options"
      v-bind:key="option.key"
      :for="name + index"
      :class="getOptionCss(option)"
    >
      <input
        v-model="selectedOption"
        type="radio"
        :id="name + index"
        :name="name"
        :value="option.value ? option.value : option"
        @change="onChange"
      />
      <img v-if="isImage( option )" class="choose-option-image" :src="option.url" :alt="option.alt"/>
      <icon v-else-if="isIcon( option )" class="choose-option-icon">{{option.icon}}</icon>
      <span v-else-if="isHtml( option )" class="choose-option-html" v-html="option.html"></span>
      <span v-else-if="isText( option )" class="choose-option-text">{{option.text ? option.text : (option.value ? option.value : option)}}</span>
    </label>
  </div>
</template>

<style>
  .choose {
    display: inline-flex;
    align-items: center;
  }
  .choose .choose-option {
    padding: 10px 25px;
    cursor: pointer;
    align-self: stretch;
    display: flex;
    align-items: center;
  }
  .choose .choose-option:hover {
    opacity: 0.8;
  }
  .choose .choose-option input[type="radio"] {
    display: none;
  }
</style>

<script>
  import Icon from './../Icon/Icon.vue';
  /**
   * Choose Component.
   * This component allows for the visual selection of a value.
   * Its options allow presenting the value as an Icon, an Image, or Text.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'choose',
    components:
    {
      Icon,
    },
    props:
    {
      /**
       * v-model value.
       * @since 1.0.0
       * @var {mixed}
       */
      value: {
        default: undefined,
      },
      /**
       * Input name, required to make radio group work.
       * @since 1.0.0
       * @var {string}
       */
      name: {
        required: true,
        type: String,
        default: undefined,
      },
      /**
       * Options.
       * @since 1.0.0
       * @var {object}
       */
      options: {
        required: true,
        type: Array,
        default() {
            return [];
        },
      },
      /**
       * Selected option color type.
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
       * Unselected option text color type.
       * @since 1.0.0
       * @var {string}
       */
      textType: {
        type: String,
        default: 'default',
        validator: function (value) {
          return [
            'black',
            'blue',
            'critical',
            'dark-grey',
            'default',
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
       * Unselected options background color type.
       * @since 1.0.0
       * @var {string}
       */
      bgType: {
        type: String,
        default: 'input',
        validator: function (value) {
          return [
            'black',
            'blue',
            'critical',
            'dark-grey',
            'default',
            'grey',
            'input',
            'primary',
            'secondary',
            'success',
            'tertiary',
            'true-black',
          ].indexOf(value) !== -1;
        },
      },
    },
    data()
    {
      return {
        /**
         * Selected choose option.
         * @since 1.0.0
         * @var {mixed}
         */
        selectedOption: this.value,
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
        this.selectedOption = this.value;
      },
    },
    methods:
    {
      /**
       * Returns the CSS classes to apply to an option.
       *
       * @param {object} option
       *
       * @return {array}
       */
      getOptionCss(option)
      {
        var value = option.value ? option.value : option;
        var isActive = value === this.selectedOption;
        return [
          'choose-option',
          {
            'active': isActive,
            'bg-default': !isActive && this.bgType === 'default',
            'bg-input': !isActive && this.bgType === 'input',
            'bg-black': (isActive && this.type === 'black') || (!isActive && this.bgType === 'black'),
            'bg-blue': (isActive && this.type === 'blue') || (!isActive && this.bgType === 'blue'),
            'bg-critical': (isActive && this.type === 'critical') || (!isActive && this.bgType === 'critical'),
            'bg-dark-grey': (isActive && this.type === 'dark-grey') || (!isActive && this.bgType === 'dark-grey'),
            'bg-grey': (isActive && this.type === 'grey') || (!isActive && this.bgType === 'grey'),
            'bg-primary': (isActive && this.type === 'primary') || (!isActive && this.bgType === 'primary'),
            'bg-secondary': (isActive && this.type === 'secondary') || (!isActive && this.bgType === 'secondary'),
            'bg-success': (isActive && this.type === 'success') || (!isActive && this.bgType === 'success'),
            'bg-tertiary': (isActive && this.type === 'tertiary') || (!isActive && this.bgType === 'tertiary'),
            'bg-true-black': (isActive && this.type === 'true-black') || (!isActive && this.bgType === 'true-black'),
            'bg-white': isActive && this.type === 'white',
            'color-blue': !isActive && this.textType === 'blue',
            'color-critical': !isActive && this.textType === 'critical',
            'color-dark-grey': !isActive && this.textType === 'dark-grey',
            'color-default': !isActive && this.textType === 'default',
            'color-grey': !isActive && this.textType === 'grey',
            'color-primary': !isActive && this.textType === 'primary',
            'color-secondary': !isActive && this.textType === 'secondary',
            'color-success': !isActive && this.textType === 'success',
            'color-tertiary': !isActive && this.textType === 'tertiary',
            'color-true-black': !isActive && this.textType === 'true-black',
            'color-white': isActive || !isActive && this.textType === 'white',
          }
        ];
      },
      /**
       * On input change, emit events.
       * @since 1.0.0
       */
      onChange()
      {
        this.$emit( 'input', this.selectedOption );
        this.$emit( 'change' );
      },
      /**
       * Returns flag indicating if an option is an image.
       * @since 1.0.0
       *
       * @param {object} option
       *
       * @return {bool}
       */
      isImage(option)
      {
        return option.type && option.type === 'image' && option.url;
      },
      /**
       * Returns flag indicating if an option is an icon.
       * @since 1.0.0
       *
       * @param {object} option
       *
       * @return {bool}
       */
      isIcon(option)
      {
        return option.type && option.type === 'icon' && option.icon;
      },
      /**
       * Returns flag indicating if an option is an HTML string.
       * @since 1.0.0
       *
       * @param {object} option
       *
       * @return {bool}
       */
      isHtml(option)
      {
        return option.type && option.type === 'html' && option.html;
      },
      /**
       * Returns flag indicating if an option is an HTML string.
       * @since 1.0.0
       *
       * @param {object} option
       *
       * @return {bool}
       */
      isText(option)
      {
        return option.type === undefined;
      },
    },
  };
</script>