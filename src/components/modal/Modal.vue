<template>
  <div v-show="isOpened" class="modal">
    <article
      class="modal-container"
      :style="containerStyle"
      v-click-outside="close"
    >
      <button
        class="material-icons-outlined btn-close"
        @click="close"
      >clear</button>
      <h3 class="modal-title" v-if="$slots.title">
        <slot name="title"></slot>
      </h3>
      <h4 class="modal-subtitle" v-if="$slots.subtitle">
        <slot name="subtitle"></slot>
      </h4>
      <slot></slot>
    </article>
  </div>
</template>

<script>
  /**
   * Modal Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'modal',
    props: {
      /**
       * Flag that indicates if modal is open or not.
       * @since 1.0.0
       * @var {bool}
       */
      isOpened: {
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
       * Closes the modal.
       * @since 1.0.0
       */
      close() {
        this.isOpened = false;
        this.$emit('close');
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
