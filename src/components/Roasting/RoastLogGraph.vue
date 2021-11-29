<template>
  <div v-if="hasMeasurements" class="roast-log-graph">
    <div class="graph-y-axis flex justify-between align-center" :style="graphStyle">
      <div ref="yAxis" class="temp-y-axis flex direction-column flex-column-reverse align-self-stretch justify-content-between">
        <span ref="yAxisDummy1" class="temp-y-axis-ref temp-y-axis-dummy">&nbsp;</span>
        <span
          v-for="(temp, index) in tempYAxix"
          :ref="'yAxis' + index"
          :key="temp"
          class="temp-y-axis-ref flex align-center"
          v-html="$options.filters.degrees(temp)"
        ></span>
        <span ref="yAxisDummy2" class="temp-y-axis-ref temp-y-axis-dummy">&nbsp;</span>
      </div>
      <section ref="canvas" class="canvas align-self-stretch"></section>
      <div class="rise-y-axis flex direction-column flex-column-reverse color-critical align-self-stretch justify-content-between">
        <span class="rise-y-axis-ref rise-y-axis-dummy">&nbsp;</span>
        <span
          v-for="rise in riseYAxis"
          :key="rise"
          class="rise-y-axis-ref flex align-center justify-content-end"
          v-html="$options.filters.degrees(rise)"
        ></span>
        <span class="rise-y-axis-ref rise-y-axis-dummy">&nbsp;</span>
      </div>
    </div>
    <!--<pre>{{measurements}}</pre> -->
  </div>
</template>

<style>
  .roast-log-graph .graph-y-axis {
    width: 100%;
  }
  .roast-log-graph .temp-y-axis,
  .roast-log-graph .rise-y-axis {
    width: 45px;
    font-weight: 600;
  }
  .roast-log-graph .temp-y-axis-ref,
  .roast-log-graph .rise-y-axis-ref {
    line-height: 30px;
  }
  .roast-log-graph .canvas {
    width: calc(100% - 90px);
    background-color: #eeeeee;
  }
</style>

<script>
  import RiseRate from './../../classes/RoastLogRiseRate';
  import Slope from './../../classes/RoastLogSlope';
  /**
   * Roast log graph component.
   * 
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.13
   */
  export default {
    name: 'roast-log-graph',
    props: {
      /**
       * Roast log record to display.
       * @since 1.0.13
       * @var {object}
       */
      roastLog: {
        required: true,
        type: Object,
        default() {
          return {};
        },
      },
      /**
       * Graph max height (Only affects canvas and Y axis).
       * @since 1.0.13
       * @var {number}
       */
      maxHeight: {
        type: Number,
        default: 350,
      },
      /**
       * Temp values to show on Y axis, left side of the graph.
       * @since 1.0.13
       * @var {array}
       */
      tempYAxix: {
        type: Array,
        default() {
          return [
            100,
            150,
            200,
            250,
            300,
            350,
            400,
            450,
          ];
        },
      },
      /**
       * Rate rise (temp rise changes) to show on Y Axis, left side of the graph.
       * @since 1.0.13
       * @var {array}
       */
      riseYAxis: {
        type: Array,
        default() {
          return [
            0,
            5,
            10,
            15,
            20,
            25,
            30,
            35,
          ];
        },
      },
    },
    data() {
      return {
        riseRate: undefined,
        slope: undefined,
        canvasContext: undefined,
      };
    },
    computed: {
      /**
       * Returns graph CSS classes.
       * @since 1.0.13
       * 
       * @return {object}
       */
      graphStyle() {
        return {
          maxHeight: this.maxHeight + 'px',
        };
      },
      /**
       * Returns flag indicating if the roast log has measurements
       * that can be used to generate the graph.
       * @since 1.0.13
       * 
       * @return {bool}
       */
      hasMeasurements() {
        return this.roastLog && this.roastLog.measurements ? true : false;
      },
      /**
       * Returns flag indicating if the roast log has measurements
       * that can be used to generate the graph.
       * @since 1.0.13
       * 
       * @return {object}
       */
      measurements: {
        get() {
          return this.hasMeasurements && typeof this.roastLog.measurements === 'string'
            ? JSON.parse( this.roastLog.measurements )
            : this.roastLog.measurements;
        },
        set(value) {
          this.roastLog.measurements = value;
        },
      },
    },
    filters: {
      /**
       * Returns value with the degree symbol.
       * @since 1.0.13
       * 
       * @param {mixed} value
       * 
       * @return {string}
       */
      degrees(value) {
        if (value === undefined)
          return '';
        return value + '&deg;';
      },
    },
    methods: {
      /**
       * Draws graph inside canvas.
       * @since 1.0.13
       */
      draw() {
        this.$refs.canvas.innerHTML = '';
        /*
        if (this.$refs.canvas.getContext === undefined)
          return;
        // Clear canvas
        this.canvasContext = this.$refs.canvas.getContext('2d');
        this.canvasContext.clearRect(
          0,
          0,
          this.$refs.canvas.width,
          this.$refs.canvas.height
        );
        // Draw grid
        this.drawGrid();
        */
      },
      /**
       * Draws grid on canvas.
       * @since 1.0.13
       */
      drawGrid() {
        /*
        if (this.canvasContext === undefined)
          return;
        // Dummies first
        console.log(this.$refs.yAxisDummy1.getBoundingClientRect().y);

        this.drawLine(
          [0,10],
          [this.$refs.canvas.width, 10],
          'black',
          0.2
        );
        this.drawLine(
          [0,this.$refs.yAxisDummy1.getBoundingClientRect().y],
          [this.$refs.canvas.width, this.$refs.yAxisDummy1.getBoundingClientRect().y],
          'black',
          1
        );
        */
      },
      drawLine(startPosition, endPosition, stroke, width) {
        /*
        if (stroke)
          this.canvasContext.strokeStyle = stroke;
        if (stroke)
          this.canvasContext.lineWidth = width;
        this.canvasContext.beginPath();
        this.canvasContext.moveTo(...startPosition);
        this.canvasContext.lineTo(...endPosition);
        this.canvasContext.stroke();
        */
      },
    },
    mounted() {
      if (this.hasMeasurements) {
        this.riseRate = new RiseRate(this.measurements);
        this.measurements = this.riseRate.measurements;
        this.slope = new Slope(this.measurements);
        this.measurements = this.slope.measurements;
      }
      this.draw();
      window.resize = this.draw;
    },
  };
</script>