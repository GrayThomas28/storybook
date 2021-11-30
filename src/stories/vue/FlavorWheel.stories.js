import FlavorWheel from '../../components/FlavorWheel/FlavorWheel.vue';

export default {
  title: 'Vue/FlavorWheel',
  component: FlavorWheel,
  argTypes: {
    /**
     * Props
     */
    cuppingNotes: {
      description: 'Array of cupping notes',
      defaultValue: {
        name: 'base',
        children: [
          {
            name: 'Fruity',
            color: '#da1f24',
            children: [
              {
                name: 'Berry',
                color: '#de4b52',
                children: [
                  {
                    name: 'Blackberry',
                    color: '#3e0316',
                    size: 1,
                  },
                  {
                    name: 'Raspberry',
                    color: '#e52a68',
                    size: 1,
                  },
                  {
                    name: 'Blueberry',
                    color: '#6469af',
                    size: 1,
                  },
                  {
                    name: 'Strawberry',
                    color: '#f02d34',
                    size: 1,
                  },
                ]
              },
              {
                name: 'Dried fruit',
                color: '#ca4a44',
                children: [
                  {
                    name: 'Raisin',
                    color: '#b43b54',
                    size: 1,
                  },
                  {
                    name: 'Prune',
                    color: '#a4456e',
                    size: 1,
                  },
                ]
              },
              {
                name: 'Other fruit',
                color: '#f2684b',
                children: [
                  {
                    name: 'Coconut',
                    color: '#d07d37',
                    size: 1,
                  },
                  {
                    name: 'Cherry',
                    color: '#e73351',
                    size: 1,
                  },
                  {
                    name: 'Pomegranate',
                    color: '#e65757',
                    size: 1,
                  },
                  {
                    name: 'Pineapple',
                    color: '#f99a18',
                    size: 1,
                  },
                  {
                    name: 'Grape',
                    color: '#aeba2b',
                    size: 1,
                  },
                  {
                    name: 'Apple',
                    color: '#4dbb46',
                    size: 1,
                  },
                  {
                    name: 'Peach',
                    color: '#f68a5b',
                    size: 1,
                  },
                  {
                    name: 'Pear',
                    color: '#baa635',
                    size: 1,
                  },
                ]
              },
              {
                name: 'Citrus fruit',
                color: '#f7a129',
                children: [
                  {
                    name: 'Grapefruit',
                    color: '#f26354',
                    size: 1,
                  },
                  {
                    name: 'Orange',
                    color: '#e1641f',
                    size: 1,
                  },
                  {
                    name: 'Lemon',
                    color: '#fde404',
                    size: 1,
                  },
                  {
                    name: 'Lime',
                    color: '#7eb239',
                    size: 1,
                  },
                ]
              },
            ]
          },
          {
            name: 'Sour/Fermented',
            color: '#ebb20f',
            children: [
              {
                name: 'Sour',
                color: '#e1c217',
                children: [
                  {
                    name: 'Alcohol/Fermented',
                    color: '#9fa81a',
                    size: 1,
                  },
                  {
                    name: 'Acetic acid',
                    color: '#94a66f',
                    size: 1,
                  },
                  {
                    name: 'Butyric acid',
                    color: '#d0b34d',
                    size: 1,
                  },
                  {
                    name: 'Isovaleric acid',
                    color: '#8db746',
                    size: 1,
                  },
                  {
                    name: 'Citric acid',
                    color: '#f9ee01',
                    size: 1,
                  },
                  {
                    name: 'Malic acid',
                    color: '#c2b909',
                    size: 1,
                  },
                ]
              },
              {
                name: 'Alcohol/Fermented',
                color: '#b09832',
                children: [
                  {
                    name: 'Winey',
                    color: '#8f1a52',
                    size: 1,
                  },
                  {
                    name: 'Whiskey',
                    color: '#b34038',
                    size: 1,
                  },
                  {
                    name: 'Fermented',
                    color: '#bb9330',
                    size: 1,
                  },
                  {
                    name: 'Overripe',
                    color: '#8b643a',
                    size: 1,
                  },
                ]
              }
            ]
          },
          {
            name: 'Green/Vegetative',
            color: '#167a2d',
            children: [
              {
                name: 'Olive oil',
                color: '#a4b126',
                size: 1,
              },
              {
                name: 'Raw',
                color: '#6f8932',
                size: 1,
              },
              {
                name: 'Green/Vegetative',
                color: '#3aa253',
                children: [
                  {
                    name: 'Under-ripe',
                    color: '#a3bc2b',
                    size: 1,
                  },
                  {
                    name: 'Peapod',
                    color: '#62ab3c',
                    size: 1,
                  },
                  {
                    name: 'Fresh',
                    color: '#00a654',
                    size: 1,
                  },
                  {
                    name: 'Dark green',
                    color: '#038548',
                    size: 1,
                  },
                  {
                    name: 'Vegetative',
                    color: '#27b34c',
                    size: 1,
                  },
                  {
                    name: 'Hay-like',
                    color: '#a3a931',
                    size: 1,
                  },
                  {
                    name: 'Herb-like',
                    color: '#79c141',
                    size: 1,
                  },
                ]
              },
              {
                name: 'Beany',
                color: '#5e997f',
                size: 1,
              }
            ]
          },
          {
            name: 'Other',
            color: '#10a3b4',
            children: [
              {
                name: 'Papery/Musty',
                color: '#9eb1b6',
                children: [
                  {
                    name: 'Stale',
                    color: '#8a8c90',
                    size: 1,
                  },
                  {
                    name: 'Cardboard',
                    color: '#bcb175',
                    size: 1,
                  },
                  {
                    name: 'Papery',
                    color: '#ffffff',
                    size: 1,
                  },
                  {
                    name: 'Woody',
                    color: '#744f00',
                    size: 1,
                  },
                  {
                    name: 'Moldy/Damp',
                    color: '#a3a36f',
                    size: 1,
                  },
                  {
                    name: 'Musty/Dusty',
                    color: '#cab683',
                    size: 1,
                  },
                  {
                    name: 'Musty/Earthy',
                    color: '#978945',
                    size: 1,
                  },
                  {
                    name: 'Animalic',
                    color: '#9c977e',
                    size: 1,
                  },
                  {
                    name: 'Meaty/Brothy',
                    color: '#cd7b69',
                    size: 1,
                  },
                  {
                    name: 'Phenolic',
                    color: '#dc6469',
                    size: 1,
                  },
                ]
              },
              {
                name: 'Chemical',
                color: '#77bfcb',
                children: [
                  {
                    name: 'Bitter',
                    color: '#7fa99c',
                    size: 1,
                  },
                  {
                    name: 'Salty',
                    color: '#dff1fd',
                    size: 1,
                  },
                  {
                    name: 'Medicinal',
                    color: '#7b9bae',
                    size: 1,
                  },
                  {
                    name: 'Petroleum',
                    color: '#00a0b7',
                    size: 1,
                  },
                  {
                    name: 'Skunky',
                    color: '#5e777a',
                    size: 1,
                  },
                  {
                    name: 'Rubber',
                    color: '#110c0b',
                    size: 1,
                  },
                ]
              },
            ]
          },
          {
            name: 'Roasted',
            color: '#c94a30',
            children: [
              {
                name: 'Pipe tobacco',
                color: '#caa464',
                size: 1,
              },
              {
                name: 'Tobacco',
                color: '#e0bd7d',
                size: 1,
              },
              {
                name: 'Burnt',
                color: '#be8562',
                children: [
                  {
                    name: 'Acrid',
                    color: '#b9a448',
                    size: 1,
                  },
                  {
                    name: 'Ashy',
                    color: '#889994',
                    size: 1,
                  },
                  {
                    name: 'Smoky',
                    color: '#a0743a',
                    size: 1,
                  },
                  {
                    name: 'Brown, Roast',
                    color: '#884810',
                    size: 1,
                  },
                ]
              },
              {
                name: 'Cereal',
                color: '#dfaf62',
                children: [
                  {
                    name: 'Grain',
                    color: '#b6906f',
                    size: 1,
                  },
                  {
                    name: 'Malt',
                    color: '#ec9c5f',
                    size: 1,
                  },
                ]
              },
            ]
          },
          {
            name: 'Spices',
            color: '#ae213f',
            children: [
              {
                name: 'Pungent',
                color: '#794652',
                size: 1,
              },
              {
                name: 'Pepper',
                color: '#cc3b41',
                size: 1,
              },
              {
                name: 'Brown spice',
                color: '#b14c56',
                children: [
                  {
                    name: 'Anise',
                    color: '#c78a34',
                    size: 1,
                  },
                  {
                    name: 'Nutmeg',
                    color: '#8c2a2d',
                    size: 1,
                  },
                  {
                    name: 'Cinnamon',
                    color: '#e6772c',
                    size: 1,
                  },
                  {
                    name: 'Clove',
                    color: '#a16c59',
                    size: 1,
                  },
                ]
              },
            ]
          },
          {
            name: 'Nutty/Cocoa',
            color: '#a77b63',
            children: [
              {
                name: 'Nutty',
                color: '#c78869',
                children: [
                  {
                    name: 'Peanuts',
                    color: '#d5ac17',
                    size: 1,
                  },
                  {
                    name: 'Hazelnut',
                    color: '#9c5432',
                    size: 1,
                  },
                  {
                    name: 'Almond',
                    color: '#c99f82',
                    size: 1,
                  },
                ]
              },
              {
                name: 'Cocoa',
                color: '#bc764b',
                children: [
                  {
                    name: 'Chocolate',
                    color: '#682a18',
                    size: 1,
                  },
                  {
                    name: 'Dark chocolate',
                    color: '#470604',
                    size: 1,
                  },
                ]
              },
            ]
          },
          {
            name: 'Sweet',
            color: '#e55831',
            children: [
              {
                name: 'Brown sugar',
                color: '#d55959',
                children: [
                  {
                    name: 'Molasses',
                    color: '#300c0f',
                    size: 1,
                  },
                  {
                    name: 'Mapple syrup',
                    color: '#af341f',
                    size: 1,
                  },
                  {
                    name: 'Caramelized',
                    color: '#d78922',
                    size: 1,
                  },
                  {
                    name: 'Honey',
                    color: '#da5c1c',
                    size: 1,
                  },
                ]
              },
              {
                name: 'Vanilla',
                color: '#f8997e',
                size: 1,
              },
              {
                name: 'Vanillin',
                color: '#f37673',
                size: 1,
              },
              {
                name: 'Overall sweet',
                color: '#e75a67',
                size: 1,
              },
              {
                name: 'Sweet Aromatics',
                color: '#d1535f',
                size: 1,
              },
            ]
          },
          {
            name: 'Floral',
            color: '#da0f69',
            children: [
              {
                name: 'Black Tea',
                color: '#965e6c',
                size: 1,
              },
              {
                name: 'Floral',
                color: '#e0729b',
                children: [
                  {
                    name: 'Chamomile',
                    color: '#f89f18',
                    size: 1,
                  },
                  {
                    name: 'Rose',
                    color: '#f05977',
                    size: 1,
                  },
                  {
                    name: 'Jasmine',
                    color: '#f6f1bd',
                    size: 1,
                  },
                ]
              },
            ]
          },
        ]
      },
      control: {
        type: 'array',
      },
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { FlavorWheel },
  template: `
    <div class="flex justify-center">
      <flavor-wheel v-bind="$props">${ args.default }</flavor-wheel>
    </div>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> FlavorWheel <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});
