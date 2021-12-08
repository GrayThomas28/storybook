<template>
  <div v-if="hasMeasurements" class="roast-log-graph flex align-start">
    <ul class="temp-y-axis flex flex-column-reverse">
      <li v-for="(temp, index) in tempYAxis"
        :ref="'yAxis' + index"
        :key="temp"
        class="temp-y-axis-ref"
        v-html="$options.filters.degrees(temp)"
      ></li>
    </ul>

    <div class="canvas-container">
      <div id="canvas" class="canvas bg-light">
        <div class="canvas-grid">
          <ul class="flex grid-x-axis">
            <li v-for="time in timeXAxis"
              :key="time"
              class="border-soft border-left"
            >
            </li>
          </ul>
          <ul class="grid-y-axis">
            <li v-for="temp in tempYAxis"
              :key="temp"
              class="border-soft border-bottom"
            ></li>
            <li class="border-soft border-bottom"></li>
          </ul>
        </div>
        <svg id="chart" class="chart">
          <polyline
            class="border-primary"
            fill="none"
            :points="getCurvePoints"
          />
        </svg>
      </div>
      <ul class="time-x-axis flex align-self-stretch">
        <li
          v-for="time in timeXAxis"
          :key="time"
          class="time-x-axis-ref"
          v-html="time"
        ></li>
      </ul>
    </div>

    <ul class="rise-y-axis flex flex-column-reverse color-critical">
      <li
        v-for="rise in riseYAxis"
        :key="rise"
        class="rise-y-axis-ref flex justify-content-end"
        v-html="$options.filters.degrees(rise)"
      ></li>
    </ul>
  </div>
</template>

<style>
  .roast-log-graph {
    height: auto !important;
    overflow-x: scroll;
  }
  /* Temp (left) + rise (right) axis */
  .roast-log-graph .temp-y-axis,
  .roast-log-graph .rise-y-axis {
    flex: 0 0 45px;
    width: 45px;
    font-weight: 600;
  }
  .roast-log-graph .temp-y-axis-ref,
  .roast-log-graph .rise-y-axis-ref {
    display: flex;
    align-items: flex-end;
    flex: 0 0 50px;
    height: 50px;
    font-size: 13px;
    line-height: 0;
  }
  /* Canvas */
  .roast-log-graph .canvas-container {
    width: 100%;
    overflow-x: scroll;
  }
  .roast-log-graph .canvas {
    position: relative;
    flex-direction: column;
    flex: 1 1 auto;
    width: 100%;
    height: 500px;
  }
  /* Grid */
  .roast-log-graph .canvas-grid {
    position: relative;
    width: 100%;
    height: 100%;
    flex: 1 1 100%;
  }
  .roast-log-graph .grid-x-axis,
  .roast-log-graph .grid-y-axis {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
  .roast-log-graph .grid-x-axis li {
    min-width: 60px;
    flex: 1 1 auto;
  }
  .roast-log-graph .grid-x-axis li:first-child {
    border: 0;
  }
  .roast-log-graph .grid-y-axis li {
    height: 50px;
  }
  /* Chart */
  .roast-log-graph .chart {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    max-width: 100%;
    height: 100%;
    transform: scaleY(-1);
  }
  .roast-log-graph .chart polyline {
    stroke-width: 4px;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  /* Time axis */
  .roast-log-graph .time-x-axis {
    padding: 1rem 0;
  }
  .roast-log-graph .time-x-axis-ref {
    min-width: 60px;
    flex: 1 1 auto;
    font-size: 13px;
    color: #616161;
  }
</style>

<script>
  import RiseRate from './../../classes/RoastLogRiseRate';
  import Slope from './../../classes/RoastLogSlope';
  /**
   * Roast log graph component.
   * 
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.15
   */
  export default {
    name: 'roast-log-graph',
    props: {
      /**
       * Roast log record to display.
       * @since 1.0.15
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
       * Time values to show on X axis, below the graph.
       * @since 1.0.15
       * @var {array}
       */
      timeXAxis: {
        type: Array,
        default() {
          return [
            '00:00',
            '01:00',
            '02:00',
            '03:00',
            '04:00',
            '05:00',
            '06:00',
          ];
        },
      },
      /**
       * Temp values to show on Y axis, left side of the graph.
       * @since 1.0.15
       * @var {array}
       */
      tempYAxis: {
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
       * @since 1.0.15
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
       * Returns flag indicating if the roast log has measurements
       * that can be used to generate the graph.
       * @since 1.0.15
       * 
       * @return {bool}
       */
      hasMeasurements() {
        return this.roastLog && this.roastLog.measurements ? true : false;
      },
      /**
       * Return curve points for svg polyline
       * @since 1.0.15
       */
      getCurvePoints() {
        const measurements = this.roastLog.measurements;
        const canvas = document.getElementById('canvas');
        const chart = document.getElementById('chart');
        let curvePoints = [];

        if ( document.getElementById('chart') ) {
          const chartWidth = chart.clientWidth;
          const timeAxisInSeconds = this.timeXAxis.length * 60;
          let pixelPerSecond = 1;

          // If chartWidth > timeAxisInSeconds calculate how many pixels
          // represent 1 second on the time axis else set chartWidth equal
          // to timeAxisInSeconds to allow scrolling of chart
          if ( chartWidth >= timeAxisInSeconds ) {
            pixelPerSecond = chartWidth / timeAxisInSeconds;
          } else {
            canvas.style.width = timeAxisInSeconds + 'px';
          }

          Object.keys(measurements).forEach(e => {
            curvePoints.push(`${pixelPerSecond * measurements[e].time}, ${Math.round(measurements[e].temp)}`);
          });
        }

        return curvePoints;
      },
      /**
       * Returns flag indicating if the roast log has measurements
       * that can be used to generate the graph.
       * @since 1.0.15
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
       * @since 1.0.15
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
    mounted() {
      if (this.hasMeasurements) {
        this.riseRate = new RiseRate(this.measurements);
        this.measurements = this.riseRate.measurements;
        this.slope = new Slope(this.measurements);
        this.measurements = this.slope.measurements;
      }
    },
  };
</script>