<template>
  <div
    id="roast-profile-list"
    class="roast-profile-list"
  >
    <div
      v-for="roastProfile in roastProfiles"
      v-bind:key="roastProfile.key"
      class="roast-profile-card-wrapper flex align-center border-soft border-bottom"
    >
      <checkbox
        v-if="enableSelection"
        v-model="selectedRoastProfiles"
        name="roast-profile-list"
        :val="roastProfile._id"
        @change="onChange"
      />
      <roast-profile-card
        :roast-profile="roastProfile"
        :show-start-roast="showStartRoast"
        :type="type"
        :cta-type="ctaType"
        :is-hidden="enableSelection && showSelectionAsHidden && isRoastProfileHidden(roastProfile._id)"
        :attachment-height="attachmentHeight"
        :attachment-size="attachmentSize"
        :roast-level-title="getProfileLevelTitle(roastProfile.roastLevel)"
        @roast="onRoast"
      ><slot></slot></roast-profile-card>
    </div>
  </div>
</template>

<style>
  .roast-profile-list .checkbox-input {
    margin: 0;
  }
  .roast-profile-list .roast-profile-card {
    width: 100%;
  }
  @media only screen and (max-width: 767px) {
    .roast-profile-card-wrapper {
      align-items: flex-start;
    }
    .roast-profile-list .checkbox-input {
      margin: 1.7rem 0;
    }
  }

  /* Roaster Theme */
  .roaster-theme .roast-profile-list .roast-profile-card-wrapper {
    margin: 0 0 4rem;
    border: 0;
  }
</style>

<script>
  import Checkbox from './../Checkbox/Checkbox.vue';
  import RoastProfileCard from './RoastProfileCard.vue';
  /**
   * Roast profile list display component.
   * 
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.1821
   */
  export default {
    name: 'roast-profile-list',
    components: {
      Checkbox,
      RoastProfileCard,
    },
    props: {
      /**
       * Selected roast profiles.
       * @since 1.0.0
       * @var array
       */
      value: {
        type: Array,
        default() {
          return [];
        },
      },
      /**
       * Roast profile to display.
       * @since 1.0.0
       * @var {object}
       */
      roastProfiles: {
        required: true,
        type: Array,
        default() {
          return [];
        },
      },
      /**
       * Flag that indicates if start roast CTA should be visible or not.
       * @since 1.0.0
       * @var {bool}
       */
      showStartRoast: {
        type: Boolean,
        default: false,
      },
      /**
       * Flag that indicates if this multiple roast profiles can be selected or not.
       * @since 1.0.0
       * @var {bool}
       */
      enableSelection: {
        type: Boolean,
        default: true,
      },
      /**
       * Flag that indicates if the selected roast profiles should display as hidden.
       * @since 1.0.0
       * @var {bool}
       */
      showSelectionAsHidden: {
        type: Boolean,
        default: false,
      },
      /**
       * Cards background color type.
       * @since 1.0.0
       * @var {string}
       */
      type: {
        type: String,
        default: 'secondary',
        validator: function (value) {
          return [
            'alternative',
            'critical',
            'dark',
            'light',
            'primary',
            'secondary',
            'success',
            'tertiary',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * Cards button CTA color type.
       * @since 1.0.0
       * @var {string}
       */
      ctaType: {
        type: String,
        default: 'primary',
        validator: function (value) {
          return [
            'alternative',
            'critical',
            'primary',
            'secondary',
            'success',
            'tertiary',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * Cards attachment height.
       * @since 1.0.0
       * @var {string}
       */
      attachmentHeight: {
        type: String,
        default: '120px',
      },
      /**
       * Cards attachment resolution size.
       * @since 1.0.0
       * @var {string}
       */
      attachmentSize: {
        type: String,
        default: undefined,
      },
      /**
       * Roast profile level string definitions.
       * @since 1.0.1821
       * @var {array}
       */
      roastProfileLevelTitles: {
        type: Array,
        default() {
          return [];
        },
      },
    },
    data() {
      return {
        /**
         * Selected roast profiles.
         * @since 1.0.0
         * @var {array}
         */
        selectedRoastProfiles: this.value,
      };
    },
    watch: {
      /**
       * Watches value and updates selected roast profiles.
       * @since 1.0.0
       */
      value() {
        this.selectedRoastProfiles = this.value;
      },
    },
    methods: {
      /**
       * Emits roast event.
       * @since 1.0.0
       * 
       * @param {int} roastProfileId
       */
      onRoast( roastProfileId ) {
        this.$emit('roast', roastProfileId);
      },
      /**
       * Emits change event and updates input.
       * @since 1.0.0
       */
      onChange() {
        this.$emit('input', this.selectedRoastProfiles);
        this.$emit('change');
      },
      /**
       * Returns flag indicating if a roast profile is hidden.
       * @since 1.0.0
       * 
       * @param {int} roastProfileId
       */
      isRoastProfileHidden( roastProfileId ) {
        return this.selectedRoastProfiles.find((id) => {
          return id === roastProfileId;
        }) !== undefined;
      },
      /**
       * Returns the string definition for a roast level.
       * @since 1.0.1821
       * 
       * @param {int} roastLevel
       * 
       * @return {string}|{undefined}
       */
      getProfileLevelTitle(roastLevel) {
        return roastLevel === undefined
          || isNaN(roastLevel)
          || this.roastProfileLevelTitles === undefined
          || this.roastProfileLevelTitles.length === 0
          || roastLevel >= this.roastProfileLevelTitles.length
            ? undefined
            : this.roastProfileLevelTitles[roastLevel];
      },
    },
  };
</script>
