<template>
  <div class="flavor-pills-component">
    <div class="pill" v-for="flavor in selectedTree">
      {{flavor.name}}
      <icon name="ri-close-line" class="ml-auto" color="secondary"/>
    </div>
  </div>
</template>

<style>
  .flavor-pills-component {
    position: relative;
    width: 100%;
  }
  .flavor-pills-component .pill {
    width: auto;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    background: #EC405A;
    padding: 5px 8px;
    color: white;
    font-family: Avenir Next;
    font-weight: 600;
    font-size: 14px;
    margin: 4px;
  }
  .flavor-pills-component .pill i {
    margin-left: 5px;
  }
</style>

<script>
  import { Loader, Icon } from '../';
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
      Icon,
    },
    mixins: [ cuppingNotesMixin ],
    props: {
      /**
       *
       * Allows click events.
       * @since 1.0.19
       * @var {boolean}
       */
      disabled: {
        type: Boolean,
        default: false,
      },
    },
    data() {
      return {

      };
    },
    watch: {
      /**
       * Watches value and updates selected.
       * @since 1.0.19
       */
      value() {
        this.selectedItems = this.value;
      },
    },
    async mounted() {
      this.cuppingNotes = await this.requestData();
      this.setSelected();
      this.setSelectedTree();
      this.isLoading = false;
    },
  };
</script>
