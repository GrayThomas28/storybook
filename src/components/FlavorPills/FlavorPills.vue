<template>
    <div class="flavor-pills-component">
        
    </div>
</template>

<style>
  .flavor-pills-component {
    position: relative;
  }
</style>

<script>
  import { Loader } from '../Loader';
  /**
   * FlavorPills Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.19
   */
  export default {
    name: 'flavor-pills',
    components: {
      Loader,
    },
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
       * @since 1.0.13
       * @var {boolean}
       */
      disabled: {
        type: Boolean,
        default: false,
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
         * Selected flavors (cupping notes).
         * @since 1.0.19
         * @var {array}
         */
        selected: this.value,
        /**
         * Loaded cupping notes catalog.
         * @since 1.0.19
         * @var {array}
         */
        cuppingNotes: [],
      };
    },
    watch: {
      /**
       * Watches value and updates selected.
       * @since 1.0.19
       */
      value() {
        this.selected = this.value;
      },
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
        if ( window.flavorWheelCache )
          return window.flavorWheelCache;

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
    },
  };
</script>