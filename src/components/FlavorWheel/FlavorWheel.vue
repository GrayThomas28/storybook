<template>
  <div class="flavor-wheel-component-wrapper" :style="containerStyle">
    <div
      id="container"
      :class="`flavor-wheel-component-container ${disabled ? 'flavor-wheel-component-disabled' : ''}`"
      :style="containerStyle"
      >
      <sunburst
        id="flavor-wheel"
        class="flavor-wheel"
        :data="data"
        :showLabels="true"
        :centralCircleRelativeSize="10"
        :getCategoryForColor="getColorValue"
        :colorScale="colorScale"
        @clickNode="clickNode"
        @mouseOverNode="mouseOverNode"
        @mouseLeave="mouseLeave"
        @rootChanged="change"
        :style="containerStyle"
        v-if="data.children && data.children.length > 0"
        disableSort
      >
        <template slot-scope="{ on, actions }">
          <popUpOnHover v-bind="{ on, actions }"/>
        </template>
        <template slot="pop-up" slot-scope="{ data }">
          <div class="flavor-wheel-pop-up" v-if="data.level && data.level === 2">
            {{data.name}}
          </div>
        </template>
      </sunburst>
      <loader v-show="isLoading"/>
    </div>
  </div>

</template>

<style>
  .flavor-wheel-pop-up {
    background: #00000080;
    padding: 4px 5px 2px 5px;
    font-size: 10px;
    color: white;
    text-transform: uppercase;
  }
  .flavor-wheel-component-wrapper {
    display: block;
    width: 100%;
  }
  .flavor-wheel-component-container {
    margin: 0 auto;
    position: relative;
    width: 95%;
  	padding-bottom: 100%;
  	height: 0;
  }
  .flavor-wheel-component-disabled .flavor-wheel {
    cursor: auto;
  }
  .flavor-wheel {
    cursor: pointer;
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
    text-transform: uppercase;
  }
  .flavor-wheel svg .slice-1 text.node-info {
    font-size: 12px;
  }
  .flavor-wheel svg .slice-2 text.node-info {
    font-size: 7.5px;
  }
  .flavor-wheel svg .slice-3 text.node-info {
    font-size: 10px;
  }
  .flavor-wheel svg .slice-4 text.node-info {
    font-size: 12px;
    fill: black;
    font-weight: 600;
  }
  /* ROASTER THEME */
  .roaster-theme .flavor-wheel svg .slice-4 text.node-info {
    fill: white;
  }
  .roaster-theme .flavor-wheel path {
    stroke: #000;
  }
  /* RESPONSIVE MEDIA */
  @media (max-width: 850px) {
    .flavor-wheel-component-container {
      width: 90%;
    }
    .flavor-wheel svg .slice-1 text.node-info,
    .flavor-wheel svg .slice-4 text.node-info {
      font-size: 10px;
    }
    .flavor-wheel svg .slice-2 text.node-info{
      font-size: 7px;
    }
    .flavor-wheel svg .slice-3 text.node-info {
      font-size: 8px;
    }
  }
  @media (max-width: 650px) {
    .flavor-wheel-component-container {
      width: 80%;
    }
    .flavor-wheel svg .slice-1 text.node-info,
    .flavor-wheel svg .slice-4 text.node-info {
      font-size: 9px;
    }
    .flavor-wheel svg .slice-2 text.node-info {
      font-size: 6.5px;
    }
    .flavor-wheel svg .slice-3 text.node-info {
      font-size: 7px;
    }
  }
</style>

