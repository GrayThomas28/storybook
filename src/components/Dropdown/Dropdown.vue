<template>
  <div :class="css">
    <input type="hidden" :id="domId" :name="domName" :value="selectedValue"/>
    <div class="dropdown-component-input" @click.stop="toggleActivation">
      <div v-if="$slots.item" class="dropwdown-component-item-slot"><slot name="item"></slot></div>
      <span v-else-if="selectedText" class="dropwdown-component-item-text">{{selectedText}}</span>
      <span v-else-if="placeholder" class="dropwdown-component-item-text dropwdown-component-item-placeholder">{{placeholder}}</span>
      <span class="dropdown-component-caret">
        <icon v-if="isActive" name="ri-arrow-up-s-line"/>
        <icon v-else name="ri-arrow-down-s-line"/>
      </span>
    </div>
    <div class="dropdown-component-items-holder">
      <div v-show="isActive" class="dropdown-component-items" :style="itemsStyle">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<style>
  .dropdown-component {
    position: relative;
    cursor: pointer;
    margin: 0 0 2.4rem;
  }
  .dropdown-component .dropdown-component-input {
    width: 100%;
    font-family: AvenirNext;
    font-size: 1.6rem;
    padding: 1.2rem 1.6rem;
    border: 1px solid #E0E0E0;
    outline: 0;
    -webkit-appearance: none;
    -moz-appearance: none;
    transition: all .35s;
    min-height: 48px;
  }
  .dropdown-component .dropwdown-component-item-placeholder {
    color: #595959;
  }
  .dropdown-component .dropdown-component-caret {
    position: absolute;
    height: 0;
    top: 1.4rem;
    right: 1.6rem;
  }
  .dropdown-component.active .dropdown-component-input {
    border-color: #000000;
  }
  .dropdown-component .dropdown-component-items-holder {
    position: relative;
  }
  .dropdown-component .dropdown-component-items {
    width: 100%;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 5;
    overflow-y: auto;
  }
  /* SCROLL MODS */
  .dropdown-component .dropdown-component-items::-webkit-scrollbar {
    width: 5px;
  }
  .dropdown-component .dropdown-component-items::-webkit-scrollbar-track {
    background-color: #F5F5F5;
  }
  .dropdown-component .dropdown-component-items::-webkit-scrollbar-thumb {
    background-color: #E0E0E0;
    border-radius: 25px;
    transition: background-color 0.5s ease;
  }
  .dropdown-component .dropdown-component-items::-webkit-scrollbar-thumb:active {
    background-color: #E0E0E0;
  }
  /* ROASTER THEME  */
  .roaster-theme .dropdown-component .dropdown-component-input {
    background-color: rgba(255, 255, 255, 0.1);
    color: #FFFFFF;
    border: 2px solid transparent;
    border-radius: 4px;
  }
  .roaster-theme .dropdown-component .dropwdown-component-item-placeholder {
    color: #a3a3a3;
  }
  .roaster-theme .dropdown-component .dropdown-component-items {
    color: #000000;
  }
  .roaster-theme .dropdown-component .dropdown-component-caret .icon {
    color: #ffffff;
  }
  .roaster-theme .dropdown-component.active .dropdown-component-input {
    border-color: #ffffff;
  }
  /* SCROLL MODS  */
  .roaster-theme .dropdown-component .dropdown-component-items::-webkit-scrollbar-track {
    background-color: #222327;
  }
</style>

