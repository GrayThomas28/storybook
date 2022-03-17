<template>
  <div v-if="this.roastLog" id="container" class="roast-log-graph-container">
    <ul class="time-x-axis time-x-axis-landscape flex align-self-stretch">
      <li class="ref-start">00:00</li>
      <li v-for="time in this.timeXAxisInMinutes" :key="time" class="time-x-axis-ref">
        <span>{{Math.floor(time).toString().padStart(2,'0') + ':00'}}</span>
      </li>
    </ul>

    <div class="roast-log-graph flex align-start">
      <ul class="temp-y-axis flex flex-column-reverse">
        <li v-for="(temp, index) in tempYAxis"
          :ref="'yAxis' + index"
          :key="temp"
          class="temp-y-axis-ref"
          v-html="$options.filters.degrees(temp)"
        ></li>
      </ul>

      <div class="canvas-container" ref="canvasContainer">
        <div
          id="canvas"
          ref="canvasRef"
          class="canvas bg-light"
          @mousemove="onMouseMove"
          @mouseleave="onMouseLeave"
          :style="canvasStyle"
        >
          <div class="canvas-grid">
            <ul class="flex grid-x-axis">
              <li v-for="time in this.timeXAxisInMinutes"
                :key="time"
                class="border-soft border-left"
              />
              <li v-for="time in this.timeXAxisInMinutes"
                :key="time + '-30'"
                class="border-soft border-left"
              />
            </ul>
            <ul class="grid-y-axis">
              <li v-for="temp in tempYAxis"
                :key="temp"
                class="border-soft border-bottom"
              />
              <li class="border-soft border-bottom" />
            </ul>
          </div>
          <svg id="chart" ref="chart" class="chart">
            <polyline
              v-if="showGraphRoR && showRoR"
              id="graph-ror"
              class="border-critical"
              fill="none"
              :points="this.pointsRor"
            />
            <polyline
              v-if="showGraphDrum && showDrum"
              id="graph-drum"
              class="border-tertiary"
              fill="none"
              :points="this.pointsDrum"
            />
            <polyline
              v-if="showGraphRef && showRef"
              id="graph-ref"
              class="border-primary"
              fill="none"
              :points="this.pointsRef"
            />
            <polyline
              v-if="showGraphBean && showBean"
              id="graph-bean"
              class="border-alternative"
              fill="none"
              :points="this.pointsBean"
            />
          </svg>
        </div>
        <ul class="time-x-axis flex align-self-stretch">
          <li class="ref-start">00:00</li>
          <li v-for="time in this.timeXAxisInMinutes" :key="time" class="time-x-axis-ref">
            <span>{{Math.floor(time).toString().padStart(2,'0') + ':00'}}</span>
          </li>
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
      <div
        v-if="showHover"
        id="hover-axis"
        class="flex direction-column align-center justify-space-between hover-axis"
      >
        <ul class="flex flex-wrap current-temperature" ref="currentTemperatureRef">
          <li v-if="showGraphBean && showTempBean && showBean" class="flex align-center">
            <span class="graph-type inline-block bg-alternative"></span>
            <small><strong>{{Math.round(this.tempBean)}}° (Bean)</strong></small>
          </li>
          <li v-if="showGraphDrum && showTempDrum && showDrum" class="flex align-center">
            <span class="graph-type inline-block bg-tertiary"></span>
            <small><strong>{{Math.round(this.tempDrum)}}° (Drum)</strong></small>
          </li>
          <li v-if="showGraphRef && showTempRef && showRef" class="flex align-center">
            <span class="graph-type inline-block bg-primary"></span>
            <small><strong>{{Math.round(this.tempRef)}}° (Ref)</strong></small>
          </li>
          <li v-if="showGraphRoR && showTempRoR && showRoR" class="flex align-center">
            <span class="graph-type inline-block bg-critical"></span>
            <small><strong>{{Math.round(this.tempRoR)}}° (RoR)</strong></small>
          </li>
        </ul>
        <button class="current-time">
          <small><strong>{{this.roastTime}}</strong></small>
        </button>
      </div>
    </div>

    <div class="toggle-graphs flex justify-space-between" v-if="showToggles">
      <button
        class="inline-flex align-center border-strong"
        :class="showGraphBean ? ' bg-light border-primary' : ' border-secondary'"
        @click="toggleShowGraph('showGraphBean')"
        :disabled="!showGraphRef && !showGraphDrum && !showGraphRoR ? true : false"
      >
        <span class="graph-type inline-block bg-alternative"></span>
        <small><strong>Bean probe</strong></small>
      </button>
      <button
        class="inline-flex align-center border-strong"
        :class="showGraphRef ? ' bg-light border-primary' : ' border-secondary'"
        @click="toggleShowGraph('showGraphRef')"
        :disabled="!showGraphBean && !showGraphDrum && !showGraphRoR ? true : false"
      >
        <span class="graph-type inline-block bg-primary"></span>
        <small><strong>Reference temp</strong></small>
      </button>
      <button
        class="inline-flex align-center border-strong"
        :class="showGraphDrum ? ' bg-light border-primary' : ' border-secondary'"
        @click="toggleShowGraph('showGraphDrum')"
        :disabled="!showGraphBean && !showGraphRef && !showGraphRoR ? true : false"
      >
        <span class="graph-type inline-block bg-tertiary"></span>
        <small><strong>Drum temp</strong></small>
      </button>
      <button
        class="inline-flex align-center border-strong"
        :class="showGraphRoR ? ' bg-light border-primary' : ' border-secondary'"
        @click="toggleShowGraph('showGraphRoR')"
        :disabled="!showGraphBean && !showGraphRef && !showGraphDrum ? true : false"
      >
        <span class="graph-type inline-block bg-critical"></span>
        <small><strong>Rate of rise</strong></small>
      </button>
    </div>

    <button class="flex align-center justify-center landscape-view">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 539 536">
        <path d="M243.8,4.5H51.2c-11.6,0-22.7,4.6-30.9,12.8C12.1,25.5,7.5,36.6,7.5,48.2v437.5c0,11.6,4.6,22.7,12.8,30.9 c8.2,8.2,19.3,12.8,30.9,12.8h192.5c11.6,0,22.7-4.6,30.9-12.8c8.2-8.2,12.8-19.3,12.8-30.9V48.2c0-11.6-4.6-22.7-12.8-30.9 C266.5,9.1,255.4,4.5,243.8,4.5z M270,485.8c0,7-2.8,13.6-7.7,18.6c-4.9,4.9-11.6,7.7-18.6,7.7H51.3c-7,0-13.6-2.8-18.6-7.7 c-4.9-4.9-7.7-11.6-7.7-18.6V48.2c0-7,2.8-13.6,7.7-18.6c4.9-4.9,11.6-7.7,18.6-7.7h26.2v8.8c0,2.3,0.9,4.5,2.6,6.2 c1.6,1.6,3.9,2.6,6.2,2.6h122.5c2.3,0,4.5-0.9,6.2-2.6c1.6-1.6,2.6-3.9,2.6-6.2V22h26.2c7,0,13.6,2.8,18.6,7.7 c4.9,4.9,7.7,11.6,7.7,18.6V485.8z M532.5,293.2v192.5c0,11.6-4.6,22.7-12.8,30.9c-8.2,8.2-19.3,12.8-30.9,12.8H305 c-4.8,0-8.8-3.9-8.8-8.8s3.9-8.8,8.8-8.8h183.8c7,0,13.6-2.8,18.6-7.7s7.7-11.6,7.7-18.6v-26.2h-8.8c-2.3,0-4.5-0.9-6.2-2.6 c-1.6-1.6-2.6-3.9-2.6-6.2V328.2c0-4.8,3.9-8.8,8.8-8.8h8.8v-26.2c0-7-2.8-13.6-7.7-18.6c-4.9-4.9-11.6-7.7-18.6-7.7H322.5 c-4.8,0-8.8-3.9-8.8-8.8c0-4.8,3.9-8.8,8.8-8.8h166.2v0c11.6,0,22.7,4.6,30.9,12.8C527.9,270.5,532.5,281.6,532.5,293.2z M315.3,71.4c-2.9-3.9-2.1-9.4,1.8-12.2l35-26.2c3.9-2.9,9.4-2.1,12.2,1.8c2.9,3.9,2.1,9.3-1.8,12.2v0l-17.5,13.3 c32.9,5.5,63.7,20,89,41.8c25.3,21.8,44.1,50.1,54.4,81.9l8.9-15.2c2.5-4.2,7.9-5.6,12.1-3.1c4.1,2.6,5.4,7.9,3,12.1l-22.2,37.6 c-1.1,2.1-3,3.5-5.2,4h-2.3c-1.5,0-3.1-0.4-4.4-1.2l-37.6-22.2c-2.3-1-4-2.9-4.7-5.3c-0.8-2.4-0.5-4.9,0.8-7.1 c1.2-2.1,3.3-3.7,5.8-4.2c2.4-0.5,4.9,0,6.9,1.5l23.8,14c-8.5-30-25.4-57-48.6-77.8c-23.2-20.8-51.9-34.7-82.6-39.9l13.8,18.6 c2.9,3.9,2.1,9.4-1.8,12.2c-1.5,1.1-3.4,1.8-5.2,1.8c-2.7,0-5.3-1.3-7-3.5L315.3,71.4z"/>
      </svg>
      Rotate to view in landscape
    </button>
  </div>
