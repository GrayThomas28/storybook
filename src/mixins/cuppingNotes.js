/**
 * roastLog mixin.
 * it can be used on components that uses cuppingNotes.
 * has methods that helps to get and parse data.
 *
 * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
 * @version 1.0.19
 *
 */
export default {
  props: {
    /**
     * Selected flavors (cupping notes)
     * @since 1.0.19
     * @var {array}
     */
    value: {
      type: Array,
      default() {
        return [];
      },
    },
    /**
     * Base url domain (can be changed to switch environments).
     * @since 1.0.19
     * @var {string}
     */
    apiUrl: {
      type: String,
      default: 'https://store.bellwethercoffee.com/',
    },
    /**
     * Endpoint
     * @since 1.0.19
     * @var {string}
     */
    endpoint: {
      type: String,
      default: 'wp-json/bellwether/v2/cupping-notes',
    },
    /**
     *
     * Allows click events.
     * @since 1.0.15
     * @var {String}
     */
    field: {
      type: String,
      default: 'id',
    },
  },
  data() {
    return {
      /**
       * Selected flavors (cupping notes). could be any of the 4 formats allowed
       * i.e. param field like id
       * @since 1.0.19
       * @var {array}
       */
      selectedItems: this.value,
      /**
       * Selected flavors (cupping notes). this is the actual cupping notes object.
       * @since 1.0.19
       * @var {array}
       */
      selected: [],
    };
  },
  computed: {

  },
  methods: {
    /**
     * fetch data from api.
     * @since 1.0.15
     * @return {array}
     */
    async fetchData() {
      try {
        const response = await fetch( this.apiUrl + this.endpoint, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json'
            },
        } );
        let data = await response.json();

        return data;
      } catch (e) {
        console.error( 'Flavor Wheel: Failed to request cupping notes from Beacon API.', e );
      }
    },
    /**
     * get data from cache, session or api call, store data.
     * @since 1.0.15
     * @return {array}
     */
    async requestData() {
      // Check if we have the data already loaded on window
      if ( window.flavorWheelCache ) return window.flavorWheelCache;

      // Check if we have the data already loaded on session
      if ( window.sessionStorage && window.sessionStorage.getItem('flavorWheelDataV2')) {
          window.flavorWheelCache =  JSON.parse(window.sessionStorage.getItem('flavorWheelDataV2'));
          return window.flavorWheelCache;
      }
      // fetch data from api.
      const data = await this.fetchData();

      if (data && Object.keys(data).length >= 1) {
        window.sessionStorage.setItem('flavorWheelDataV2', JSON.stringify(data));
        window.flavorWheelCache = data;
      }

      return window.flavorWheelCache;
    },
    /**
     * finds selected objects from props value and store it into internal data.
     * @since 1.0.15
     */
    pushSelected(callback) {
      this.selectedItems.forEach(selected => {
        let item = this.nodes.find(x => callback(x, selected));
        if (item) {
          this.selected.push(item);
        }
      });
    },
    /**
     * depending on field prop it transform elements to objects.
     * @since 1.0.15
     */
    setSelected() {
      this.selected = [];
      switch (this.field) {
        case 'id':
          this.pushSelected((x, selected) => x.nodeId === selected);
          break;
        case 'name':
          this.pushSelected((x, selected) => x.admin_name === selected);
          break;
        case 'slug':
          this.pushSelected((x, selected) => x.slug === selected);
          break;
        case 'object':
          this.pushSelected((x, selected) => x.nodeId === selected.ID);
          break;
        default:
          this.pushSelected((x, selected) => x.nodeId === selected);
          break;
      }
    },
    /**
     * selected nodes format and return formatted data.
     * @since 1.0.15
     * @return {array}
     */
    selectedNodes() {
      switch (this.field) {
        case 'id':
          return this.selected.map(node => node.nodeId);
        case 'name':
          return this.selected.map(node => node.admin_name);
        case 'slug':
          return this.selected.map(node => node.slug);
        case 'object':
          return this.selected;
        default:
          return this.selected.map(node => node.nodeId);
      }
    },
  },
};
