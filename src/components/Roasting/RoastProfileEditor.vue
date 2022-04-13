<script>
import _ from "lodash";
import Popper from "popper.js";
import * as d3 from "d3";
import BtnPrevious from "../BtnPrevious/BtnPrevious.vue";
import Popover from "../Popover/Popover.vue";
import Icon from "./../Icon/Icon.vue";
import Cta from "../Cta/Cta.vue";
/**
 * Roast profile editor component.
 * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
 * @version 1.0.185
 */
export default {
  name: "roast-profile-editor",
  components: {
    btnPrevious: BtnPrevious,
    Icon,
    Popover,
    Cta,
  },
  props: {
    /**
     * all label strings
     * @since 1.0.1828
     * @var {string}
     */
    labels: {
      type: Object,
      default: () => ({}),
    },
    /**
     * Unique chart id.
     * @since 1.0.185
     * @var {string}
     */
    chartId: {
      type: String,
      default: () => `linechart-${Date.now()}`,
    },
    /**
     * Chart width in pixels.
     * @since 1.0.185
     * @var {string}
     */
    minWidth: { type: [String, Number], default: 640 },
    /**
     * Chart height in pixels.
     * @since 1.0.185
     * @var {string}
     */
    xKey: { type: String, required: true /* time */ },
    /**
     * y-Axis data value key.
     * @since 1.0.185
     * @var {string}
     */
    yKey: { type: String, required: true /* temp */ },
    /**
     * Chart data
     * @since 1.0.185
     * @var {string}
     */
    value: {
      type: Object,
      default: () => {steps:[]},
    },
  },
  data() {
    return {
      isPointSelected: false,
      chargeTemp: 0,
      currentPoint: {},
      currentPointIndex: -1,
      addPointClicked: false,
      endTemp: 0,
      endTime: 0,
      originValues: [],
      profile: this.value,
      history: [],
      historyIndex: 0,
      resizeId: "",
    };
  },
  computed: {
    /**
     * Profile steps.
     * @since 1.0.186
     */
    steps: {
      /**
       * Returns profile steps.
       * @return {array}
       */
      get() {
        return this.profile && this.profile.steps ? this.profile.steps : [];
      },
      /**
       * Sets profile steps.
       * @param {array} value
       */
      set(value) {
        if (this.profile === undefined)
          this.profile = {};
        this.profile.steps = value;
      },
    },
    /**
     * Termination criteria.
     * @since 1.0.186
     */
    terminationCriteria: {
      /**
       * Returns termination criteria.
       * @return {number}|{undefined}
       */
      get() {
        return this.profile && this.profile.terminationCriteria !== undefined
          ? this.profile.terminationCriteria
          : undefined;
      },
      /**
       * Sets termination criteria.
       * @return {number} value
       */
      set(value) {
        if (this.profile === undefined)
          this.profile = {};
        this.profile.terminationCriteria = value;
      },
    },
    /**
     * Update minute value format in action panel
     * @since 1.0.185
     * @return {object}
     */
    currentPointMinutes: {
      get() {
        return Math.floor(this.currentPoint.time / 60);
      },
      set(value) {
        this.$set(
          this.currentPoint,
          "time",
          +value * 60 + (this.currentPoint.time % 60)
        );
      },
    },
    /**
     * Update current second value format in action panel
     * @since 1.0.185
     * @return {object}
     */
    currentPointSeconds: {
      get() {
        const currentPoint = { ...this.currentPoint };
        return (currentPoint.time % 60).toString().padStart(2, "0");
      },
      set(value) {
        const currentPoint = { ...this.currentPoint };
        currentPoint.time =
          Math.floor(this.currentPoint.time / 60) * 60 +
          (+value.substr(-2) % 60);
        this.currentPoint = currentPoint;
        this.steps[0].values[this.currentPointIndex] = this.currentPoint;
      },
    },
    /**
     * Update minute value format in action panel
     * @since 1.0.185
     * @return {object}
     */
    lastPointMinutes: {
      get() {
        return Math.floor(this.endTime / 60);
      },
      set(value) {
        this.endTime = value * 60 + (this.endTime % 60);
      },
    },
    /**
     * Update current second value format in action panel
     * @since 1.0.185
     * @return {object}
     */
    lastPointSeconds: {
      get() {
        return (this.endTime % 60).toString().padStart(2, "0");
      },
      set(value) {
        this.endTime =
          Math.floor(this.endTime / 60) * 60 + (+value.substr(-2) % 60);
      },
    },
    /**
     * Return the default chart styles
     * @since 1.0.185
     * @return {object}
     */
    chartStyle() {
      return {
        minWidth: this.minWidth + "px",
      };
    },
    /**
     * Flag that incicates if there is chart data or not.
     * @since 1.0.185
     * @return {bool}
     */
    hasData() {
      return this.steps.length !== 0;
    },
    /**
     * Flag that incicates if there is x-Axis data key or not.
     * @since 1.0.185
     * @return {bool}
     */
    hasXKey() {
      return !!this.xKey;
    },
    /**
     * Flag that incicates if there is y-Axis data key or not.
     * @since 1.0.185
     * @return {bool}
     */
    hasYKey() {
      return !!this.yKey;
    },
    /**
     * Flag that incicates if there are all required values to draw the chart or not.
     * @since 1.0.185
     * @return {bool}
     */
    isChartOptionsValid() {
      return this.hasData && this.hasXKey && this.hasYKey;
    },
    /**
     * Initial chart data processing
     * @since 1.0.185
     * @return {object}
     */
    chartData() {
      return _.map(this.steps, (o) => ({
        ...o,
        values: _.map(o.values, (d) => ({
          x: d[this.xKey],
          y: +d[this.yKey],
        })),
      }));
    },
    /**
     * Get the chart height
     * @since 1.0.185
     * @return {number}
     */
    chartHeight() {
      return this.$refs.chart.clientHeight;
    },
    /**
     * Get the chart width
     * @since 1.0.185
     * @return {number}
     */
    chartWidth() {
      return this.$refs.chart.clientWidth;
    },
    /**
     * Get the tooltip element
     * @since 1.0.185
     * @return {element}
     */
    tooltipEl() {
      return document.querySelector(`[data-tooltip='${this.chartId}']`);
    },
    /**
     * Get the maximum x-Axis value
     * @since 1.0.185
     * @return {number}
     */
    xAxisMax() {
      return _.max(this.chartData.map(({ values }) => values.length));
    },
    /**
     * Get the last y-Axis value
     * @since 1.0.185
     * @return {number}
     */
    longestSeries() {
      return _.find(this.chartData, (d) => d.values.length === this.xAxisMax);
    },
  },
  methods: {
    /**
     * Validate temperature changes
     * @since 1.0.185
     */
    validateTemperature() {
      const originPoint = this.originValues[this.currentPointIndex];
      if (this.currentPoint.value > originPoint.value + 50) {
        this.currentPoint.value = originPoint.value;
      } else if (this.currentPoint.value < originPoint.value - 50) {
        this.currentPoint.value = originPoint.value;
      }
    },
    /**
     * Validate time changes
     * @since 1.0.185
     */
    validateTime() {
      const originPoint = this.originValues[this.currentPointIndex];
      if (
        this.currentPointIndex === 0 ||
        this.currentPointIndex === this.originValues.length - 1
      ) {
        this.currentPoint.time = originPoint.time;
      }
      const prevPointTime = this.originValues[this.currentPointIndex - 1].time;
      const nextPointTime = this.originValues[this.currentPointIndex + 1].time;
      if (this.currentPoint.time >= nextPointTime) {
        this.currentPoint.time = originPoint.time;
      } else if (this.currentPoint.time < prevPointTime) {
        this.currentPoint.time = originPoint.time;
      }
    },
    /**
     * Update temperature by Action panel input
     * @since 1.0.185
     */
    updateTemperature(e) {
      this.validateTemperature();
      this.validateTime();
      this.$emit("input", this.profile);
      this.renderChart();
    },
    /**
     * Click Add Point button
     * @since 1.0.185
     */
    addPoint() {
      this.addPointClicked = true;
    },
    /**
     * Update time series values and rerender chart
     * @since 1.0.185
     */
    updateChart() {
      const series = this.steps[0].values;
      const index = series.findIndex(
        (value) => value.time === this.currentPoint.time
      );
      this.steps[0].values[index].value = this.currentPoint.value;
      this.$emit("input", this.profile);
      this.renderChart();
    },
    /**
     * Click Temperature Plus button
     * @since 1.0.185
     */
    temperaturePlus() {
      this.validateTemperature();
      this.currentPoint.value++;
      this.updateChart();
    },
    /**
     * Click Time Plus button
     * @since 1.0.185
     */
    timePlus() {
      this.currentPoint.time++;
      this.validateTime();
      this.updateChart();
    },
    /**
     * Click Time Minus button
     * @since 1.0.185
     */
    timeMinus() {
      this.currentPoint.time--;
      this.validateTime();
      this.updateChart();
    },
    /**
     * Click Temperature Minus button
     * @since 1.0.185
     */
    temperatureMinus() {
      this.validateTemperature();
      this.currentPoint.value--;
      this.updateChart();
    },
    /**
     * Click Temperature Minus button
     * @since 1.0.185
     */
    deletePoint() {
      const series = this.steps[0].values;
      const index = series.findIndex(
        (value) => value.time === this.currentPoint.time
      );
      this.steps[0].values.splice(index, 1);
      const newHistoryValue = _.cloneDeep(this.steps);
      this.saveState(newHistoryValue);
      this.originValues.splice(index, 1);
      let newProfile = this.profile;
      newProfile.steps = newHistoryValue;
      this.$emit("input", newProfile);
      this.isPointSelected = false;
    },
    /**
     * Click Apply button in Charge Temp modal
     * @since 1.0.185
     */
    applyTempChange() {
      if (
        this.chargeTemp > this.originValues[0].value + 50 ||
        this.chargeTemp < this.originValues[0].value - 50
      ) {
        this.chargeTemp = this.originValues[0].value;
      }
      this.steps[0].values[0].value = Number(this.chargeTemp);
      const newValue = _.cloneDeep(this.steps);
      this.saveState(newValue);
      let newProfile = this.profile;
      newProfile.steps = newValue;
      this.$emit("input", newProfile);
      this.$refs.chargeTempRef.toggle();
    },
    /**
     * Click Apply button in Completion Criteria modal
     * @since 1.0.185
     */
    applyCompletionCriteria() {
      const lastIndex = this.steps[0].values.length - 1;
      const maxTime = 60 * 20; // max 20 mins
      if (
        this.endTemp > this.originValues[lastIndex].value + 50 ||
        this.endTemp < this.originValues[lastIndex].value - 50
      ) {
        this.endTemp = this.originValues[lastIndex].value;
        return;
      } else {
        this.steps[0].values[lastIndex].value = Number(this.endTemp);
      }
      if (this.endTime > maxTime) {
        this.endTime = this.originValues[lastIndex].time;
        return;
      } else {
        this.steps[0].values[lastIndex].time = Number(this.endTime);
      }
      if (this.endTime !== this.originValues[lastIndex].time) {
        this.terminationCriteria = 0;
      }
      if (
        this.endTemp !== Number(this.originValues[lastIndex].value).toFixed(1)
      ) {
        this.terminationCriteria = 1;
      }
      const newValue = _.cloneDeep(this.steps);
      let newProfile = this.profile;
      newProfile.steps = newValue;
      this.saveState(newValue);
      this.$refs.completionCriteriaRef.toggle();
    },
    /**
     * Get the updated data as series
     * @since 1.0.185
     */
    getDatumInSeries({ series: { values }, xPoint, focusPoint }) {
      const bisectDate = d3.bisector((d) => d.x).left;
      const i = bisectDate(values, xPoint, 1);
      const d0 = values[i - 1];
      const d1 = values[i] || {};
      const closestD = xPoint - d0.x > d1.x - xPoint ? d1 : d0;
      const xPointMinusClosestD = Math.abs(xPoint - closestD.x);
      const focusPointMinusXPoint = Math.abs(xPoint - focusPoint);
      const r = focusPoint
        ? xPointMinusClosestD > focusPointMinusXPoint
          ? null
          : closestD
        : closestD;
      return r;
    },
    /**
     * Init tooltip popper
     * @since 1.0.185
     */
    initTooltipPopper(tooltipRefEl, tooltipEl) {
      return new Popper(tooltipRefEl, tooltipEl, {
        placement: "center",
        modifiers: {
          preventOverflow: {
            boundariesElement: document.querySelector(`#${this.chartId}`),
          },
          offset: {
            offset: "0, 0",
          },
          flip: { behavior: ["left", "right"] },
        },
      });
    },
    /**
     * Save current state
     * @since 1.0.185
     */
    saveState(state) {
      const newState = _.cloneDeep(state);
      if (this.historyIndex < this.history.length - 1) {
        this.history.splice(this.historyIndex + 1);
      }
      this.history.push(newState);
      this.historyIndex = this.history.length - 1;
    },
    /**
     * Undo event
     * @since 1.0.185
     */
    onUndo() {
      if (this.historyIndex < 1) {
        this.steps = this.history[0];
        this.renderChart();
      } else {
        this.historyIndex -= 1;
        this.steps = this.history[this.historyIndex];
      }
    },
    /**
     * Redo event
     * @since 1.0.185
     */
    onRedo() {
      if (this.historyIndex >= this.history.length - 1) {
        return;
      } else {
        this.historyIndex += 1;
        this.steps = this.history[this.historyIndex];
      }
    },
    /**
     * Return tooltip content as html
     * @since 1.0.185
     */
    composeTooltipHTML({ focusDataPoints, focusPoint }) {
      return `
          <div class="roast-profile-editor-series-container">
            ${focusDataPoints.map(
              (pointData) => `
              <div class="roast-profile-editor-tooltip-point-data">
                <span class="roast-profile-editor-tooltip-color-bar"></span>
                <span class="roast-profile-editor-tooltip-temperature">${(
                  Math.round(pointData.y * 100) / 100
                ).toFixed(1)}°F</span>
              </div>
            `
            )}
          </div>
        `;
    },
    /**
     * Render the chart
     * @since 1.0.185
     */
    renderChart() {
      const c = this;
      const {
        chartData: data,
        isChartOptionsValid,
        chartId,
        // chartWidth,
        chartHeight,
        getDatumInSeries,
        longestSeries,
        tooltipEl,
        initTooltipPopper,
        composeTooltipHTML,
      } = c;
      if (!isChartOptionsValid) return;

      const axisOffset = 16;
      const labelOffset = 21 * 1.75 + axisOffset;

      const margin = {
        top: 0,
        left: 0,
        right: 0,
        bottom: 30,
      };
      const chartWidth = this.$refs.chart.clientWidth - 50;
      const width = chartWidth - margin.left - margin.right;
      const height = chartHeight - margin.top - margin.bottom;
      const circleRadius = 6;
      const tempChangeOptionScope = 100;

      /**
       * @private
       * x-Axis Scale
       */
      const xScale = d3
        .scaleLinear()
        .domain(d3.extent(longestSeries.values, (d) => d.x))
        .range([0, width]);

      /**
       * @private
       * y-Axis Scale
       */
      const yScale = d3
        .scaleLinear()
        .domain([0, 500])
        .range([height - 0, 0]);

      /* draw line fn for each series */
      const drawLine = ({ values }) =>
        d3
          .line()
          .x((d) => xScale(d.x))
          .y((d) => yScale(d.y))(values);

      /**
       * @private
       * Get tooltip element
       */
      const tooltip = d3.select(tooltipEl);

      /**
       * remove previously rendered, if any
       * @since 1.0.185
       */
      d3.select(`#${chartId} svg.roast-profile-editor-content`).remove();
      d3.select(`#${chartId} div`).remove();
      tooltip.html("");

      /**
       * Set SVG for drawing chart
       * @since 1.0.185
       */
      const svg = d3
        .select(`#${chartId}`)
        .append("svg")
        .attr("width", width + margin.left + margin.right + "px")
        .attr("height", height + margin.top + margin.bottom + "px")
        .attr("class", "roast-profile-editor-content");

      /**
       * position main g element
       * @since 1.0.185
       */
      const g = svg
        .append("g")
        .attr("id", "roast-profile-editor-graph")
        .attr("transform", `translate(${margin.left}, ${margin.top})`);

      /**
       * Function to add zero for empty space
       * @since 1.0.185
       */
      function str_pad_left(string, pad, length) {
        return (new Array(length + 1).join(pad) + string).slice(-length);
      }

      /**
       * Function to convert seconds to minutes and seconds
       * for example: 75 -> 01:15
       * @since 1.0.185
       */
      function formatTimeToMinutes(time) {
        const minutes = Math.floor(time / 60);
        const seconds = time - minutes * 60;
        return (
          str_pad_left(minutes, "0", 2) + ":" + str_pad_left(seconds, "0", 2)
        );
      }

      /**
       * Add x-Axis with updated format
       * @since 1.0.185
       */
      const xAxis = d3
        .axisBottom(xScale)
        .tickSize(-height)
        .ticks(10)
        .tickFormat((time) => {
          return formatTimeToMinutes(time);
        });

      /**
       * Draw the x-Axis
       * @since 1.0.185
       */
      g.append("g")
        .attr("class", "x axis")
        .attr("transform", `translate(0, ${height})`)
        .call(xAxis)
        .selectAll("text")
        .attr("y", axisOffset);

      /**
       * add y-Axis with updated format
       * @since 1.0.185
       */
      const yAxis = d3
        .axisLeft(yScale)
        .tickSize(-width)
        .ticks(10)
        .tickFormat((value, i) => {
          return i < 10 ? `${value}°` : "";
        })
        .scale(yScale.nice());

      /**
       * Draw the y-Axis
       * @since 1.0.185
       */
      g.append("g")
        .attr("class", "y axis")
        .call(yAxis)
        .selectAll("text")
        .attr("x", -axisOffset);

      /**
       * add series lines
       * @since 1.0.185
       */
      const lines = g.append("g").attr("class", "lines");

      /**
       * Create bottom tooltip container
       * @since 1.0.185
       */
      const tooltipXRect = g
        .append("rect")
        .attr("x", 0)
        .attr("y", 0)
        .attr("height", 0)
        .attr("width", 0)
        .attr("fill", "#EEEEEE");

      /**
       * Create bottom tooltip text
       * @since 1.0.185
       */
      const tooltipXText = g
        .append("text")
        .attr("x", 0)
        .attr("y", 15)
        .attr("font-size", "14px");

      /**
       * draw the line-group
       * @since 1.0.185
       */
      const series = lines
        .selectAll(".line-group")
        .data(data)
        .enter()
        .append("g")
        .attr("class", "line-group");
      /**
       * @private
       * Draw the roast profile editor line
       */
      series
        .append("path")
        .attr("class", "roast-profile-editor-line")
        .attr("d", (d) => drawLine(d))
        .style("stroke", "#000000")
        .style("stroke-width", "1.5px");

      /**
       * Tooltip reference point
       * @since 1.0.185
       */
      const tooltipRef = d3
        .select(`#${chartId}`)
        .append("div")
        .attr("class", "roast-profile-editor-tooltip-ref");

      /**
       * @private
       * Drag Events
       */
      const dragPoint = d3.drag().on("end", dragEnded).on("drag", dragged);

      /**
       * @private
       * Dragging Event
       */
      function dragged(event, d) {
        const isRendered =
          event.sourceEvent.srcElement.classList.value.includes(
            "roast-profile-editor-overlay"
          );
        const newPosX = isRendered ? event.x - 60 : event.x;
        const newValue = _.cloneDeep(c.value);

        if (c.isPointSelected) {
          // The first and last points in the graph shouldn't be moved.
          if (
            c.currentPointIndex === 0 ||
            c.currentPointIndex === newValue[0].values.length - 1
          )
            return;
          // The minimum time interval between two points is 10 seconds
          if (
            newValue[0].values[c.currentPointIndex + 1].time - 10 >
              xScale.invert(newPosX) &&
            10 + Number(newValue[0].values[c.currentPointIndex - 1].time) <
              xScale.invert(newPosX)
          ) {
            newValue[0].values[c.currentPointIndex].time = xScale
              .invert(newPosX)
              .toFixed(0);
            const newPosY = yScale(
              newValue[0].values[c.currentPointIndex].value
            ); // y value is fixed because it's only horizontal scrolling
            c.$emit("input", newValue);
            c.currentPoint = newValue[0].values[c.currentPointIndex];
            drawSelectedDot(newPosX, newPosY);
          }
        }
      }
      /**
       * @private
       * Drag End Event
       */
      function dragEnded(event) {
        // Remove existing drag render
        d3.selectAll(
          `#${chartId} svg.roast-profile-editor-content-drag-render`
        ).remove();
        // Save event only when there is a time value change
        if (event.x - event.subject.x > 0) {
          c.isPointSelected = false;
          const newValue = _.cloneDeep(c.value);
          c.saveState(newValue);
        }
      }

      /**
       * Draw selected dot
       * @since 1.0.185
       */
      function drawSelectedDot(x, y) {
        // Remove existing drag renders
        d3.select(
          `#${chartId} svg.roast-profile-editor-content-drag-render`
        ).remove();
        d3.select(
          `#${chartId} g.roast-profile-editor-graph-drag-render`
        ).remove();
        /**
         * Set SVG for Drag function
         * @since 1.0.185
         */
        const svg = d3
          .select(`#${chartId}`)
          .append("svg")
          .attr("width", width + margin.left + margin.right + "px")
          .attr("height", height + margin.top + margin.bottom + "px")
          .attr("class", "roast-profile-editor-content-drag-render");

        /**
         * position Drag g element
         * @since 1.0.185
         */
        const gr = svg
          .append("g")
          .attr("id", "roast-profile-editor-graph-drag-render")
          .attr("transform", `translate(${margin.left}, ${margin.top})`);
        /**
         * Render Drag point
         * @since 1.0.185
         */
        gr.append("g")
          .append("circle")
          .attr("class", "roast-profile-editor-dot-drag")
          .attr("cx", x + 50)
          .attr("cy", y)
          .attr("r", circleRadius + 1.9)
          .attr("fill", "#000000")
          .style("cursor", "pointer");
      }

      /**
       * @private
       * Draw the circles for each point
       */
      g.selectAll("myCircles")
        .data(data[0].values)
        .enter()
        .append("circle")
        .attr("class", "roast-profile-editor-dot")
        .attr("cx", function (d) {
          return xScale(d.x);
        })
        .attr("cy", function (d) {
          return yScale(d.y);
        })
        .attr("r", 4.5);

      /**
       * @private
       * Add the empty rect for interactive events
       */
      const overlay = g.append("rect");
      let addPointValueX;
      let addPointValueY;
      let addPointIndex;
      let tooltipPopper;
      overlay
        .attr("class", "roast-profile-editor-overlay")
        .attr("width", width)
        .attr("height", height)
        /**
         * @private
         * Mouse move event
         */
        .on("mousemove", function () {
          const [mouseX, mouseY] = d3.pointer(event, g.node());
          const xPoint = xScale.invert(mouseX);
          const yPoint = yScale.invert(mouseY);
          const focusDataPoints = []; /* all dots on focused xAxis */

          /**
           * @private
           * remove rendered dots and dashed line
           */
          g.selectAll(".roast-profile-editor-dot-hover").remove();
          g.selectAll(".roast-profile-editor-hover-vertical-line").remove();

          /**
           * @private
           * determine focus point from mouse hover X
           */
          const { x: focusPoint } = getDatumInSeries({
            series: longestSeries,
            xPoint,
          });
          /**
           * When Add Point button is already clicked
           * @since 1.0.185
           */
          if (c.addPointClicked) {
            const values = data[0].values;
            const focusedIndex = values.findIndex((v) => v.x === focusPoint);
            /**
             * Calculate y position on the graph
             * @since 1.0.185
             */
            let yPoint;
            if (focusPoint < xPoint) {
              const rate =
                (values[focusedIndex + 1].y - values[focusedIndex].y) /
                (values[focusedIndex + 1].x - values[focusedIndex].x);
              yPoint = values[focusedIndex].y + (xPoint - focusPoint) * rate;
              addPointIndex = focusedIndex;
            } else {
              const rate =
                (values[focusedIndex].y - values[focusedIndex - 1].y) /
                (values[focusedIndex].x - values[focusedIndex - 1].x);
              yPoint =
                values[focusedIndex - 1].y +
                (values[focusedIndex].x -
                  values[focusedIndex - 1].x -
                  focusPoint +
                  xPoint) *
                  rate;
              addPointIndex = focusedIndex - 1;
            }
            addPointValueX = xPoint;
            addPointValueY = yPoint;
            /**
             * Rerender circle on the graph when moving mouse
             * @since 1.0.185
             */
            g.selectAll(".roast-profile-editor-add-point-hover").remove();
            g.append("circle")
              .attr("class", "roast-profile-editor-add-point-hover")
              .attr("cx", xScale(xPoint))
              .attr("cy", yScale(yPoint))
              .attr("r", circleRadius)
              .attr("fill", "#FFFFFF") // background color white
              .style("stroke", "black") // border color black
              .style("stroke-width", "1.93139px") // Border width
              .style("cursor", "pointer") // cursor
              .on("click", function () {
                onAddPoint();
              })
              .call(dragPoint);
          }

          /**
           * @private
           * for each series, render dot, vertical line, and bottom tooltip
           */
          data.forEach((series, i) => {
            const d = getDatumInSeries({ series, xPoint, focusPoint });
            if (!d) return; /* skip if not focus point */
            focusDataPoints.push({
              ...d,
              series: series.name,
            });

            /**
             * Draw a circle on focus point
             * @since 1.0.185
             */
            g.append("circle")
              .attr("class", "roast-profile-editor-dot-hover")
              .attr("cx", xScale(d.x))
              .attr("cy", yScale(d.y))
              .attr("r", circleRadius)
              .attr("fill", "#FFFFFF") // background color
              .style("stroke", "black") // border color
              .style("stroke-width", "1.93139px") // Border width
              .style("cursor", "pointer") // cursor
              .call(dragPoint)
              .on("click", function (event) {
                c.isPointSelected = true;
                const [mouseX, mouseY] = d3.pointer(event, g.node());
                const index = series.values.findIndex(
                  (value) => value.x === d.x
                );
                const newValue = [...c.value];
                c.currentPoint = newValue[0].values[index];
                c.currentPointIndex = index;
                c.currentPoint.value = Number(
                  newValue[0].values[index].value
                ).toFixed(0);

                /**
                 * Initially remove selected dot and select option scope
                 * @since 1.0.185
                 */
                g.selectAll(".roast-profile-editor-dot-selected").remove();
                g.selectAll(
                  ".roast-profile-editor-select-option-scope"
                ).remove();

                /**
                 * Draw the possible point scope
                 * @since 1.0.185
                 */
                g.append("rect")
                  .attr("class", "roast-profile-editor-select-option-scope")
                  .attr("fill", "#9E9E9E")
                  .attr("x", xScale(d.x) - 12)
                  .attr(
                    "y",
                    yScale(
                      parseInt(c.originValues[index].value) +
                        tempChangeOptionScope / 2
                    )
                  )
                  .attr("width", 24)
                  .attr("height", yScale(0) - yScale(tempChangeOptionScope))
                  .attr("rx", 12)
                  .style("opacity", ".2")
                  .style("cursor", "pointer")
                  .style("pointer-events", "all")
                  .on("click", function (event) {
                    /**
                     * Click event on selection scope rect
                     * @since 1.0.185
                     */
                    const [mouseX, mouseY] = d3.pointer(event, g.node());
                    const yPoint = yScale.invert(mouseY);
                    const xPoint = xScale.invert(mouseX);
                    const index = series.values.findIndex(
                      (value) => value.x === d.x
                    );
                    const newValue = _.cloneDeep(c.value);
                    newValue[0].values[index].value = Number(yPoint).toFixed(0);
                    c.saveState(newValue);
                    c.isPointSelected = false;
                    c.$emit("input", newValue);
                  });

                /**
                 * Fill the selected circle when clicking it
                 * @since 1.0.185
                 */
                g.append("circle")
                  .attr("class", "roast-profile-editor-dot-selected")
                  .attr("cx", xScale(d.x))
                  .attr("cy", yScale(d.y))
                  .attr("r", circleRadius + 1.9)
                  .attr("fill", "#000000")
                  .style("cursor", "pointer")
                  .style("pointer-events", "all")
                  .call(dragPoint);
              });

            /**
             * Draw dashed vertical line on focus point
             * @since 1.0.185
             */
            g.append("line")
              .attr("class", "roast-profile-editor-hover-vertical-line shown")
              .style("stroke-dasharray", "5, 5") // dashed line style
              .style("stroke", "#BDBDBD") // colour the line
              .style("stroke-width", "2px") // colour the line
              .attr("x1", xScale(d.x)) // x position of the first end of the line
              .attr("y1", 0) // y position of the first end of the line
              .attr("x2", xScale(d.x)) // x position of the second end of the line
              .attr("y2", height);

            /**
             * Get the bottom tooltip width and height
             * @since 1.0.185
             */
            const rectHeight = tooltipXText.node().getBBox().height;
            const rectWidth = tooltipXText.node().getBBox().width;

            /**
             * Add the bottom tooltip text
             * @since 1.0.185
             */
            tooltipXText
              .text(`< ${formatTimeToMinutes(focusPoint)} >`)
              .attr("x", xScale(d.x) - rectWidth / 2)
              .attr("y", height + rectHeight - 2)
              .attr("class", "roast-profile-editor-bottom-tooltip-text shown");

            /**
             * Add the bottom tooltip container
             * @since 1.0.185
             */
            tooltipXRect
              .attr("x", xScale(d.x) - rectWidth / 2 - 4)
              .attr("y", height)
              .attr("height", rectHeight + 4)
              .attr("width", rectWidth + 8)
              .style("fill", "#EEEEEE")
              .attr("class", "roast-profile-editor-bottom-tooltip-rect shown");
          });

          /**
           * update tooltip reference position
           * @since 1.0.185
           */
          tooltipRef
            .style("left", `calc(${xScale(focusPoint)}px + ${margin.left}px)`)
            .style("top", `0px`);

          /**
           * compose HTML for tooltip
           * @since 1.0.185
           */
          tooltip.style("display", "inherit").html(
            composeTooltipHTML({
              focusDataPoints,
              focusPoint,
            })
          );

          /**
           * Init popper once
           * @since 1.0.185
           */
          if (!tooltipPopper) {
            const [tooltipRefEl] = tooltipRef.nodes();
            tooltipPopper = initTooltipPopper(tooltipRefEl, tooltipEl);
          }
          /**
           * Update popper on mousemove
           * @since 1.0.185
           */
          if (tooltipPopper) tooltipPopper.update();
        })
        /**
         * @private
         * Mouse out event
         */
        .on("mouseout", function () {
          const [mouseX, mouseY] = d3.pointer(event, g.node());
          const maxWidth = overlay.node().getAttribute("width");
          const maxHeight = overlay.node().getAttribute("height");
          /**
           * remove dots when the mouse position is outside of chart
           * @since 1.0.185
           */
          if (
            mouseX < 0 ||
            mouseX >= maxWidth ||
            mouseY < 0 ||
            mouseY >= maxHeight
          ) {
            /**
             * remove rendered dots and dashed lines
             * @since 1.0.185
             */
            g.selectAll(".roast-profile-editor-hover-vertical-line").remove();
            g.selectAll(".roast-profile-editor-dot-hover").remove();
            /**
             * remove bottom tooltip text and container
             * @since 1.0.185
             */
            tooltipXText.attr("class", "hidden");
            tooltipXRect.attr("class", "hidden");
            tooltip.html("");
          }
        })
        /**
         * @private
         * Mouse click event
         */
        .on("click", function () {
          c.isPointSelected = false;
          g.selectAll(".roast-profile-editor-dot-selected").remove();
          g.selectAll(".roast-profile-editor-select-option-scope").remove();
          if (c.addPointClicked) {
            onAddPoint();
          }
        });
      /**
       * @private
       * Add point event
       */
      function onAddPoint() {
        const newValue = _.cloneDeep(c.value);
        const addPointNewData = {
          time: parseInt(addPointValueX),
          value: parseInt(addPointValueY),
        };
        newValue[0].values.splice(addPointIndex + 1, 0, addPointNewData);
        c.originValues.splice(
          addPointIndex + 1,
          0,
          JSON.parse(JSON.stringify(addPointNewData))
        );
        c.currentPoint = addPointNewData;
        c.currentPointIndex = addPointIndex + 1;
        c.isPointSelected = true;
        c.addPointClicked = false;
        c.saveState(newValue);
        c.$emit("input", newValue);
        setTimeout(() => {
          /**
           * Fill the selected circle when clicking it
           * @since 1.0.185
           */
          const newG = d3.select("#roast-profile-editor-graph");
          newG
            .append("circle")
            .attr("class", "roast-profile-editor-dot-selected")
            .attr("cx", xScale(addPointNewData.time))
            .attr("cy", yScale(addPointNewData.value))
            .attr("r", circleRadius + 1.9)
            .attr("fill", "#000000")
            .style("cursor", "pointer")
            .style("pointer-events", "all");
          /**
           * Draw the possible point scope
           * @since 1.0.185
           */
          newG
            .append("rect")
            .attr("class", "roast-profile-editor-select-option-scope")
            .attr("fill", "#9E9E9E")
            .attr("x", xScale(addPointNewData.time) - 12)
            .attr(
              "y",
              yScale(
                parseInt(c.originValues[addPointIndex + 1].value) +
                  tempChangeOptionScope / 2
              )
            )
            .attr("width", 24)
            .attr("height", yScale(0) - yScale(tempChangeOptionScope))
            .attr("rx", 12)
            .style("opacity", ".2")
            .style("cursor", "pointer")
            .on("click", function (e) {
              const [mouseX, mouseY] = d3.pointer(e, newG.node());
              const yPoint = yScale.invert(mouseY);
              const index = c.value[0].values.findIndex(
                (value) => value.time === addPointNewData.time
              );
              const newValue = [...c.value];
              newValue[0].values[index].value = Number(yPoint).toFixed(0);
              c.isPointSelected = false;
              c.$emit("input", newValue);
            });
        }, 10);
      }
    },
    /**
     * Function that handle resize of the window.
     * @since 1.0.18
     */
    handleResize() {
      clearTimeout(this.resizeId);
      this.resizeId = setTimeout(() => {
        this.renderChart();
      }, 500);
    },
  },
  mounted() {
    /**
     * render chart when the component mounted
     */
    this.renderChart();
    if (this.steps[0] && this.steps[0].values) {
      this.originValues = _.cloneDeep(this.steps[0].values);
      const lastIndex = this.steps[0].values.length - 1;
      this.chargeTemp = Number(this.steps[0].values[0].value).toFixed(1);
      this.endTemp = Number(this.steps[0].values[lastIndex].value).toFixed(1);
      this.endTime = this.steps[0].values[lastIndex].time;
      const initialHistoryValue = _.cloneDeep(this.steps);
      this.history.push(initialHistoryValue);
      this.historyIndex = 0;
    }
  },
  created() {
    window.addEventListener("resize", this.handleResize);
  },
  destroyed() {
    window.removeEventListener("resize", this.handleResize);
  },
  watch: {
    /**
     * Rerender chart when the minWidth value is changed
     */
    minWidth() {
      this.handleResize();
    },
    /**
     * Setup intial values and rerender chart when the value is changed.
     * Update profile variable to prevent mutation.
     */
    value() {
      this.profile = this.value;
      this.chargeTemp = Number(this.steps[0].values[0].value).toFixed(1);
      const lastIndex = this.steps[0].values.length - 1;
      this.endTemp = Number(this.steps[0].values[lastIndex].value).toFixed(1);
      this.endTime = this.steps[0].values[lastIndex].time;
      this.renderChart();
    },
  },
};
</script>

