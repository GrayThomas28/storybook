<template>
  <div id="container" class="container" :style="containerStyle">
    <sunburst
      id="flavor-wheel"
      class="flavor-wheel"
      :data="data"
      :showLabels="true"
      :centralCircleRelativeSize="10"
      :highlightOpacity=".3"
      :getCategoryForColor="getColorValue"
      :colorScale="colorScale"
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
        data: this.cuppingNotes,
      };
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
    },
  };
</script>
