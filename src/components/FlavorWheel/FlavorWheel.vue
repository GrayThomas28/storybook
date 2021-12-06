<template>
  <div id="container" class="container" :style="containerStyle">
    <sunburst
      id="flavor-wheel"
      class="flavor-wheel"
      :data="data"
      :showLabels="true"
      :centralCircleRelativeSize="10"
      :highlightOpacity="0.5"
      :getCategoryForColor="getColorValue"
      :colorScale="colorScale"
      @clickNode="clickNode"
    >
      <template slot-scope="{ on, actions }">
        <highlightOnHover v-bind="{ on, actions }" />
      </template>
    </sunburst>
  </div>
</template>

<style>
  .container {
    margin: 0 auto;
  }
  .flavor-wheel path {
    stroke: #fff;
    stroke-width: 2px;
  }
  .flavor-wheel text {
    fill: #fff;
  }
</style>

<script>
  import {
    highlightOnHover,
    sunburst,
  } from 'vue-d3-sunburst';
  import "vue-d3-sunburst/dist/vue-d3-sunburst.css";

  /**
   * FlavorWheel Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.13
   */
  export default {
    name: 'flavor-wheel',
    components: {
      highlightOnHover,
      sunburst,
    },
    props: {
      /**
       * Array of cupping notes.
       * @since 1.0.13
       * @var {array}
       */
      cuppingNotes: {
        type: Object,
        required: true,
        default() {
          return {}
        },
      },
      /**
       * Container height.
       * @since 1.0.13
       * @var {string}
       */
      height: {
        type: String,
        default: '80rem',
      },
      /**
       *
       * Container width.
       * @since 1.0.13
       * @var {string}
       */
      width: {
        type: String,
        default: '80rem',
      },
      /**
       *
       * Opacity on highligth range from 0 to 0.99.
       * @since 1.0.13
       * @var {float}
       */
      opacity: {
        type: Number,
        default: 0.5,
      },
      /**
       *
       * initial highligthed nodes. not reactive. array[string].
       * @since 1.0.13
       * @var {array}
       */
      initial: {
        type: Array,
        default() {
          return [];
        },
      },
      /**
       *
       * Allows click events.
       * @since 1.0.13
       * @var {boolean}
       */
      disabled: {
        type: Boolean,
        default: true,
      },
    },
    computed: {
      /**
       * Container style.
       * @since 1.0.13
       * @return {object}
       */
      containerStyle() {
        return {
          width: this.width,
          height: this.height,
        };
      },
    },
    data() {
      return {
        data: [],
        selected: [],
        selectedNames: [],
      };
    },
    created(){
      this.setUpWheel();
      let nodes = [];
      this.initial.forEach(item => {
        let path = item.split('-').reverse();
        path.shift();
        let node = this.findNode(this.data, path);
        if(node) this.selected.push(node);
      });
      this.cleanSelectedNames();
      this.setUpWheel();
    },
    methods: {
      /**
       * Function to get color value
       * @since 1.0.13
       */
      getColorValue(data) {
        return data.color;
      },
      /**
       * Function to return color value
       * @since 1.0.13
       */
      colorScale(color) {
        return color;
      },
      /**
       * find a node. given a path, pushes a parent to the node.
       * @var {array} path
       * @since 1.0.13
       */
      findNode(node, path, parent = false){
        node.parent = parent;
        if(path.length === 0) return node;

        let firstElement = path.shift();

        if(node.children){
          let child = node.children.find(x => x.name === firstElement);
          if(child) return this.findNode(child, path, node);
        }

        return false;
      },
      /**
       * makes a copy of an object from cuppingNotes prop,
       * sets highligthed nodes and set into data var.
       * @since 1.0.13
       */
      setUpWheel(){
        let data = JSON.parse(JSON.stringify(this.cuppingNotes));
        this.data = this.highlightNodes(data);
      },
      /**
       * set opacity and highligth to nodes througth colors recursively.
       * @since 1.0.13
       */
      highlightNodes(data, path = []){
        let currentPath = [...path, data.name];
        data.id = [...currentPath].reverse().join('-');
        let opacity;

        if(this.opacity >= 0 && this.opacity < 0.99){
          opacity = String(this.opacity * 100);
        } else opacity = '';

        if(data.color && !this.selectedNames.includes(data.id)) {
          data.color = data.color + opacity;
        }

        if(data.children?.length > 0) {
          data.children.forEach(children => {
            children = this.highlightNodes(children, currentPath);
          });
        }

        return data;
      },
      /**
       * flush selectedNames and fill it again with names on nodes at selected.
       * @since 1.0.13
       */
      cleanSelectedNames(){
        this.selectedNames = [];
        this.selected.forEach(node => {
          this.pushSelectedNames(node);
        });
      },
      /**
       * recursion to push all names on a node path into selectedNames.
       * @since 1.0.13
       */
      pushSelectedNames(node){
        this.selectedNames.push(node.id);
        if(node.parent) this.pushSelectedNames(node.parent)
      },
      /**
       * Handles a click node event. Emits event. return selected elements.
       * @since 1.0.13
       */
      clickNode(e) {
        if(!this.disabled) {
          if(this.selected.find(x => x.id === e.node.id)){
            this.selected = this.selected.filter(x => x.id !== e.node.id);
          } else this.selected.push(e.node);
          this.cleanSelectedNames();
          this.setUpWheel();
          this.$emit('clickNode', this.selected);
        }
      },
    },
  };
</script>
