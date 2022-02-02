<script>
import _ from "lodash";
import Popper from "popper.js";
import { scaleTime, scaleLinear, scaleOrdinal } from "d3-scale";
import { line } from "d3-shape";
import { select, selectAll, mouse } from "d3-selection";
import { bisector, extent, max } from "d3-array";
import { axisBottom, axisLeft } from "d3-axis";
import { schemeCategory10 } from "d3-scale-chromatic";
import { transition } from "d3-transition";
import { timeParse, timeFormat } from "d3-time-format";
import { format as d3format } from "d3-format";
import {
  timeSecond,
  timeMinute,
  timeHour,
  timeDay,
  timeMonth,
  timeWeek,
  timeYear,
} from "d3-time";
const d3 = {
  select,
  selectAll,
  mouse,
  bisector,
  extent,
  max,
  axisBottom,
  axisLeft,
  transition,
  timeParse,
  timeFormat,
  timeSecond,
  timeMinute,
  timeHour,
  timeDay,
  timeMonth,
  timeWeek,
  timeYear,
  line,
  schemeCategory10,
  scaleTime,
  scaleLinear,
  scaleOrdinal,
  format: d3format,
};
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
  data: () => ({
    isPointSelected: false,
    chargeTemp: 0,
    currentPoint: {},
    addPointClicked: false,
    endTemp: 0,
    endTime: 0,
  }),
  props: {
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
    width: { type: String, default: "690px" },
    /**
     * Chart height in pixels.
     * @since 1.0.185
     * @var {string}
     */
    height: { type: String, default: "446px" },
    /**
     * x-Axis label.
     * @since 1.0.185
     * @var {string}
     */
    xAxisLabel: { type: String, default: null },
    /**
     * y-Axis label.
     * @since 1.0.185
     * @var {string}
     */
    yAxisLabel: { type: String, default: null },
    /**
     * x-Axis data value key.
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
      type: Array,
      default: () => [],
    },
  },
  computed: {
    /**
     * Return the default chart styles
     * @since 1.0.185
     * @return {object}
     */
    chartStyle() {
      return {
        width: this.width,
        height: this.height,
      };
    },
    /**
     * Flag that incicates if there is chart data or not.
     * @since 1.0.185
     * @return {bool}
     */
    hasData() {
      return this.value.length !== 0;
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
      return _.map(this.value, (o) => ({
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
     * Update temperature by Action panel input
     * @since 1.0.185
     */
    updateTemperature(e) {
      this.$emit("input", this.value);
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
      const series = this.value[0].values;
      const index = series.findIndex(
        (value) => value.time === this.currentPoint.time
      );
      this.value[0].values[index].value = this.currentPoint.value;
      this.$emit("input", this.value);
      this.renderChart();
    },
    /**
     * Click Temperature Plus button
     * @since 1.0.185
     */
    temperaturePlus() {
      this.currentPoint.value++;
      this.updateChart();
    },
    /**
     * Click Temperature Minus button
     * @since 1.0.185
     */
    temperatureMinus() {
      this.currentPoint.value--;
      this.updateChart();
    },
    /**
     * Click Temperature Minus button
     * @since 1.0.185
     */
    deletePoint() {
      const series = this.value[0].values;
      const index = series.findIndex(
        (value) => value.time === this.currentPoint.time
      );
      this.value[0].values.splice(index, 1);
      this.$emit("input", this.value);
      this.renderChart();
      this.isPointSelected = false;
    },
    /**
     * Click Apply button in Charge Temp modal
     * @since 1.0.185
     */
    applyTempChange() {
      this.value[0].values[0].value = Number(this.chargeTemp);
      this.$emit("input", this.value);
      this.renderChart();
      this.$refs.chargeTempRef.toggle();
    },
    /**
     * Click Apply button in Completion Criteria modal
     * @since 1.0.185
     */
    applyCompletionCriteria() {
      const lastIndex = this.value[0].values.length - 1;
      this.value[0].values[lastIndex].value = Number(this.endTemp);
      this.$emit("input", this.value);
      this.renderChart();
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
        chartWidth,
        chartHeight,
        getDatumInSeries,
        longestSeries,
        xAxisLabel,
        yAxisLabel,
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
        bottom: 30 + (xAxisLabel ? labelOffset : 0),
      };
      const width = chartWidth - margin.left - margin.right;
      const height = chartHeight - margin.top - margin.bottom;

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
      d3.select(`#${chartId} svg`).remove();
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
        .style("stroke", "#00C5FF");

      /**
       * Tooltip reference point
       * @since 1.0.185
       */
      const tooltipRef = d3
        .select(`#${chartId}`)
        .append("div")
        .attr("class", "roast-profile-editor-tooltip-ref");

      /* init once, reuse popper */
      let tooltipPopper;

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

      /**
       * @private
       * Add tooltip and vertical line
       */
      overlay
        .attr("class", "roast-profile-editor-overlay")
        .attr("width", width)
        .attr("height", height)
        /**
         * @private
         * Mouse move event
         */
        .on("mousemove", function () {
          const [mouseX, mouseY] = d3.mouse(this);
          const xPoint = xScale.invert(mouseX);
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
            const circleRadius = 6;
            const tempChangeOptionScope = 120;
            g.append("g")
              .append("circle")
              .attr("class", "roast-profile-editor-dot-hover")
              .attr("cx", xScale(d.x))
              .attr("cy", yScale(d.y))
              .attr("r", circleRadius)
              .attr("fill", "#FFFFFF") // background color
              .style("stroke", "black") // border color
              .style("stroke-width", "1.93139px") // Border width
              .style("cursor", "pointer") // cursor
              .on("click", function (event) {
                c.isPointSelected = true;
                const [mouseX, mouseY] = d3.mouse(this);
                const yPoint = yScale.invert(mouseY);
                const index = series.values.findIndex(
                  (value) => value.x === d.x
                );
                const newValue = [...c.value];
                c.currentPoint = newValue[0].values[index];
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
                 * Fill the selected circle when clicking it
                 * @since 1.0.185
                 */
                g.append("g")
                  .append("circle")
                  .attr("class", "roast-profile-editor-dot-selected")
                  .attr("cx", xScale(d.x))
                  .attr("cy", yScale(d.y))
                  .attr("r", circleRadius + 1.9)
                  .attr("fill", "#000000")
                  .style("cursor", "pointer");

                /**
                 * Draw the possible point scope
                 * @since 1.0.185
                 */

                g.append("rect")
                  .attr("class", "roast-profile-editor-select-option-scope")
                  .attr("fill", "#9E9E9E")
                  .attr("x", xScale(d.x - 12))
                  .attr("y", yScale(d.y) - tempChangeOptionScope / 2)
                  .attr("width", 24)
                  .attr("height", tempChangeOptionScope)
                  .attr("rx", 12)
                  .style("opacity", ".2")
                  .style("cursor", "pointer")
                  .on("click", function () {
                    const [mouseX, mouseY] = d3.mouse(this);
                    const yPoint = yScale.invert(mouseY);
                    const index = series.values.findIndex(
                      (value) => value.x === d.x
                    );
                    const newValue = [...c.value];
                    newValue[0].values[index].value = Number(yPoint).toFixed(0);
                    c.isPointSelected = false;
                    c.$emit("input", newValue);
                  });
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
          const [mouseX, mouseY] = d3.mouse(this);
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
        });
    },
  },
  mounted() {
    /**
     * rerender chart
     */
    this.renderChart();
    if (this.value[0] && this.value[0].values) {
      this.chargeTemp = this.value[0].values[0].value;
      const lastIndex = this.value[0].values.length - 1;
      this.endTemp = this.value[0].values[lastIndex].value;
    }
  },
  watch: {
    value() {
      this.chargeTemp = this.value[0].values[0].value;
      const lastIndex = this.value[0].values.length - 1;
      this.endTemp = this.value[0].values[lastIndex].value;
      this.renderChart();
    },
  },
};
</script>

<template>
  <section data-root>
    <div class="roast-profile-editor-panel">
      <div class="roast-profile-editor-panel-top">
        <div class="roast-profile-editor-charge-temp" id="chargeTemp">
          <span class="roast-profile-editor-action-label">Charge Temp</span>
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
              <h3>Charge Temp</h3>
              <div class="roast-profile-editor-input-value">
                <input type="number" v-model="chargeTemp" />
                <span>°F</span>
              </div>
            </div>
            <cta type="secondary" @click="applyTempChange">Apply</cta>
          </div>
        </popover>
        <div class="roast-profile-editor-charge-temp" id="completionCriteria">
          <span class="roast-profile-editor-action-label"
            >Completion Criteria</span
          >
          <icon name="ri-temp-cold-line" color="secondary" />
          <span class="roast-profile-editor-action-value"
            >{{ endTemp }} °F</span
          >
          <icon name="ri-time-line" color="secondary" />
          <span class="roast-profile-editor-action-value">9:00</span>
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
          <h3>Completion Criteria</h3>
          <div class="roast-profile-editor-completion-criteria-content">
            <div>
              <div class="roast-profile-editor-completion-criteria-temp-box">
                <icon name="ri-temp-cold-line" color="secondary" />
                <span>Temp</span>
              </div>
              <div class="roast-profile-editor-completion-criteria-time-box">
                <icon name="ri-time-line" color="primary" />
                <span>Time</span>
              </div>
            </div>
            <div class="roast-profile-editor-completion-criteria-value-section">
              <div>
                <p>End temp</p>
                <div class="roast-profile-editor-input-value">
                  <input type="number" v-model="endTemp" />
                  <span>°F</span>
                </div>
              </div>
              <div>
                <p>End time</p>
                <div class="roast-profile-editor-input-value">9:00</div>
              </div>
            </div>
          </div>
          <cta type="secondary" @click="applyCompletionCriteria">Apply</cta>
        </div>
      </popover>
      <div class="roast-profile-editor-panel-bottom">
        <div
          v-if="!isPointSelected"
          class="roast-profile-editor-add-point"
          @click="addPoint()"
        >
          <icon name="ri-add-line" color="primary" />
          <span class="roast-profile-editor-action-value">Add Point</span>
        </div>
        <div v-if="isPointSelected" class="roast-profile-editor-edit-value">
          <icon
            name="ri-subtract-line"
            color="primary"
            @click="temperatureMinus"
          />
          <div class="roast-profile-editor-input-value">
            <input
              type="number"
              v-model="currentPoint.value"
              @change="updateTemperature($event)"
              v-on:keyup.enter="updateTemperature($event)"
            />
            <span>°F</span>
          </div>
          <icon name="ri-add-line" color="primary" @click="temperaturePlus" />
          <icon name="ri-subtract-line" color="primary" />
          <div class="roast-profile-editor-input-value">1:30</div>
          <icon name="ri-add-line" color="primary" />
          <div class="roast-profile-editor-delete-point" @click="deletePoint">
            <icon name="ri-delete-bin-line" color="primary" />
            <span class="roast-profile-editor-action-value">Delete Point</span>
          </div>
        </div>
        <div class="roast-profile-editor-undo-redo">
          <icon name="ri-arrow-go-back-line" color="primary" />
          <span class="roast-profile-editor-action-value">Undo</span>
          <icon name="ri-arrow-go-forward-line" color="primary" />
          <span class="roast-profile-editor-action-value">Redo</span>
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
  </section>
</template>

<style>
.roast-profile-editor-panel {
  display: flex;
  flex-direction: column;
  width: 692px;
  margin-left: 50px;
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
  align-items: center;
  gap: 1rem;
}
.roast-profile-editor-input-value {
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

.roast-profile-editor-input-value input {
  border: none;
  width: 100%;
  height: 100%;
  padding: 0;
  padding-right: 40px;
  margin-bottom: 0;
  text-align: right;
}
.roast-profile-editor-input-value input::-webkit-outer-spin-button,
.roast-profile-editor-input-value input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
.roast-profile-editor-input-value span {
  position: absolute;
  right: 22px;
  top: 9px;
}
.roast-profile-editor-edit-value i {
  cursor: pointer;
}
.roast-profile-editor-delete-point {
  margin-left: 20px;
  display: flex;
  align-items: center;
  gap: 1rem;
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
  margin-left: 50px;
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
  font-family: Avenir Next;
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
  font-family: Avenir Next;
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
  font-family: Avenir Next;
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
</style>
