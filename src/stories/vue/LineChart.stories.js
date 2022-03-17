import LineChart from '../../components/LineChart/LineChart.vue';
import MockChartData from '../assets/MockChartData.json';

export default {
  title: 'Vue/LineChart',
  component: LineChart,
  argTypes: {
    data: {
      type: Array,
      defaultValue: MockChartData.steps,
    }
  }
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { LineChart },
  template: `
    <div id="app">
      <line-chart v-bind="lineChartProps"></line-chart>
    </div>
  `,
  computed:{
    tempData() {
      return [
        {
          name: 'Line Chart',
          values: this.data.map((step) => ({
            time: step.time,
            value: step.temp,
          }))
        }
      ];
  },
  lineChartProps(){
    return {
      xAxisLabel: 'Timeline',
      yAxisLabel: 'Temperature',
      xKey: 'time',
      yKey: 'value',
      interval: 'second',
      data: this.tempData
    }
  }
  }
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> LineChart <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});
