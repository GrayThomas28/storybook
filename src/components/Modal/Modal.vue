<template>
  <div v-show="isOpened" class="modal">
    <article
      class="modal-container"
      :style="containerStyle"
      v-click-outside="directiveClose"
    >
      <button
        v-if="canClose"
        type="button"
        class="ri-close-line btn-close"
        @click="close"
      />
      <h2 class="modal-title" v-if="$slots.title">
        <slot name="title"></slot>
      </h2>
      <h3 class="modal-subtitle" v-if="$slots.subtitle">
        <slot name="subtitle"></slot>
      </h3>
      <slot></slot>
    </article>
  </div>
</template>

<script>
  /**
   * Modal Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.184
   */
  export default {
    name: 'modal',
    props: {
      /**
       * Flag that indicates if modal is open or not.
       * @since 1.0.181
       * @var {bool}
       */
      value: {
        type: Boolean,
        default: false,
      },
      /**
       * 
       * Container max width.
       * @since 1.0.0
       * @var {string}
       */
      width: {
        type: String,
        default: '100rem',
      },
      /**
       * Container max height.
       * @since 1.0.0
       * @var {string}
       */
      height: {
        type: String,
        default: '85vh',
      },
      /**
       * Flag that indicates if modal can be closed or not.
       * @since 1.0.181
       * @var {bool}
       */
      canClose: {
        default: true,
        type: Boolean,
      },
      /**
       * Flag that indicates if the directive that allows closing the modal when it is clicked outside the object is turned ON or OFF.
       * When disabled, the user is forced to hide the modal by clicking the close button.
       * @since 1.0.184
       * @var {bool}
       */
      disabledDirective: {
        default: false,
        type: Boolean,
      },
    },
    data() {
      return {
        /**
         * Internal mutable variable for v-model value.
         * @since 1.0.181
         * @var {bool}
         */
        isOpened: this.value,
      };
    },
    watch: {
      /**
       * Watches parent node value for changes and updates
       * internal prop.
       * @since 1.0.181
       */
      value(value, oldValue) {
        this.isOpened = this.value;
        if (!oldValue && value) {
          this.$emit('open');
        } else if (oldValue && !value) {
          this.$emit('close');
        }
      },
    },
    computed: {
      /**
       * Modal container style.
       * @since 1.0.0
       * @return {object}
       */
      containerStyle() {
        return {
          maxWidth: this.width,
          maxHeight: this.height,
        };
      },
    },
    methods: {
      /**
       * Toggles the modal.
       * @since 1.0.181
       */
      toggle() {
        if (this.isOpened) {
          this.close();
        } else {
          this.open();
        }
      },
      /**
       * Opens the modal.
       * @since 1.0.181
       */
      open() {
        this.isOpened = true;
        this.$emit('input', this.isOpened);
        this.$emit('open');
      },
      /**
       * Closes the modal.
       * @since 1.0.0
       */
      close() {
        if (!this.canClose)
          return;
        this.isOpened = false;
        this.$emit('input', this.isOpened);
        this.$emit('close');
      },
      /**
       * Methods used to close the modal via directive.
       * @since 1.0.184
       */
      directiveClose() {
        if (this.disabledDirective)
          return;
        this.close();
      },
    },
    directives: {
      /**
       * Closes the modal on click outside of modal content container.
       * @since 1.0.0
       */
      'click-outside': {
        bind: function(el, binding) {
          // Define Handler and cache it on the element
          const bubble = binding.modifiers.bubble;

          const handler = (e) => {
            if (bubble || (!el.contains(e.target) && el !== e.target)) {
              binding.value(e);
            }
          }

          el.__vueClickOutside__ = handler;

          // add Event Listeners
          document.addEventListener('click', handler);
        },
        
        unbind: function(el) {
          // Remove Event Listeners
          document.removeEventListener('click', el.__vueClickOutside__);
          el.__vueClickOutside__ = null;
        }
      }
    }
  };
</script>
