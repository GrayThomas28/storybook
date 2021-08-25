<template>
  <div class="teammate-list-component teammate-list">
    <div :class="headerCss">
      <div class="col-3 col-sm-1">
        <div class="teammate-list-count-wrapper flex justify-center">
          <div :class="'teammate-list-count inline-flex align-center justify-center rounded-circle bg-' + countType">
            <strong>{{teammateCount}}</strong>
          </div>
        </div>
      </div>
      <div class="col-9 col-sm-11 flex align-center">
        <strong>Teammates</strong>
      </div>
    </div>
    <teammate-card
      v-for="(teammate, index) in teammates"
      v-bind:key="teammate.key"
      :teammate="teammate"
      :type="type"
      :text-type="textType"
      :initials-type="getInitiaslType(index)"
      initials-text-type="white"
      :show-id="showId"
      :show-email="showEmail"
      :show-roles="showRoles"
      @click="onClick"
    />
  </div>
</template>

<style>
  .teammate-list-component .teammate-list-header {
    padding: 10px 0;
  }
  .teammate-list-component .teammate-list-count {
    width: 45px;
    height: 45px;
  }
</style>

<script>
  import TeammateCard from './TeammateCard';
  /**
   * Teammate list display component.
   * 
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'teammate-list',
    components: {
      TeammateCard,
    },
    props: {
      /**
       * Array of teammate model object.
       * @since 1.0.0
       * @var {array}
       */
      teammates: {
        type: Array,
        default() {
          return [];
        },
      },
      /**
       * Component color type.
       * @since 1.0.0
       * @var {string}
       */
      type: {
        type: String,
        default: 'white',
        validator: function (value) {
          return [
            'input',
            'soft',
            'primary',
            'secondary',
            'tertiary',
            'success',
            'critical',
            'black',
            'white',
            'grey',
            'blue',
            'dark-grey',
            'true-black',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * Text color type.
       * @since 1.0.0
       * @var {string}
       */
      textType: {
        type: String,
        default: 'default',
        validator: function (value) {
          return [
            'default',
            'primary',
            'secondary',
            'tertiary',
            'success',
            'critical',
            'black',
            'white',
            'grey',
            'blue',
            'dark-grey',
            'true-black',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * List of initials background color type. Up to 3.
       * @since 1.0.0
       * @var {string}
       */
      initialsTypes: {
        type: Array,
        default(){
          return [
            'tertiary',
            'secondary',
            'blue',
          ];
        },
        validator: function (value) {
          return value.length <= 3;
        },
      },
      /**
       * List of initials background color type. Up to 3.
       * @since 1.0.0
       * @var {string}
       */
      countType: {
        type: String,
        default: 'soft',
        validator: function (value) {
          return [
            'default',
            'input',
            'soft',
            'primary',
            'secondary',
            'tertiary',
            'success',
            'critical',
            'black',
            'white',
            'grey',
            'blue',
            'dark-grey',
            'true-black',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * Flag that indicates if id should be visible.
       * @since 1.0.0
       * @var {bool}
       */
      showId: {
        type: Boolean,
        default: false,
      },
      /**
       * Flag that indicates if email should be visible.
       * @since 1.0.0
       * @var {bool}
       */
      showEmail: {
        type: Boolean,
        default: false,
      },
      /**
       * Flag that indicates if roles should be visible.
       * @since 1.0.0
       * @var {bool}
       */
      showRoles: {
        type: Boolean,
        default: false,
      },
    },
    data() {
      return {
        /**
         * Initial type index.
         * @since 1.0.0
         * @var {int}
         */
        initialsTypeIndex: 0,
      };
    },
    computed:
    {
      /**
       * Returns teammates count.
       * @since 1.0.0
       * 
       * @return {number}
       */
      teammateCount() {
        return this.teammates.length;
      },
      /**
       * Returns list of CSS classes to apply to header.
       * @since 1.0.0
       * 
       * @return {array}
       */
      headerCss() {
        return [
          'teammate-list-header border-soft border-bottom row',
          'bg-' + this.type,
          'color-' + this.textType,
        ];
      },
    },
    watch: {
      /**
       * Reset initials type index on teammates changes.
       * @since 1.0.0
       */
      teammates() {
        this.initialsTypeIndex = 0;
      },
    },
    methods: {
      /**
       * Returns initials type based on passed index.
       * @since 1.0.0
       * 
       * @param {number} index
       * 
       * @return {string}
       */
      getInitiaslType(index) {
        index++;
        if (this.initialsTypes.length === 3 && index % 3 === 0 ) {
          return this.initialsTypes[2];
        } else if (this.initialsTypes.length >= 2 && index % 2 === 0 ) {
          return this.initialsTypes[1];
        } else if (this.initialsTypes.length >= 1 ) {
          return this.initialsTypes[0];
        } 
        return 'tertiary';
      },
      /**
       * Listens to click event an emits teammate id.
       * @since 1.0.0
       * 
       * @param {number} teammateId
       */
      onClick(teammateId) {
        this.$emit('click', teammateId);
        this.$emit('select', teammateId);
      },
    },
  }
</script>  