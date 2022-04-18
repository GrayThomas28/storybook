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
      defaultValue: MockChartData,
    },
    labels: {
      type: Object,
      defaultValue: {
        addPoint: "Add Point",
        chargeTemp: "Charge Temp",
        completionCriteria: "Completion Criteria",
        undo: "Undo",
        redo: "Redo",
        temp: "Temp",
        time: "Time",
        endTemp: "End temp",
        endTime: "End time",
        apply: "Apply"
      },
    },
    terminationCriteria: {
      type: Number,
      defaultValue: 0,
    },
    xKey: {
      type: String,
      defaultValue: "time",
    },
    yKey: {
      type: String,
      defaultValue: "temp",
    },
    minWidth: {
      description: 'Number that indicates container canvas min width',
      control: {
        type: 'text',
      },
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
      <roast-profile-editor
        v-bind="lineChartProps"
        :terminationCriteria.sync="options.terminationCriteria"
        v-model="exampleData"
      ></roast-profile-editor>
    </div>
  `,
  data: () => ({
    exampleData: MockChartData,
    options: {
      terminationCriteria: 0,
    },
  }),
  computed: {
    lineChartProps() {
      return {
        xKey: this.xKey,
        yKey: this.yKey,
        minWidth: this.minWidth,
        labels: this.labels,
      };
    },
  },
  created() {
    this.options = {
      terminationCriteria: this.terminationCriteria,
    };
  },
  watch: {
    'terminationCriteria'() {
      this.options = {
        ...this.options,
        terminationCriteria: this.terminationCriteria,
      };
    }
  },
});