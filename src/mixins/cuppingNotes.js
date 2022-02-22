/**
 * cuppingNotes mixin.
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
     * @since 1.0.19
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
      /**
       * Selected flavors (cupping notes). only the last child of each tree.
       * @since 1.0.19
       * @var {array}
       */
      selectedTree: [],
      /**
       * Loaded cupping notes catalog.
       * @since 1.0.19
       * @var {array}
       */
      cuppingNotes: [],
      /**
       * this will have the resume of the promise to get the data after other
       * component gets the data sends an event to tell data is ready.
       * @since 1.0.19
       * @var {function}|{null}
       */
      resumePromise: null,
    };
  },
  computed: {
    /**
     * constant name that will be used on the events for getting cuppingnotes from api.
     * @since 1.0.19
     * @return {string}
     */
    cuppinNotesEventName: () =>  'isRequestingCuppingNotesEvent',
  },
  methods: {
    /**
     * fetch data from api.
     * @since 1.0.19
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
     * @since 1.0.19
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

      // check that only one component is making petition to api.
      if (window.isRequestingCuppingNotes) {
        await (async () => {
          return new Promise((res) => {
            this.resumePromise = () => res(true);
          });
        })();
        // call again the function so it can get cuppingnotes from cache or sessionStorage.
        return this.requestData();
      }

      // fetch data from api.
      window.isRequestingCuppingNotes = true;
      const data = await this.fetchData();

      if (data && Object.keys(data).length >= 1) {
        window.sessionStorage.setItem('flavorWheelDataV2', JSON.stringify(data));
        window.flavorWheelCache = data;
      }
      window.isRequestingCuppingNotes = false;
      window.dispatchEvent(new Event(this.cuppinNotesEventName))

      return window.flavorWheelCache;
    },
    /**
     * finds an object within a given tree element with a given comparison callback.
     * @since 1.0.19
     * @param {object} element
     * @param {function} comparison
     * @return {object}|{null}
     */
    findInTree(element, comparison) {
      if (comparison(element)) {
        return element;
      } else if (element.children != null) {
        let found = null
        for (let i=0; found == null && i < element.children.length; i++) {
          found = this.findInTree(element.children[i], comparison);
        }
        return found;
      }
      return null;
    },
    /**
     * finds selected objects from props value and store it into internal data.
     * @param {function} callback
     * @since 1.0.19
     */
    pushSelected(callback) {
      this.selectedItems.forEach(selected => {
        let item = this.findInTree(
          {children: this.cuppingNotes},
          x => callback(x, selected)
        );
        if (item) this.selected.push(item);
      });
    },
    /**
     * depending on field prop it transform elements to objects.
     * @since 1.0.19
     */
    setSelectedTree() {
      this.selectedTree = [...this.selected];
      this.selected.forEach(node => {
        this.selectedTree = this.selectedTree.filter(x => x.ID != node.parent_id);
      });
    },
    /**
     * depending on field prop it transform elements to objects.
     * @since 1.0.19
     */
    setSelected() {
      this.selected = [];
      switch (this.field) {
        case 'id':
          this.pushSelected((x, selected) => x.ID === selected);
          break;
        case 'name':
          this.pushSelected((x, selected) => x.admin_name === selected);
          break;
        case 'slug':
          this.pushSelected((x, selected) => x.slug === selected);
          break;
        case 'object':
          this.pushSelected((x, selected) => x.ID === selected.ID);
          break;
        default:
          this.pushSelected((x, selected) => x.ID === selected);
          break;
      }
    },
    /**
     * selected nodes format and return formatted data.
     * @since 1.0.19
     * @return {array}
     */
    selectedNodes() {
      switch (this.field) {
        case 'id':
          return this.selected.map(node => node.ID);
        case 'name':
          return this.selected.map(node => node.admin_name);
        case 'slug':
          return this.selected.map(node => node.slug);
        case 'object':
          return this.selected;
        default:
          return this.selected.map(node => node.ID);
      }
    },
    /**
     * removes a given node from selected array.
     * @since 1.0.19
     * @param {object} node
     */
    removeNode(node) {
      this.selected = this.selected.filter(x => x.ID !== node.ID);
    },
    /**
     * method that will be used on the api call listener.
     * this will call the resumePromise if exists
     * (if it was actually waiting for data)
     * @since 1.0.19
     */
    handleRequestingCuppingNodesEvent() {
      if (this.resumePromise) this.resumePromise();
    },
  },
  created () {
    window.addEventListener(this.cuppinNotesEventName, this.handleRequestingCuppingNodesEvent);
  },
  destroyed () {
    window.removeEventListener(this.cuppinNotesEventName, this.handleRequestingCuppingNodesEvent);
  },
};
