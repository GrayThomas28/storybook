<template>
  <div v-if="isValid" :id="domId" :class="css">
    <div v-if="isHidden" class="roast-profile-card-hidden-icon flex justify-center align-center">
      <icon size="xl">hide_source</icon>
    </div>
    <div class="roast-profile-card-attachment">
      <store-attachment
        :attachment="beanCover"
        :height="attachmentHeight"
        :size="attachmentSize"
        :fallbackUrl="fallbackUrl"
        class="rounded-top"
      />
    </div>
    <div class="roast-profile-card-info">
      <h4 v-if="beanName">{{beanName}}</h4>
      <h6><small>{{roastProfile.name}}</small></h6>
      <div class="roast-profile-card-actions flex justify-end">
        <cta
          v-if="showStartRoast"
          :appearance="ctaAppearance"
          :type="ctaType"
          :variant="ctaVariant"
          :disabled="isHidden"
          @click="onRoast"
        >
          Start Roast
        </cta>
      </div>
    </div>
  </div>
</template>

<style>
  .roast-profile-card {
    position: relative;
  }
  .roast-profile-card .roast-profile-card-hidden-icon {
    position: absolute;
    width: 100%;
    height: calc(100%);
  }
  .roast-profile-card h4,
  .roast-profile-card h6 {
    margin: 0;
    padding: 0;
  }
  .roast-profile-card .roast-profile-card-info {
    padding: 20px;
  }
  .roast-profile-card.is-hidden {
    opacity: 0.4;
  }
</style>

<script>
  import Cta from './../Cta/Cta.vue';
  import Icon from './../Icon/Icon.vue';
  import StoreAttachment from './../Store/StoreAttachment.vue';
  /**
   * Roast profile card display component.
   * 
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'roast-profile-card',
    components: {
      Cta,
      Icon,
      StoreAttachment,
    },
    props: {
      /**
       * Roast profile to display.
       * @since 1.0.0
       * @var {object}
       */
      roastProfile: {
        required: true,
        type: Object,
        default() {
          return {};
        },
      },
      /**
       * Flag that indicates if start roast CTA should be visible or not.
       * @since 1.0.0
       * @var {bool}
       */
      showStartRoast: {
        type: Boolean,
        default: true,
      },
      /**
       * Flag that indicates if this card should display as hidden.
       * @since 1.0.0
       * @var {bool}
       */
      isHidden: {
        type: Boolean,
        default: false,
      },
      /**
       * Background color type.
       * @since 1.0.0
       * @var {string}
       */
      type: {
        type: String,
        default: 'black',
        validator: function (value) {
          return [
            'black',
            'blue',
            'critical',
            'dark-grey',
            'grey',
            'primary',
            'secondary',
            'success',
            'tertiary',
            'true-black',
            'white',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * CTA appearance style.
       * @since 1.0.0
       * @var {string}
       */
      ctaAppearance: {
        type: String,
        default: 'white',
        validator: function (value) {
          return [
            'light',
            'white',
            'outline'
          ].indexOf(value) !== -1;
        },
      },
      /**
       * Button CTA color type.
       * @since 1.0.0
       * @var {string}
       */
      ctaType: {
        type: String,
        default: 'plain',
        validator: function (value) {
          return [
            'black',
            'blue',
            'critical',
            'dark-grey',
            'grey',
            'plain',
            'primary',
            'secondary',
            'success',
            'tertiary',
            'true-black',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * CTA variation style.
       * @since 1.0.0
       * @var {string}
       */
      ctaVariant: {
        type: String,
        default: 'default',
        validator: function (value) {
          return [
            'default',
            'round',
            'no-radius',
            'circle',
            'square',
            'border-thick',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * Attachment height.
       * @since 1.0.0
       * @var {string}
       */
      attachmentHeight: {
        type: String,
        default: '120px',
      },
      /**
       * Attachment resolution size.
       * @since 1.0.0
       * @var {string}
       */
      attachmentSize: {
        type: String,
        default: undefined,
      },
      /**
       * Fallback url if the attachment is invalid.
       * @since 1.0.0
       * @var {string}
       */
      fallbackUrl: {
        type: String,
        default: undefined,
      },
    },
    computed: {
      /**
       * Returns flag indicating if roast profile is valid.
       * @since 1.0.0
       * 
       * @return {bool}
       */
      isValid() {
        return this.roastProfile && this.roastProfile._id;
      },
      /**
       * Returns element ID.
       * @since 1.0.0
       * 
       * @return {string}
       */
      domId() {
        return 'roast-profile-card-' + this.roastProfile._id.toString();
      },
      /**
       * Returns list of CSS classes to be applied to main DOM element.
       * @since 1.0.0
       * 
       * @return {array}
       */
      css() {
        return [
          'roast-profile-card',
          'bg-' + this.type,
          'color-white',
          'rounded',
          {
            'is-hidden': this.isHidden,
          },
        ];
      },
      /**
       * Returns bean name.
       * @since 1.0.0
       * 
       * @return {string}
       */
      beanName()
      {
        return this.roastProfile.beanData && this.roastProfile.beanData.name ? this.roastProfile.beanData.name : undefined;
      },
      /**
       * Returns bean cover attachment.
       * @since 1.0.0
       * 
       * @return {object}
       */
      beanCover()
      {
        return this.roastProfile.beanData && this.roastProfile.beanData.cover ? this.roastProfile.beanData.cover : undefined;
      },
    },
    methods: {
      /**
       * Emits roast event.
       * @since 1.0.0
       */
      onRoast() {
        this.$emit('roast', this.roastProfile._id);
      },
    },
  };
</script>