<script>
  import {Icon} from './../Icon';
  /**
   * Dropdown Component (Graphic Drowdown).
   * <br>
   * Use the <span class="bg-light">&lt;dropdown-option&gt;</span> component to place the options you need in the default slot.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.19
   */
  export default {
    name: 'dropdown',
    components: {
      Icon,
    },
    props: {
      /**
       * v-model value.
       * @since 1.0.19
       * @var {mixed}
       */
      value: {
        default: undefined,
      },
      /**
       * Input DOM id.
       * @since 1.0.19
       * @var {string}
       */
      id: {
        type: String,
        default: undefined,
      },
      /**
       * Input DOM name.
       * @since 1.0.19
       * @var {string}
       */
      name: {
        type: String,
        default: undefined,
      },
      /**
       * Input placeholder.
       * @since 1.0.19
       * @var {string}
       */
      placeholder: {
        type: String,
        default: undefined,
      },
      /**
       * Maximum height applied to dropdown item list. In pixels.
       * @since 1.0.19
       * @var {string}
       */
      listHeight: {
        type: [String, Number],
        default: 135,
      },
    },
    data() {
      return {
        /**
         * Flag that indicates if component is active or not.
         * This is used to display options.
         * @since 1.0.19
         * @var {var}
         */
        isActive: false,
        /**
         * Selected item text.
         * @since 1.0.19
         * @var {string}
         */
        selectedText: undefined,
        /**
         * Selected item value.
         * @since 1.0.19
         * @var {mixed}
         */
        selectedValue: this.value,
      };
    },
    computed: {
      /**
       * Returns list of DOM CSS classes to apply to component.
       * @since 1.0.19
       *
       * @return {array}
       */
      css() {
        return [
          'dropdown-component',
          {
            'active': this.isActive,
          },
        ];
      },
      /**
       * Returns DOM id.
       * @since 1.0.19
       *
       * @return {string}
       */
      domId() {
        return this.id ? this.id : 'dropdown-' + this._uid;
      },
      /**
       * Returns DOM name.
       * @since 1.0.19
       *
       * @return {string}
       */
      domName() {
        return this.name ? this.name : 'dropdown-' + this._uid;
      },
      /**
       * Returns current item object.
       * @since 1.0.19
       *
       * @return {object}
       */
      item() {
        return {
          text: this.selectedText,
          value: this.selectedValue,
        };
      },
      /**
       * Returns the list of item components found.
       * @since 1.0.19
       *
       * @return {array}
       */
      items() {
        return this.$children.filter((child) => {
          return child.$options.name === 'dropdown-option';
        });
      },
      /**
       * Returns DOM styles to apply to items.
       * @since 1.0.19
       *
       * @return {object}
       */
      itemsStyle() {
        return {
          maxHeight: (parseInt(this.listHeight) < 90 ? 90 : parseInt(this.listHeight))+'px',
        };
      },
    },
    watch: {
      /**
       * Watches parent changes on v-model to keep sync and prevent mutation.
       * @since 1.0.19
       */
      value() {
        this.selectedValue = this.value;
        this.checkForSelection();
      },
      /**
       * Watches active flag to trigger focus or blur events.
       * @since 1.0.19
       */
      isActive() {
        if (this.isActive) {
          this.$emit('focus');
        } else {
          this.$emit('blur');
        }
      },
    },
    methods: {
      /**
       * Toggles dropdown activation.
       * @since 1.0.19
       */
      toggleActivation() {
        this.isActive = !this.isActive;
      },
      /**
       * Selects an item and emits events.
       * @since 1.0.19
       *
       * @param {object} item
       * @param {object} event
       */
      select(item, event) {
        if (item.text === undefined || item.value === undefined)
          throw new Error('Selected <dropdown-option> does not have a "text" or a "value" attribute.');
        this.selectedValue = item.value;
        this.selectedText = item.text;
        this.$emit('input', this.selectedValue);
        this.$emit('item', item);
        this.$emit('change');
        this.$emit('click')
        this.toggleActivation();
        this.activateSelectedOption();
      },
      /**
       * Checks items to find a matching selection
       * @since 1.0.19
       */
      checkForSelection() {
        let selectedItem = this.items.find((item) => {
          return item.value === this.selectedValue;
        });
        if (selectedItem) {
          this.selectedText = selectedItem.text;
          this.$emit('item', this.item);
          this.activateSelectedOption();
        }
      },
      /**
       * Activates selected item.
       * @since 1.0.19
       */
      activateSelectedOption() {
        this.items.forEach((item) => {
          item.activateIf(this.selectedValue);
        });
      },
      /**
       * Focus component.
       * @since 1.0.19
       */
      focus() {
        this.isActive = true;
      },
      /**
       * Blur component.
       * @since 1.0.19
       */
      blur() {
        this.isActive = false;
      },
      /**
       * Check if item is selected to add the selectedText.
       * @since 1.0.19
       */
      checkForItemSelectedText(item) {
        if(!this.selectedText && item.value === this.value) {
          this.selectedText = item.text
        }
      },
    },
    mounted() {
      this.checkForSelection();
      this.$on('childMounted', this.checkForItemSelectedText);
    },
  };
</script>
