<template>
  <div class="flavor-pills-component">
    hello
  </div>
</template>

<style>
  .flavor-pills-component {
    position: relative;
    width: 100%;
  }
</style>

<script>
  import { Loader } from '../Loader';
  import cuppingNotesMixin from '../../mixins/cuppingNotes';
  /**
   * FlavorPills Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.19
   */
  export default {
    name: 'flavor-pills',
    components: {
      Loader,
    },
    mixins: [ cuppingNotesMixin ],
    props: {
      /**
       *
       * Allows click events.
       * @since 1.0.13
       * @var {boolean}
       */
      disabled: {
        type: Boolean,
        default: false,
      },
    },
    /*
    data() {
      return {

      };
    },
    */
    watch: {
      /**
       * Watches value and updates selected.
       * @since 1.0.19
       */
      value() {
        this.selectedItems = this.value;
      },
    },
    /*
    methods: {
    },
    */
  };
</script>
