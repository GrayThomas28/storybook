import RoastProfileEditor from "../../../components/Roasting/RoastProfileEditor";
import MockChartData from "../../assets/MockChartData.json";

export default {
  title: "Vue/Roasting/RoastProfileEditor",
  component: RoastProfileEditor,
  argTypes: {
    /**
     * v-model prop
     */
    data: {
      type: Array,
      defaultValue: MockChartData.steps,
    },
    /**
     * Props
     */
    xAxisLabel: {
      type: String,
      defaultValue: "Timeline",
    },
    yAxisLabel: {
      type: String,
      defaultValue: "Temperature",
    },
    xKey: {
      type: String,
      defaultValue: "time",
    },
    yKey: {
      type: String,
      defaultValue: "value",
    },
    width: {
      type: String, 
      defaultValue: "690px"
    },
    height: {
      type: String, 
      defaultValue: "446px"
    },
  },
  args: {
    default: "Item content (<b>HTML</b>)",
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { RoastProfileEditor },
  template: `
    <div id="app">
      <roast-profile-editor v-bind="lineChartProps" v-model="exampleData"></roast-profile-editor>
    </div>
  `,
  data: () => ({
    exampleData: [],
  }),
  computed: {
    lineChartProps() {
      return {
        xAxisLabel: this.xAxisLabel,
        yAxisLabel: this.yAxisLabel,
        xKey: this.xKey,
        yKey: this.yKey,
      };
    },
  },
  created() {
    this.resetExampleData();
  },
  methods: {
    resetExampleData() {
      this.exampleData = [
        {
          name: "Roast Profile Editor",
          values: this.data.map((step) => ({
            time: step.time,
            value: step.temp,
          })),
        },
      ];
    },
  },
  watch: {
    data() {
      this.resetExampleData();
    },
  },
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> RoastProfileEditor <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});