<template>
  <section class="roast-profile-editor-container" data-root>
    <div class="roast-profile-editor-subcontainer">
      <div class="roast-profile-editor-panel" :style="chartStyle">
        <div class="roast-profile-editor-panel-top">
          <div class="roast-profile-editor-charge-temp" id="chargeTemp">
            <span class="roast-profile-editor-action-label">{{
              labels.chargeTemp || "Charge Temp"
            }}</span>
            <icon name="ri-temp-cold-line" color="secondary" />
            <span class="roast-profile-editor-action-value"
              >{{ chargeTemp }} °F</span
            >
            <icon name="ri-arrow-drop-down-line" color="secondary" />
          </div>
          <popover
            ref="chargeTempRef"
            target="chargeTemp"
            placement="bottom-start"
            trigger="click"
            type="light"
            :mobile-breakpoint="425"
          >
            <div class="roast-profile-editor-charge-temp-modal">
              <div>
                <h3>{{ labels.chargeTemp || "Charge Temp" }}</h3>
                <div class="roast-profile-editor-input-wrapper">
                  <input
                    type="number"
                    v-model="chargeTemp"
                    class="roast-profile-editor-temp-input"
                  />
                  <span>°F</span>
                </div>
              </div>
              <cta type="secondary" @click="applyTempChange">{{
                labels.apply || "Apply"
              }}</cta>
            </div>
          </popover>
          <div class="roast-profile-editor-charge-temp" id="completionCriteria">
            <span class="roast-profile-editor-action-label">{{
              labels.completionCriteria || "Completion Criteria"
            }}</span>
            <icon name="ri-temp-cold-line" color="secondary" />
            <span class="roast-profile-editor-action-value"
              >{{ endTemp }} °F</span
            >
            <icon name="ri-time-line" color="secondary" />
            <span class="roast-profile-editor-action-value"
              >{{ Math.floor(endTime / 60) }}:{{
                (endTime % 60).toString().padStart(2, "0")
              }}</span
            >
            <icon name="ri-arrow-drop-down-line" color="secondary" />
          </div>
        </div>
        <popover
          ref="completionCriteriaRef"
          target="completionCriteria"
          placement="bottom-end"
          trigger="click"
          type="light"
          :mobile-breakpoint="425"
        >
          <div class="roast-profile-editor-completion-criteria-modal">
            <h3>{{ labels.completionCriteria || "Completion Criteria" }}</h3>
            <div class="roast-profile-editor-completion-criteria-content">
              <div>
                <div class="roast-profile-editor-completion-criteria-temp-box">
                  <icon name="ri-temp-cold-line" color="secondary" />
                  <span>{{ labels.temp || "Temp" }}</span>
                </div>
                <div class="roast-profile-editor-completion-criteria-time-box">
                  <icon name="ri-time-line" color="primary" />
                  <span>{{ labels.time || "Time" }}</span>
                </div>
              </div>
              <div
                class="roast-profile-editor-completion-criteria-value-section"
              >
                <div>
                  <p>{{ labels.endTemp || "End temp" }}</p>
                  <div class="roast-profile-editor-input-wrapper">
                    <input
                      type="number"
                      v-model="endTemp"
                      class="roast-profile-editor-temp-input"
                    />
                    <span>°F</span>
                  </div>
                </div>
                <div>
                  <p>{{ labels.endTime || "End time" }}</p>
                  <div class="roast-profile-editor-input-wrapper">
                    <input
                      type="number"
                      v-model="lastPointMinutes"
                      class="roast-profile-editor-minute-input"
                    />
                    <span class="roast-profile-editor-time-divider">:</span>
                    <input
                      type="number"
                      v-model="lastPointSeconds"
                      class="roast-profile-editor-second-input"
                    />
                  </div>
                </div>
              </div>
            </div>
            <cta type="secondary" @click="applyCompletionCriteria">{{
              labels.apply || "Apply"
            }}</cta>
          </div>
        </popover>
        <div class="roast-profile-editor-panel-bottom">
          <div
            v-if="!isPointSelected"
            class="roast-profile-editor-add-point"
            @click="addPoint()"
          >
            <icon name="ri-add-line" color="primary" />
            <span class="roast-profile-editor-action-value">{{
              labels.addPoint || "Add Point"
            }}</span>
          </div>
          <div v-if="isPointSelected" class="roast-profile-editor-edit-value">
            <icon
              name="ri-subtract-line"
              color="primary"
              @click="temperatureMinus"
            />
            <div class="roast-profile-editor-input-wrapper">
              <input
                type="number"
                v-model="currentPoint.value"
                @change="updateTemperature($event)"
                v-on:keyup.enter="updateTemperature($event)"
                class="roast-profile-editor-temp-input"
              />
              <span>°F</span>
            </div>
            <icon name="ri-add-line" color="primary" @click="temperaturePlus" />
            <icon name="ri-subtract-line" color="primary" @click="timeMinus" />
            <div class="roast-profile-editor-input-wrapper">
              <input
                type="number"
                v-model="currentPointMinutes"
                @change="updateTemperature($event)"
                v-on:keyup.enter="updateTemperature($event)"
                class="roast-profile-editor-minute-input"
              />
              <span class="roast-profile-editor-time-divider">:</span>
              <input
                type="number"
                v-model="currentPointSeconds"
                @change="updateTemperature($event)"
                v-on:keyup.enter="updateTemperature($event)"
                class="roast-profile-editor-second-input"
              />
            </div>
            <icon name="ri-add-line" color="primary" @click="timePlus" />
            <div class="roast-profile-editor-delete-point" @click="deletePoint">
              <icon name="ri-delete-bin-line" color="primary" />
              <span class="roast-profile-editor-action-value"
                >Delete Point</span
              >
            </div>
          </div>
          <div class="roast-profile-editor-undo-redo">
            <div
              :class="{
                'roast-profile-editor-disabled':
                  history.length === 1 || historyIndex < 1,
              }"
              @click="onUndo"
            >
              <icon
                name="ri-arrow-go-back-line"
                :color="
                  history.length === 1 || historyIndex < 1 ? '' : 'primary'
                "
              />
              <span class="roast-profile-editor-action-value">{{
                labels.undo || "Undo"
              }}</span>
            </div>
            <div
              v-bind:class="{
                'roast-profile-editor-disabled':
                  !history.length || historyIndex === history.length - 1,
              }"
              @click="onRedo"
            >
              <icon
                name="ri-arrow-go-forward-line"
                :color="
                  !history.length || historyIndex === history.length - 1
                    ? ''
                    : 'primary'
                "
              />
              <span class="roast-profile-editor-action-value">{{
                labels.redo || "Redo"
              }}</span>
            </div>
          </div>
        </div>
      </div>
      <div
        class="roast-profile-editor-line-chart"
        :id="chartId"
        ref="chart"
        :style="chartStyle"
      >
        <div
          v-if="!isChartOptionsValid"
          class="roast-profile-editor-invalid-options"
        >
          <div>Line Chart</div>
          <div v-if="!hasData">No chart data provided</div>
          <div v-if="!hasXKey">No x-axis key defined for data</div>
          <div v-if="!hasYKey">No y-axis key defined for data</div>
        </div>
      </div>
      <div
        class="roast-profile-editor-line-chart-tooltip"
        :data-tooltip="chartId"
      ></div>
    </div>
  </section>
