<template>
  <div class="flavor-pills-component">
    <div class="flavor-pills-component-pill" v-for="flavor in selectedTree" :style="{
        background: flavor.color,
      }">
        {{flavor.name}}
      <icon
        name="ri-close-line"
        class="ml-auto"
        color="secondary"
        @click.native="() => handleClick(flavor)"
        v-if="!disabled"
      />
    </div>
  </div>
</template>

<style>
  .flavor-pills-component {
    position: relative;
    width: 100%;
  }
  .flavor-pills-component .flavor-pills-component-pill {
    width: auto;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    padding: 5px 8px;
    color: white;
    font-family: Avenir Next;
    font-weight: 600;
    font-size: 14px;
    margin: 4px;
  }
  .flavor-pills-component .flavor-pills-component-pill i {
    margin-left: 5px;
    cursor: pointer;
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
    watch: {
      /**
       * Watches value and updates selected.
       * @since 1.0.19
       */
      value() {
        this.selectedItems = this.value;
        this.setSelected();
        this.setSelectedTree();
      },
    },
    methods: {
      /**
       * remove the node passed as a param and remove all its parents
       * if there are no other siblings
       * @param {object} node
       * @since 1.0.19
       */
      removePath(node) {
        if (
          node.parent_id
          && !this.selected.find(x => Number(x.parent_id) === Number(node.parent_id)
          && x.ID !== node.ID)
        ) {
          this.removePath(this.selected.find(x => x.ID === Number(node.parent_id)));
        }
        this.removeNode(node);
      },
      /**
       * makes the necessary steps to update pills after clicking on a pill's 'x' button.
       * @param {object} node
       * @since 1.0.19
       */
      handleClick(node) {
        this.removePath(node);
        this.setSelectedTree();
        this.$emit('input', this.selectedNodes());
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