<script>
  import { sunburst, popUpOnHover } from 'bellwethercoffee-vue-d3-sunburst';
  import "bellwethercoffee-vue-d3-sunburst/dist/vue-d3-sunburst.css";
  import { Loader } from '../Loader';

  /**
   * FlavorWheel Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.1813
   */
  export default {
    name: 'flavor-wheel',
    components: {
      sunburst,
      loader: Loader,
      popUpOnHover,
    },
    props: {
      /**
       * Base url domain (can be changed to switch environments).
       * @since 1.0.15
       * @var {string}
       */
      apiUrl: {
        type: String,
        default: 'https://store.bellwethercoffee.com/',
      },
      /**
       * Endpoint
       * @since 1.0.15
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
        default: 0.45,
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
        default: false,
      },
      /**
       *
       * Allows click events.
       * @since 1.0.15
       * @var {String}
       */
      field: {
        type: String,
        default: 'id',
      },
      /**
       *
       * Roaster Theme.
       * @since 1.0.15
       * @var {boolean}
       */
      roasterTheme: {
        type: Boolean,
        default: false,
      },
      /**
       *
       * Sorting callback.
       * @since 1.0.15
       * @var {Function}
       */
      sort: {
        type: Function,
        default: (a,b) => a.priority - b.priority,
      },
    },
    data() {
      return {
        data: {name: 'base', children: []},
        nodeBackColor: this.roasterTheme ? '#00000000' : '#ffffff00',
        isLoading: true,
        nodes: [],
        hoverNodes: [],
        selected: [],
        selectedItems: this.value,
        currentNode: {},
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
       * @since 1.0.15
       */
      value() {
        this.selectedItems = this.value;
        this.setSelected();
        this.setUpWheel();
      },
    },
    methods: {
      /**
       * Function to get color value
       * @since 1.0.13
       * @return {string}
       */
      getColorValue(data) {
        return data.color;
      },
      /**
       * Function to return color value
       * @since 1.0.13
       * @return {object}
       */
      colorScale(color) {
        return color;
      },
      /**
       * parse nodes data that comes from api to use it within the component.
       * @since 1.0.15
       * @return {object}
       */
      parseNodes(node, path = []) {
        const {ID, children, name} = node;
        let currentPath = [...path, name];
        let nodeObj = {...node, nodeId: ID, children: null, level: path.length};
        nodeObj.id = [...currentPath].reverse().join('-');

        this.nodes.push(nodeObj);

        if (children && children.length >= 1) {
          nodeObj.children = [];
          children.forEach(child => {
             nodeObj.children.push(this.parseNodes(child, currentPath));
          });

          nodeObj.children = nodeObj.children.sort(this.sort);
        } else {

          if(path.length == 3) {
            nodeObj.children = [{...nodeObj, children: null, size :1, color: this.nodeBackColor}];
            nodeObj.name = '';
          }
          else nodeObj.size = 1.2;
        }

        return nodeObj;
      },
      /**
       * fetch data from api.
       * @since 1.0.15
       * @return {array}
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
       * get data from cache, session or api call, store data.
       * @since 1.0.15
       * @return {array}
       */
      async requestData() {
        // Check if we have the data already loaded on window
        if ( window.flavorWheelCache ) return window.flavorWheelCache;

        // Check if we have the data already loaded on session
        if ( window.sessionStorage && window.sessionStorage.getItem('flavorWheelDataV2')) {
            window.flavorWheelCache =  JSON.parse(window.sessionStorage.getItem('flavorWheelDataV2'));
            return window.flavorWheelCache;
        }
        // fetch data from api.
        const data = await this.fetchData();

        if (data && Object.keys(data).length >= 1) {
          window.sessionStorage.setItem('flavorWheelDataV2', JSON.stringify(data));
          window.flavorWheelCache = data;
        }

        return window.flavorWheelCache;
      },
      /**
       * parse data that comes from api.
       * @since 1.0.15
       * @return {object}
       */
      async requestParsedData() {
        const cuppingNotes = await this.requestData();

        let dataObj = {name: 'base', children: []};

        cuppingNotes.forEach(node => {
          dataObj.children.push(this.parseNodes(node, ['base']));
        });

        dataObj.children = dataObj.children.sort(this.sort);

        return dataObj;
      },
      /**
       * finds selected objects from props value and store it into internal data.
       * @since 1.0.15
       */
      pushSelected(callback) {
        this.selectedItems.forEach(selected => {
          let item = this.nodes.find(x => callback(x, selected));
          if (item) {
            this.selected.push(item);
          }
        });
      },
      /**
       * depending on field prop it transform elements to objects.
       * @since 1.0.15
       */
      setSelected() {
        this.selected = [];
        switch (this.field) {
          case 'id':
            this.pushSelected((x, selected) => x.nodeId === selected);
            break;
          case 'name':
            this.pushSelected((x, selected) => x.admin_name === selected);
            break;
          case 'slug':
            this.pushSelected((x, selected) => x.slug === selected);
            break;
          case 'object':
            this.pushSelected((x, selected) => x.nodeId === selected.ID);
            break;
          default:
            this.pushSelected((x, selected) => x.nodeId === selected);
            break;
        }
      },
      /**
       * sets highligthed nodes and set into data var.
       * @since 1.0.15
       */
      setUpWheel() {
        this.data = this.highlightNodes(this.data);
      },
      /**
       * set opacity and highligth to nodes througth colors recursively.
       * @since 1.0.15
       * @return {object}
       */
      highlightNodes(data) {
        let opacity;

        if (this.opacity >= 0 && this.opacity < 0.99) {
          opacity = String(this.opacity * 100);
        } else opacity = '';

        if (data.color) {
          data.color = data.color.slice(0,7);
          if (!this.selected.map(x => x.ID).includes(data.ID)) {
            if(this.hoverNodes.map(x => x.ID).includes(data.ID)) {
              data.color = data.color + 90;
            } else data.color = data.color + opacity;
          }
        }

        if (data && data.children && data.children.length > 0) {
          data.children.forEach((children, i) => {
            data.children[i] = this.highlightNodes(children);
          });
        }

        return data;
      },
      /**
       * selected nodes format and return formatted data.
       * @since 1.0.15
       * @return {array}
       */
      selectedNodes() {
        switch (this.field) {
          case 'id':
            return this.selected.map(node => node.nodeId);
          case 'name':
            return this.selected.map(node => node.admin_name);
          case 'slug':
            return this.selected.map(node => node.slug);
          case 'object':
            return this.selected;
          default:
            return this.selected.map(node => node.nodeId);
        }
      },
      /**
       * recursively removes nodes and its childrens.
       * @since 1.0.18
       */
      removeNodes(node) {
        this.selected = this.selected.filter(x => x.ID !== node.data.ID);

        if (node && node.children && node.children.length > 0) {
          node.children.forEach(children => this.removeNodes(children));
        }
      },
      /**
       * recursively adds nodes and its parents.
       * @since 1.0.15
       */
      pushNodes(node) {
        if (node && node.id !== 'base' && !this.selected.find(
          x => x.ID === node.data.ID
        )) {
          this.selected.push(node.data);
        }

        if (node.parent) this.pushNodes(node.parent);
      },
      /**
       * Handles a click node event. Emits event. return selected elements.
       * @since 1.0.15
       */
      clickNode(e) {
        if (!this.disabled) {
          if (this.selected.find(x => x.ID === e.node.data.ID)) {
            this.removeNodes(e.node);
          } else this.pushNodes(e.node);

          this.setUpWheel();
          this.$emit('input', this.selectedNodes());
        }
      },
      /**
       * Handles flavor wheel change event.
       * @since 1.0.15
       */
      change() {
        this.$emit('change');
      },
      /**
       * add a node to the hoverNodes array.
       * @since 1.0.18
       */
      pushHoverNode(node) {
        if(node) {
          this.hoverNodes.push(node.data);
          if(node.parent) this.pushHoverNode(node.parent);
        }
      },
      /**
       * hover current hover node and parents.
       * @since 1.0.18
       */
      mouseOverNode(node){
        this.hoverNodes = [];
        if(!this.disabled && node && node.node && node.node.data && node.node.data.ID && this.currentNode.ID !== node.node.data.ID) {
          this.pushHoverNode(node.node)
          this.currentNode = node.node.data;
          this.setUpWheel();
        }
      },
      /**
       * clean hover nodes.
       * @since 1.0.18
       */
      mouseLeave(node){
        if(this.hoverNodes.length > 0 && !this.disabled) {
          this.hoverNodes = [];
          this.setUpWheel();
        }
      },
    },
    created() {
      this.$emit('loaded');
    },
    async mounted() {
      this.$emit('rendered');
      this.data = await this.requestParsedData();
      this.setSelected();
      this.setUpWheel();
      this.isLoading = false;
      this.$emit('ready');
    },
  };
</script>
