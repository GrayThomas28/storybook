<template>
  <ul class="teammate-list-component teammate-list">
    <li :class="headerCss">
      <strong :class="'teammate-list-count inline-flex align-center justify-center bg-' + countType">
        {{teammateCount}}
      </strong>
      <small class="flex align-center justify-end col">
        <strong><slot></slot></strong>
      </small>
    </li>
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
  </ul>
</template>

<style>
  .teammate-list-component .teammate-list-header {
    margin: 0;
    padding: 2.4rem 1.6rem;
  }
  .teammate-list-component .teammate-list-count {
    flex: 0 0 4.8rem;
    width: 4.8rem;
    height: 4.8rem;
    font-size: 2rem;
    border-radius: 100%;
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
       * Component background color type.
       * @since 1.0.0
       * @var {string}
       */
      type: {
        type: String,
        default: 'default',
        validator: function (value) {
          return [
            'primary',
            'secondary',
            'success',
            'critical',
            'tertiary',
            'alternative',
            'default',
            'light',
            'dark',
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
            'primary',
            'secondary',
            'success',
            'critical',
            'tertiary',
            'default',
            'light',
            'dark',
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
            'alternative',
            'critical',
            'tertiary',
          ];
        },
        validator: function (value) {
          return value.length <= 3;
        },
      },
      /**
       * Count background type.
       * @since 1.0.0
       * @var {string}
       */
      countType: {
        type: String,
        default: 'light',
        validator: function (value) {
          return [
            'primary',
            'secondary',
            'success',
            'critical',
            'tertiary',
            'alternative',
            'default',
            'light',
            'dark',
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
        default: true,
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