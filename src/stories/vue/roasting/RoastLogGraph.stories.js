import RoastLogGraph from '../../../components/Roasting/RoastLogGraph.vue';

export default {
  title: 'Vue/Roasting/RoastLogGraph',
  component: RoastLogGraph,
  argTypes: {
    /**
     * Props
     */
    roastLog: {
      description: 'Roast log record object. <b>NOTE* The information needs to be decrypted before being passed to the component.</b>',
      defaultValue: {
        objectId: 'XjsjsXsar32323',
        measurements: '[{"time":3,"tempX":220016.66666666663,"skin":372.2,"temp":428.03,"slope":-10},{"time":7,"tempX":135488.88888888888,"skin":239.9,"temp":275.88,"slope":-10},{"time":10,"tempX":100300,"skin":184.82,"temp":212.54,"slope":-10},{"time":13,"tempX":102833.33333333331,"skin":188.78,"temp":217.09999999999997,"slope":-10},{"time":16,"tempX":105361.11111111111,"skin":192.73999999999995,"temp":221.65,"slope":-10},{"time":19,"tempX":109616.66666666666,"skin":199.4,"temp":229.31,"slope":-10},{"time":22,"tempX":119044.44444444444,"skin":214.16000000000003,"temp":246.27999999999997,"slope":-10},{"time":25,"tempX":128705.55555555555,"skin":229.28,"temp":263.66999999999996,"slope":-10},{"time":28,"tempX":141588.8888888889,"skin":249.44,"temp":286.86,"slope":-10},{"time":31,"tempX":149522.22222222222,"skin":261.86,"temp":301.14,"slope":-10},{"time":34,"tempX":157227.77777777775,"skin":273.92,"temp":315.00999999999993,"slope":-10},{"time":38,"tempX":163894.44444444444,"skin":284.36,"temp":327.01,"slope":-10},{"time":41,"tempX":170338.8888888889,"skin":294.43999999999994,"temp":338.61,"slope":-10},{"time":44,"tempX":179188.8888888889,"skin":308.3,"temp":354.54,"slope":-43.89545454545454},{"time":47,"tempX":184249.99999999997,"skin":316.22,"temp":363.65,"slope":11.920877378435513},{"time":50,"tempX":189427.77777777778,"skin":324.32000000000005,"temp":372.96999999999997,"slope":47.37515856236786},{"time":53,"tempX":194488.88888888888,"skin":332.24,"temp":382.08,"slope":65.6063689217759},{"time":56,"tempX":198627.77777777778,"skin":338.72,"temp":389.53,"slope":77.06556025369977},{"time":59,"tempX":203227.77777777778,"skin":345.92,"temp":397.80999999999995,"slope":107.4978587099605},{"time":72,"tempX":215877.77777777778,"skin":365.72,"temp":420.58,"slope":114.03041684949537},{"time":76,"tempX":219444.4444444444,"skin":371.3,"temp":426.99999999999994,"slope":105.94007266344886},{"time":100,"tempX":236805.55555555556,"skin":398.4799999999999,"temp":458.25,"slope":95.75428318976466},{"time":104,"tempX":239222.22222222222,"skin":402.26,"temp":462.6,"slope":83.93277911244664},{"time":108,"tempX":240488.88888888888,"skin":404.24,"temp":464.88,"slope":74.13463650034177},{"time":111,"tempX":241749.99999999997,"skin":406.22,"temp":467.1499999999999,"slope":65.3962154477102},{"time":114,"tempX":243705.55555555556,"skin":409.2799999999999,"temp":470.66999999999996,"slope":60.38665755297335},{"time":117,"tempX":244627.77777777778,"skin":410.72,"temp":472.33000000000004,"slope":55.92613123718386},{"time":120,"tempX":245433.3333333333,"skin":411.9799999999999,"temp":473.7799999999999,"slope":51.97611756664388},{"time":123,"tempX":246238.88888888888,"skin":413.24,"temp":475.23,"slope":48.3078947368421},{"time":126,"tempX":247038.8888888889,"skin":414.5,"temp":476.66999999999996,"slope":44.61394736842105},{"time":129,"tempX":248305.55555555556,"skin":416.4799999999999,"temp":478.95,"slope":42.57138157894736}]',
      },
      control: {
        type: 'object',
      },
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { RoastLogGraph },
  template: `
    <roast-log-graph v-bind="$props">
      ${ args.default }
    </roast-log-graph>
  `,
});