</template>

<style>
.roast-profile-editor-container {
  width: 100%;
  overflow-x: auto;
}

.roast-profile-editor-subcontainer {
  padding: 10px;
}

@media only screen and (max-width: 690px) {
  .roast-profile-editor-subcontainer {
    width: fit-content;
  }
}

.roast-profile-editor-panel {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding-left: 50px;
}
.roast-profile-editor-panel-top {
  display: flex;
  background-color: #000000;
  align-items: center;
  justify-content: space-between;
  height: 48px;
  color: #ffffff;
}
.roast-profile-editor-panel-bottom {
  display: flex;
  background-color: #f5f5f5;
  align-items: center;
  justify-content: space-between;
  padding: 4px 16px;
  height: 48px;
  color: #000000;
}
.roast-profile-editor-charge-temp {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 12px 16px;
  cursor: pointer;
}
.roast-profile-editor-add-point,
.roast-profile-editor-edit-value {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.roast-profile-editor-add-point {
  display: flex;
  align-items: center;
  gap: 1rem;
  cursor: pointer;
}
.roast-profile-editor-action-value {
  font-weight: 600;
}
.roast-profile-editor-undo-redo {
  display: flex;
  gap: 1rem;
}
.roast-profile-editor-undo-redo > div {
  display: flex;
  gap: 1rem;
  cursor: pointer;
  align-items: center;
}
.roast-profile-editor-input-wrapper {
  background: #ffffff;
  border: 1px solid #e0e0e0;
  box-sizing: border-box;
  width: 98px;
  height: 40px;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  color: #000000;
  position: relative;
}

.roast-profile-editor-input-wrapper input {
  border: none;
  width: 100%;
  height: 100%;
  padding: 0;
  padding-right: 40px;
  margin-bottom: 0;
  text-align: right;
}
.roast-profile-editor-input-wrapper input.roast-profile-editor-minute-input,
.roast-profile-editor-input-wrapper input.roast-profile-editor-second-input {
  padding-right: 0px;
}
.roast-profile-editor-input-wrapper input.roast-profile-editor-second-input {
  text-align: left;
}
.roast-profile-editor-input-wrapper input::-webkit-outer-spin-button,
.roast-profile-editor-input-wrapper input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
.roast-profile-editor-input-wrapper span {
  position: absolute;
  right: 22px;
  top: 9px;
}
.roast-profile-editor-input-wrapper span.roast-profile-editor-time-divider {
  position: relative;
  right: 0px;
  top: 0px;
}
.roast-profile-editor-edit-value i {
  cursor: pointer;
}
.roast-profile-editor-delete-point {
  margin-left: 20px;
  display: flex;
  align-items: center;
  gap: 1rem;
  cursor: pointer;
}

.roast-profile-editor-charge-temp-modal {
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: #000000;
}

.roast-profile-editor-charge-temp-modal > div {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}
.roast-profile-editor-completion-criteria-modal h3 {
  margin-top: 0;
}
.roast-profile-editor-completion-criteria-content > div {
  display: flex;
  align-items: center;
}
.roast-profile-editor-completion-criteria-content p {
  margin: 1rem 0;
  font-size: 14px;
}
.roast-profile-editor-completion-criteria-modal > button {
  width: 100%;
}
.roast-profile-editor-completion-criteria-value-section {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}
.roast-profile-editor-completion-criteria-value-section > div {
  flex: 1;
}

.roast-profile-editor-completion-criteria-temp-box,
.roast-profile-editor-completion-criteria-time-box {
  height: 44px;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid #000000;
  width: 50%;
  font-size: 14px;
}

.roast-profile-editor-completion-criteria-temp-box {
  background-color: #000000;
  color: #ffffff;
}

.roast-profile-editor-content {
  overflow: visible;
}
.roast-profile-editor-line-chart {
  font-size: 0.875rem;
  position: relative;
  padding-left: 50px;
  height: 500px;
  flex: 1;
}
.roast-profile-editor-invalid-options {
  border: 1px solid red;
  padding: 1rem;
}
.roast-profile-editor-overlay {
  fill: none;
  pointer-events: all;
}
.roast-profile-editor-line {
  stroke-width: 2;
  fill: none;
}
.roast-profile-editor-line-chart .tick line {
  stroke: #eeeeee;
}
.roast-profile-editor-line-chart .axis .tick text {
  font-family: AvenirNext;
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 20px;
  color: black;
}
.roast-profile-editor-line-chart .domain {
  display: none;
}
.roast-profile-editor-hover-vertical-line {
  pointer-events: none;
}
.roast-profile-editor-dot {
  fill: white;
  stroke: black;
  stroke-width: 1.65545px;
}

.roast-profile-editor-tooltip-ref {
  position: absolute;
}

.roast-profile-editor-line-chart-tooltip {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: 4px 12px;
  background: #eeeeee;
}

.roast-profile-editor-tooltip-point-data {
  font-family: AvenirNext;
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 20px;
  color: #000000;
  display: flex;
  align-items: center;
}

.roast-profile-editor-tooltip-color-bar {
  background-color: #00c5ff;
  width: 12px;
  height: 2px;
  display: block;
  margin-right: 8px;
}

.roast-profile-editor-bottom-tooltip-text {
  font-family: AvenirNext;
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 20px;
  display: flex;
  align-items: center;
  text-align: center;
  color: #000000;
}

.roast-profile-editor-dot-click {
  background: black;
}

.roast-profile-editor-line-chart .shown {
  display: block;
}

.roast-profile-editor-line-chart .hidden {
  display: none;
}

.roast-profile-editor-disabled {
  cursor: not-allowed;
  color: #9e9e9e;
}
.roast-profile-editor-content-drag-render {
  position: absolute;
  pointer-events: none;
  top: 0;
  left: 0;
}
</style>
