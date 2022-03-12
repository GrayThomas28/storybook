<template>
  <details class="accordion accordion-component">
    <summary class="accordion-summary" v-if="title || this.$slots.title">
      <slot name="title"></slot>
    </summary>
    <div class="accordion-content">
      <slot></slot>
    </div>
  </details>
</template>

<script>
  /**
   * Accordion Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'accordion',
    props: {
      /**
       * Accordion title.
       * @var {string}
       * @since 1.0.0
       */
      title: {
        type: String,
        require: true,
      },
    },
  };
</script>