</template>

<style>
  .roast-log-graph {
    position: relative;
    height: auto !important;
    overflow: hidden;
    padding: 26px 0 0 0;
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
    overflow-x: auto;
  }

  .roast-log-graph .canvas {
    position: relative;
    flex-direction: column;
    flex: 1 1 auto;
    width: 100%;
    height: 500px;
    overflow: hidden;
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
    stroke-width: 2px;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .roast-log-graph .chart polyline#graph-ref {
    stroke-width: 4px;
  }
  /* Graph Type */
  .graph-type {
    width: 12px;
    height: 2px;
    margin: 0 8px 0 0;
    border-radius: 20px;
  }
  /* Hover Axis */
  .hover-axis {
    z-index: 1;
    position: absolute;
    top: 0;
    left: 0;
    width: 230px;
    height: 555px;
    transform: translate(-50%, 0);
    pointer-events: none;
  }
  @media only screen and (max-width: 700px) {
    .hover-axis {
      display: none;
    }
  }
  .hover-axis:before {
    position: absolute;
    top: 0;
    left: calc(50% - 2px);
    width: 3px;
    height: 100%;
    content: '';
    background-image: linear-gradient(to bottom, #ccc 0%, #BDBDBD 50%, transparent 50%);
    background-size: 1px 10px;
  }
  .hover-axis .current-temperature,
  .hover-axis .current-time  {
    position: relative;
    background-color: #E0E0E0;
  }
  .hover-axis .current-temperature {
    padding: 3px 10px 2px;
    width: 100%;
  }
  .hover-axis .current-temperature li {
    width: 105px;
    padding: 2px 0;
  }
  .hover-axis .current-time {
    line-height: 1;
    padding: 3px 22px 1px;
  }
  .roast-log-graph-container {
    width: 100%;
  }
  /* Time axis */
  .roast-log-graph-container .time-x-axis {
    position: relative;
    height: 40px;
    font-size: 13px;
    color: #616161;
    padding: 1rem 0;
  }
  .roast-log-graph-container .time-x-axis .ref-start {
    position: absolute;
  }
  .roast-log-graph-container .time-x-axis-ref {
    position: relative;
    min-width: 60px;
    flex: 1 1 auto;
  }
  .roast-log-graph-container .time-x-axis-ref span {
    position: absolute;
    right: -17px;
  }
  .roast-log-graph-container .time-x-axis-ref:last-child span {
    right: 0;
  }
  .roast-log-graph-container .time-x-axis-landscape {
    display: none;
    margin: 0 45px;
  }
  @media screen and (max-width: 900px) and (orientation: landscape) {
    .roast-log-graph-container .time-x-axis-landscape {
      display: flex;
    }
  }
  /* Toggle Graphs Buttons */
  .toggle-graphs {
    padding: 25px 45px;
  }
  .toggle-graphs button {
    padding: 7.5px 11.5px;
  }
  .toggle-graphs button:disabled {
    opacity: .3;
  }
  @media only screen and (max-width: 500px) {
    .toggle-graphs {
      display: none;
    }
  }
  @media only screen and (max-width: 700px) {
    .toggle-graphs {
      flex-wrap: wrap;
    }
    .toggle-graphs button {
      width: 45%;
      margin: 10px 0;
    }
  }
  .landscape-view {
    display: none;
    margin: 2rem auto 0;
  }
  .landscape-view svg {
    margin: 0 1rem 0 0;
  }
  @media screen and (max-width: 500px) and (orientation: portrait) {
    .landscape-view {
      display: flex;
    }
  }
</style>

<script>
  import {
    RoastReference,
    RoastRiseRate as RiseRate,
    RoastSlope as Slope } from './../../classes';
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
      /**
       *
       * Container canvas min width.
       * @since 1.0.18
       * @var {string}
       */
      minWidth: {
        type: [String,Number],
        default: 780,
      },
      /**
       * When true it shows the toogle buttons.
       * @since 1.0.19
       * @var {boolean}
       */
      showToggles: {
        type: Boolean,
        default: true,
      },
      /**
       * When true it shows the Bean curve.
       * @since 1.0.19
       * @var {boolean}
       */
      showBean: {
        type: Boolean,
        default: true,
      },
      /**
       * When true it shows the Drum curve.
       * @since 1.0.19
       * @var {boolean}
       */
      showDrum: {
        type: Boolean,
        default: true,
      },
      /**
       * When true it shows the Ref curve.
       * @since 1.0.19
       * @var {boolean}
       */
      showRef: {
        type: Boolean,
        default: true,
      },
      /**
       * When true it shows the RoR curve.
       * @since 1.0.19
       * @var {boolean}
       */
      showRoR: {
        type: Boolean,
        default: true,
      },
    },
    data() {
      return {
        /**
         * Log measurements with calculated data.
         * @since 1.0.19
         * @var {array}
         */
        measurements : [],
        calculatedReference: undefined,
        canvasContext: undefined,
        riseRate: undefined,
        roastTime: 0,
        pixelPerSecond: 1,
        slope: undefined,
        reference: undefined,

        pointsBean: [],
        pointsDrum: [],
        pointsRef: [],
        pointsRor: [],

        showGraphBean: true,
        showGraphDrum: true,
        showGraphRef: true,
        showGraphRoR: true,
        showHover: false,

        showTempBean: true,
        showTempDrum: true,
        showTempRef: true,
        showTempRoR: true,

        tempBean: undefined,
        tempDrum: undefined,
        tempRef: undefined,
        tempRoR: undefined,

        resizeId: '',
        /**
         *
         * Container canvas width. will be updated depending on data.
         * @since 1.0.19
         * @var {number}|{null}
         */
        canvasWidth: null,
        /**
         *
         * Last canvas width. it's a helper to know that width change after render updates.
         * @since 1.0.19
         * @var {number}|{null}
         */
        lastCanvasWidth: null,
      };
    },
    computed: {
      /**
       * Container style.
       * @since 1.0.18
       * @return {object}
       */
      canvasStyle() {
        return {
          minWidth: this.minWidth+'px',
          ...(this.canvasWidth ? {width: this.canvasWidth+'px'} : {}),
        };
      },
      /**
       * Get minutes to show on X axis, below the graph.
       * @since 1.0.19
       * @return {number}
       */
      timeXAxisInMinutes() {
        return (
          this.measurements
          && this.measurements.at(-1)
          && this.measurements.at(-1).time
        ) ? Math.ceil(this.measurements.at(-1).time / 60) : 0;
      },
      /**
       * Represents the value of timeXAxisInMinutes in seconds.
       * @since 1.0.19
       * @return {number}
       */
      timeAxisInSeconds() {
        return this.timeXAxisInMinutes * 60;
      },
      /**
      * Returns the profile inside profile unencripted,
      * this contains data of the bean and the profile steps.
      * @since 1.0.19
      *
      * @return {object}|{undefined}
      */
      profileProfile() {
        if (!this.roastLog.profile) return undefined;
        return  typeof this.roastLog.profile.profile === 'string'
          ? JSON.parse(this.roastLog.profile.profile) : this.roastLog.profile.profile;
      },
      /**
      * Return profile of the steps unencripted.
      * this can be found here.
      * profile -> profile(encripted) -> profile(encripted).
      * it contains the steps as an array and preheat info.
      * @since 1.0.19
      *
      * @return {object}|{undefined}
      */
      profileProfileProfile() {
        if (!this.profileProfile.profile) return undefined;
        return (typeof this.profileProfile.profile === 'string')
          ? JSON.parse(this.profileProfile.profile) : this.profileProfile.profile;
      }
    },
    watch: {
      'roastLog.measurements': {
        handler(newValue) {
          this.parseMeasurements(newValue);
        }
      },
    },
    filters: {
      /**
       * Returns value with the degree symbol.
       * @since 1.0.15
       * @param {mixed} value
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
       * set measurements and set points on the graph.
       * @since 1.0.15
       */
      parseMeasurements() {
        this.measurements = typeof this.roastLog.measurements === 'string'
          ? JSON.parse(this.roastLog.measurements)
          : this.roastLog.measurements;
        this.riseRate = new RiseRate(this.measurements);
        this.measurements = this.riseRate.measurements;
        this.slope = new Slope(this.measurements);
        this.measurements = this.slope.measurements;
        if (this.profileProfileProfile && this.profileProfileProfile.steps) {
          this.reference = new RoastReference();
          this.calculatedReference = this.reference.normalizeSteps(this.profileProfileProfile.steps);
        }
        this.drawCanvas();
      },
      /**
       * Return graph points for each graph
       * @since 1.0.15
       */
      getGraphPoints() {
        let newPointsBean = [];
        let newPointsDrum = [];
        let newPointsRor = [];
        let newPointsRef = [];

        // If chartWidth > timeAxisInSeconds calculate how many pixels
        // represent 1 second on the time axis
        if ( this.$refs.chart && this.$refs.chart.clientWidth >= this.timeAxisInSeconds ) {
          this.pixelPerSecond = this.$refs.chart.clientWidth / this.timeAxisInSeconds;
        }

        Object.keys(this.measurements).forEach(e => {
          newPointsBean.push(`${this.pixelPerSecond * this.measurements[e].time}, ${Math.round(this.measurements[e].temp)}`);

          newPointsDrum.push(`${this.pixelPerSecond * this.measurements[e].time}, ${Math.round(this.measurements[e].skin)}`);

          newPointsRor.push(`${this.pixelPerSecond * this.measurements[e].time}, ${100 + Math.round(this.measurements[e].riseRate)}`);
        });

        if ( this.calculatedReference && this.calculatedReference.length )
          this.calculatedReference.forEach((step) => {
            newPointsRef.push(`${this.pixelPerSecond * step.time}, ${Math.round(step.temp)}`);
          });

        this.pointsBean = newPointsBean;
        this.pointsDrum = newPointsDrum;
        this.pointsRor = newPointsRor;
        this.pointsRef = newPointsRef;
      },
      /**
       * change the size of the canvas to match the window responsiveness.
       * @since 1.0.19
       */
      drawCanvas() {
        this.canvasWidth = this.$refs.chart && (
          this.timeAxisInSeconds
          && !isNaN(this.timeAxisInSeconds)
          && this.$refs.canvasContainer
          && this.$refs.canvasContainer.clientWidth
          && this.$refs.canvasContainer.clientWidth < this.timeAxisInSeconds
        ) ? this.timeAxisInSeconds : null;
      },
      /**
       * Display hover-axis onMouseMove, show current time + current temp
       * @since 1.0.15
       * @param {object} e (Event)
       */
      onMouseMove(e) {
        this.showHover = true;

        const hoverAxis = document.getElementById('hover-axis');
        // offsetx plus the spacing on indicators's size on the left.
        let letfOffsetX = Number(e.offsetX) + 45;
        // offset minus horizontal scroll if exists
        if (this.$refs.canvasContainer && this.$refs.canvasContainer.scrollLeft > 0)
          letfOffsetX -= this.$refs.canvasContainer.scrollLeft;

        if ( hoverAxis != null ) {
          hoverAxis.style.left = letfOffsetX + 'px';
          // temperature hover section will stay on the border instead of hiding.
          if (
            this.$refs.currentTemperatureRef
            && (e.offsetX - this.$refs.canvasContainer.scrollLeft) < 75
          ) {
              this.$refs.currentTemperatureRef.style.marginLeft =  150 - ((e.offsetX - this.$refs.canvasContainer.scrollLeft) *2) +'px';
          } else if (
            this.$refs.currentTemperatureRef
            && this.$refs.canvasRef
            && letfOffsetX > (this.$refs.canvasContainer.offsetWidth - 75)
          ) {
              let marginRightAdded = 150 - ((this.$refs.canvasContainer.offsetWidth - (e.offsetX - this.$refs.canvasContainer.scrollLeft)) * 2 );
              this.$refs.currentTemperatureRef.style.marginRight = marginRightAdded > 0 ?  marginRightAdded+'px' : 0;
          }

          // Display current time
          this.roastTime = new Date(0);
          this.roastTime.setSeconds(e.offsetX / this.pixelPerSecond);
          this.roastTime = this.roastTime.toISOString().replace(/.*(\d{2}:\d{2}).*/, "$1");

          if ( hoverAxis != null ) {
            hoverAxis.style.left = letfOffsetX + 'px';

            // Display current time
            this.roastTime = new Date(0);
            this.roastTime.setSeconds(e.offsetX / this.pixelPerSecond);
            this.roastTime = this.roastTime.toISOString().replace(/.*(\d{2}:\d{2}).*/, "$1");

            // Display current temperatures
            let currentTime = Math.round(e.offsetX / this.pixelPerSecond);

            for ( let measurement in this.measurements ) {
              if ( this.showGraphBean ) {
                if ( this.measurements[measurement].time === currentTime ) {
                  this.tempBean = this.measurements[measurement].temp;
                }
              }

              if ( this.showGraphDrum ) {
                if ( this.measurements[measurement].time === currentTime ) {
                  this.tempDrum = this.measurements[measurement].skin;
                }
              }

              if ( this.showGraphRoR ) {
                if ( this.measurements[measurement].time === currentTime ) {
                  this.tempRoR = this.measurements[measurement].riseRate;
                }
              }

            }
            if (this.showGraphRef) {
              for ( let point in this.calculatedReference ) {
                if ( this.calculatedReference[point].time <= currentTime ) {
                  this.tempRef = this.calculatedReference[point].temp;
                } else break;
              }
            }
          }
        }
      },
      /**
       * Hide hover-axis onMouseLeave
       * @since 1.0.15
       */
      onMouseLeave() {
        this.showHover = false;
      },
      /**
       * Toggle visibility for each graph
       * @since 1.0.15
       * @param {string} graph
       */
      toggleShowGraph(graph) {
        if ( graph === 'showGraphBean' ) {
          this.showGraphBean = !this.showGraphBean;
        } else if ( graph === 'showGraphRef' ) {
          this.showGraphRef = !this.showGraphRef;
        } else if ( graph === 'showGraphDrum' ) {
          this.showGraphDrum = !this.showGraphDrum;
        } else if ( graph === 'showGraphRoR' ) {
          this.showGraphRoR = !this.showGraphRoR;
        }
      },
      /**
       * call parse measurements if is valid. (set up and draw grap)
       * @since 1.0.18
       */
      setUpGraph() {
        if (this.roastLog && this.roastLog.measurements) {
          this.parseMeasurements();
        }
      },
      /**
       * Function that handle resize of the window.
       * @since 1.0.18
       */
      handleResize() {
        clearTimeout(this.resizeId);
        this.resizeId = setTimeout(() => {
          this.setUpGraph();
        }, 500);
      },
    },
    created () {
      window.addEventListener('resize', this.handleResize);
    },
    destroyed () {
      window.removeEventListener('resize', this.handleResize);
    },
    mounted() {
      this.setUpGraph();
    },
    updated() {
      this.$nextTick(() => {
        // re-render graph points only if size changed.
        if (this.$refs.chart && this.lastCanvasWidth !== this.$refs.chart.clientWidth) {
          this.lastCanvasWidth = this.$refs.chart.clientWidth;
          this.getGraphPoints();
        }
      })
    }
  };
</script>
