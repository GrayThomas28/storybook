<template>
  <div class="wrapper" :style="containerStyle">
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
        @rootChanged="change"
        :style="containerStyle"
        v-if="data.children && data.children.length > 0"
      >
        <template slot-scope="{ on, actions }">
          <highlightOnHover v-bind="{ on, actions }" />
        </template>
      </sunburst>
      <loader v-show="isLoading"/>
    </div>
  </div>

</template>

<style>
  .wrapper {
    display: block;
    width: 100%;
  }
  .container {
    margin: 0 auto;
    position: relative;
    width: 100%;
  	padding-bottom: 100%;
  	height: 0;
  }
  .flavor-wheel {
    position: absolute;
  	top: 0;
  	left: 0;
  	width: 100%;
  	height: 100%;
  }
  .flavor-wheel path {
    stroke: #fff;
    stroke-width: 2px;
  }
  .flavor-wheel text {
    fill: #fff;
  }
  .flavor-wheel svg .slice-1 text.node-info,
  .flavor-wheel svg .slice-2 text.node-info {
    font-size: 14px;
  }
  .flavor-wheel svg .slice-3 text.node-info {
    font-size: 12px;
  }
  @media (max-width: 750px) {
    .flavor-wheel svg .slice-1 text.node-info,
    .flavor-wheel svg .slice-2 text.node-info {
      font-size: 12px;
    }
    .flavor-wheel svg .slice-3 text.node-info {
      font-size: 10px;
    }
  }
  @media (max-width: 550px) {
    .flavor-wheel svg .slice-1 text.node-info,
    .flavor-wheel svg .slice-2 text.node-info {
      font-size: 10px;
    }
    .flavor-wheel svg .slice-3 text.node-info {
      font-size: 8px;
    }
  }
</style>

<script>
  import {
    highlightOnHover,
    sunburst,
  } from 'vue-d3-sunburst';
  import "vue-d3-sunburst/dist/vue-d3-sunburst.css";
  import Loader from '../Loader';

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
      'loader': Loader,
    },
    props: {
      /**
       * Base url domain (can be changed to switch environments).
       * @since 1.0.14
       * @var {string}
       */
      apiUrl: {
        type: String,
        default: 'https://coderoastdev.wpengine.com/',
      },
      /**
       * Endpoint
       * @since 1.0.14
       * @var {string}
       */
      endpoint: {
        type: String,
        default: 'wp-json/bellwether/v2/cupping-notes',
      },
      /**
       * Container height.
       * @since 1.0.13
       * @var {string}
       */
      maxHeight: {
        type: String,
        default: '850px',
      },
      /**
       *
       * Container width.
       * @since 1.0.13
       * @var {string}
       */
      maxWidth: {
        type: String,
        default: '850px',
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
      value: {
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
      /**
       *
       * Allows click events.
       * @since 1.0.14
       * @var {String}
       */
      field: {
        type: String,
        default: 'id',
      },
    },
    data() {
      return {
        data: {name: 'base', children: []},
        isLoading: true,
        selected: [],
        selectedNames: [],
        selectedPaths: this.value,
        fields: ['id', 'name', 'slug', 'object'],
      };
    },
    computed: {
      /**
       * Container style.
       * @since 1.0.13
       * @return {object}
       */
      containerStyle() {
        return {
          maxWidth: this.maxWidth,
          maxHeight: this.maxHeight,
        };
      },
    },
    watch: {
      /**
       * Watches value and updates selected.
       * @since 1.0.14
       */
      value() {
        this.selectedPaths = this.value;
        this.setUpWheel();
      },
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
       * parse nodes data that comes from api to use it within the component.
       * @since 1.0.14
       */
      parseNodes(node, path = []){
        const {name, color, children} = node;
        let currentPath = [...path, name];
        let nodeObj = {name, color};
        nodeObj.id = [...currentPath].reverse().join('-');

        if(children && children.length >= 1) {
          nodeObj.children = [];
          children.forEach(child => {
             nodeObj.children.push(this.parseNodes(child, currentPath));
          });
        } else nodeObj.size = 1;
        return nodeObj;
      },
      /**
       * fetch data from api.
       * @since 1.0.14
       */
      async fetchData() {
        try {
          const response = await fetch( this.apiUrl + this.endpoint, {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json'
              },
          } );
          let data = await response.json();

          return data;
        } catch (e) {
          console.error( 'Flavor Wheel: Failed to request cupping notes from Beacon API.', e );
        }
      },
      /**
       * get data from cache, session or api call,
       * parse data.
       * @since 1.0.14
       */
      async requestData() {
        // Check if we have the data already loaded on window
        if ( window.flavorWheelCache ) return window.flavorWheelCache;

        // Check if we have the data already loaded on session
        if ( window.sessionStorage && window.sessionStorage.getItem('flavorWheelData')) {
            window.flavorWheelCache =  JSON.parse(window.sessionStorage.getItem('flavorWheelData'));
            return window.flavorWheelCache;
        }
        // fetch data from api.
        const data = await this.fetchData();

        if(data && Object.keys(data).length >= 1) {
          let dataObj = {name: 'base', children: []};

          data.forEach(node => {
            dataObj.children.push(this.parseNodes(node, ['base']));
          });

          window.sessionStorage.setItem('flavorWheelData', JSON.stringify(dataObj));
          window.flavorWheelCache = dataObj;
        }

        return window.flavorWheelCache;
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
       * @since 1.0.14
       */
      setUpWheel(){
        this.selected = [];
        this.selectedPaths.forEach(item => {
          let path = item.split('-').reverse();
          path.shift();

          let node = this.findNode(this.data, path);
          if(node) this.selected.push(node);
        });

        this.cleanSelectedNames();
        this.data = this.highlightNodes(this.data);
      },
      /**
       * set opacity and highligth to nodes througth colors recursively.
       * @since 1.0.14
       */
      highlightNodes(data){
        let opacity;

        if(this.opacity >= 0 && this.opacity < 0.99){
          opacity = String(this.opacity * 100);
        } else opacity = '';

        if(data.color){
          data.color = data.color.slice(0,7);
          if(!this.selectedNames.includes(data.id)) {
            data.color = data.color + opacity;
          }
        }

        if(data?.children?.length > 0) {
          data.children.forEach((children, i) => {
            data.children[i] = this.highlightNodes(children);
          });
        }

        return data;
      },
      /**
       * flush selectedNames and fill it again with names on nodes at selected.
       * @since 1.0.14
       */
      cleanSelectedNames(){
        this.selectedNames = [];
        this.selectedPaths.forEach(path => {
          let pathParts = path.split('-');
          while(pathParts.length > 0){
            this.selectedNames.push(pathParts.join('-'));
            pathParts.shift();
          }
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
       * @since 1.0.14
       */
      clickNode(e) {
        if(!this.disabled) {
          if(this.selected.find(x => x.id === e.node.id)){
            this.selected = this.selected.filter(x => x.id !== e.node.id);
            this.selectedPaths = this.selectedPaths.filter(x => x !== e.node.id);
          } else {
            this.selected.push(e.node);
            this.selectedPaths.push(e.node.data.id);
          }
          this.setUpWheel();
          this.$emit('input', this.selectedPaths);
        }
      },
      /**
       * Handles flavor wheel change event.
       * @since 1.0.14
       */
      change(){
        this.$emit('change');
      }
    },
    created(){
      this.$emit('loaded');
    },
    async mounted(){
      this.data = await this.requestData();
      this.setUpWheel();
      this.$emit('ready');
      this.isLoading = false;
      this.$emit('rendered');
    },
  };
</script>
