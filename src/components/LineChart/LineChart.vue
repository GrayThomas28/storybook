<template>
  <div :class="classes">
    <slot></slot>
  </div>
</template>

<script>
import _ from "lodash";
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
  timeYear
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
  format: d3format
};

export default {
  name: "line-chart",
  props: {
    chartId: {
      type: String,
      default: () => `linechart-${Date.now()}`
    },
    colors: { type: Array, default: () => d3.schemeCategory10 },
    width: { type: String, default: "690px" },
    height: { type: String, default: "446px" },
    xAxisLabel: { type: String, default: null },
    yAxisLabel: { type: String, default: null },
    xKey: { type: String, required: true /* time */ },
    yKey: { type: String, required: true /* temp */ },
    interval: { type: String, default: "second" },
    data: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    ordinalColors() {
      return d3.scaleOrdinal(this.colors);
    },
    chartStyle() {
      return {
        width: this.width,
        height: this.height
      };
    },
    hasData() {
      return this.data.length !== 0;
    },
    hasXKey() {
      return !!this.xKey;
    },
    hasYKey() {
      return !!this.yKey;
    },
    isChartOptionsValid() {
      return this.hasData && this.hasXKey && this.hasYKey;
    },
    chartData() {
      return _.map(this.data, o => ({
        ...o,
        values: _.map(o.values, d => ({
          x: d[this.xKey],
          y: +d[this.yKey]
        }))
      }));
    },
    chartHeight() {
      return this.$refs.chart.clientHeight;
    },
    chartWidth() {
      return this.$refs.chart.clientWidth;
    },
    xAxisMax() {
      return _.max(this.chartData.map(({ values }) => values.length));
    },
    longestSeries() {
      return _.find(this.chartData, d => d.values.length === this.xAxisMax);
    }
  },
  watch: {
    data() {
      this.renderChart();
    }
  },
  methods: {
    multiDateFormat(date, i = this.getIndexOfFocusPoint(date)) {
      const formatBy = {
        day: d3.timeFormat("%b %d"),
        week: d3.timeFormat(`Week ${i + 1}`),
        month: d3.timeFormat("%B"),
        quarter: d3.timeFormat(`Quarter ${i + 1}`),
        year: d3.timeFormat("%Y")
      };
      const formatter = formatBy[this.interval];
      return formatter && _.escape(formatter(date));
    },

    getDatumInSeries({ series: { values }, xPoint, focusPoint }) {
      const bisectDate = d3.bisector(d => d.x).left;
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
    getDateSansTime(date) {
      return `${date.getDate()}-${date.getMonth()}-${date.getFullYear()}`;
    },
    getIndexOfFocusPoint(focusPoint) {
      const { getDateSansTime, longestSeries } = this;
      return _.findIndex(
        longestSeries.values,
        d => getDateSansTime(d.x) === getDateSansTime(focusPoint)
      );
    },
    renderChart() {
      const c = this;
      const {
        ordinalColors: colors,
        chartData: data,
        isChartOptionsValid,
        chartId,
        chartWidth,
        chartHeight,
        getDatumInSeries,
        multiDateFormat,
        longestSeries,
        xAxisLabel,
        yAxisLabel
      } = c;
      if (!isChartOptionsValid) return;

      const axisOffset = 16;
      const labelOffset = 21 * 1.75 + axisOffset;

      const margin = {
        top: 30,
        left: 30 + (yAxisLabel ? labelOffset : 0),
        right: 30,
        bottom: 30 + (xAxisLabel ? labelOffset : 0)
      };
      const width = chartWidth - margin.left - margin.right;
      const height = chartHeight - margin.top - margin.bottom;

      /* Scales */
      const xScale = d3
        .scaleLinear()
        .domain(d3.extent(longestSeries.values, d => d.x))
        .range([0, width]);

      const yScale = d3
        .scaleLinear()
        .domain([0, 500])
        .range([height - 0, 0]);

      /* draw line fn for each series */
      const drawLine = ({ values }) =>
        d3
          .line()
          .x(d => xScale(d.x))
          .y(d => yScale(d.y))(values);

      /* remove previously rendered, if any */
      d3.select(`#${chartId} svg`).remove();
      d3.select(`#${chartId} div`).remove();

      /* SVG */
      const svg = d3
        .select(`#${chartId}`)
        .append("svg")
        .attr("width", width + margin.left + margin.right + "px")
        .attr("height", height + margin.top + margin.bottom + "px");

      /* position main g element */
      const g = svg
        .append("g")
        .attr("transform", `translate(${margin.left}, ${margin.top})`);

      /* add axes */
      const xAxis = d3
        .axisBottom(xScale)
        .tickSize(-height)
        .ticks(9)
        .tickFormat((time, index) => {
          const minutes = Math.floor(time / 60);
          const seconds = time - minutes * 60;

          function str_pad_left (string, pad, length) {
            return (new Array(length+1).join(pad)+string).slice(-length);
          };

          return str_pad_left(minutes,'0',2)+':'+str_pad_left(seconds,'0',2)
        })

      g.append("g")
        .attr("class", "x axis")
        .attr("transform", `translate(0, ${height})`)
        .call(xAxis)
        .selectAll("text")
        .attr("y", axisOffset);

      const yAxis = d3
        .axisLeft(yScale)
        .tickSize(-width)
        .ticks(10)
        .tickFormat(value => {
          return `${value}°`
        })
        .scale(yScale.nice());

      g.append("g")
        .attr("class", "y axis")
        .call(yAxis)
        .selectAll("text")
        .attr("x", -axisOffset);

      /* add series lines */
      const lines = g.append("g").attr("class", "lines");

      const series = lines
        .selectAll(".line-group")
        .data(data)
        .enter()
        .append("g")
        .attr("class", "line-group");

      series
        .append("path")
        .attr("class", "line")
        .attr("d", d => drawLine(d))
        .style("stroke", "#00C5FF")

      g.selectAll("myCircles")
        .data(data[0].values)
        .enter()
        .append("circle")
        .attr("class", "dot")
        .attr("cx", function(d) { return xScale(d.x) })
        .attr("cy", function(d) { return yScale(d.y) })
        .attr("r", 5)

      const overlay = g.append("rect");
      overlay
        .attr("class", "overlay")
        .attr("width", width)
        .attr("height", height)
        .on("mousemove", function() {
          const [mouseX] = d3.mouse(this);
          const xPoint = xScale.invert(mouseX);
          const focusDataPoints = []; /* all dots on focused xAxis */

          g.selectAll(".dot-hover").remove(); /* remove rendered dots */

          /* determine focus point from mouse hover X */
          const { x: focusPoint } = getDatumInSeries({
            series: longestSeries,
            xPoint
          });

          /* for each series, render dot */
          data.forEach((series, i) => {
            const d = getDatumInSeries({ series, xPoint, focusPoint });
            if (!d) return; /* skip if not focus point */
            focusDataPoints.push({
              ...d,
              series: series.name,
              color: colors(i)
            });

            /* dot on focus point */
            const circleRadius = 7.5;
            g.append("g")
              .attr("class", "dot-hover")
              .append("circle")
              .attr("cx", xScale(d.x))
              .attr("cy", yScale(d.y))
              .attr("r", circleRadius);
          });
        })
        .on("mouseout", function() {
          const [mouseX, mouseY] = d3.mouse(this);
          const maxWidth = overlay.node().getAttribute("width");
          const maxHeight = overlay.node().getAttribute("height");
          /* remove dots */
          if (
            mouseX < 0 ||
            mouseX >= maxWidth ||
            mouseY < 0 ||
            mouseY >= maxHeight
          ) {
            g.selectAll(".dot-hover").remove();
          }
        });
    }
  },
  mounted() {
    this.renderChart();
  }
};
</script>

<template>
  <section data-root>
    <div class = "data-line-chart" :id="chartId" ref="chart" :style="chartStyle">
      <div v-if="!isChartOptionsValid" class="invalid-options">
        <div>Line Chart</div>
        <div v-if="!hasData">No chart data provided</div>
        <div v-if="!hasXKey">No x-axis key defined for data</div>
        <div v-if="!hasYKey">No y-axis key defined for data</div>
      </div>
    </div>
  </section>
</template>

<style>
  .data-line-chart {
    font-size: 0.875rem;
    position: relative;
  }
  .invalid-options {
    border: 1px solid red;
    padding: 1rem;
  }
  .overlay {
    fill: none;
    pointer-events: all;
  }
  .line {
    stroke-width: 2;
    fill: none;
  }
  .tick line {
    stroke: #EEEEEE;
  }
  .axis .tick text {
    font-family: Avenir Next;
    font-style: normal;
    font-weight: 600;
    font-size: 14px;
    line-height: 20px;
    color: black;
  }
  .domain {
    display: none;
  }
  
  .line-graph-label {
    font-size: 0.625rem;
    text-transform: uppercase;
    fill: red;
  }

  .dot-hover circle {
    fill: white;
    stroke-width: 1.93139px;
    stroke: black;
  }

  .dot {
    fill: white;
    stroke: black;
    stroke-width: 1.65545px;
  }
</style>
