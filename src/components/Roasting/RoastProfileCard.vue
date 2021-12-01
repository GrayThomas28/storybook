<template>
  <div v-if="isValid" :id="domId" :class="css">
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
      <h3 v-if="profileCardTitle">{{ profileCardTitle }}</h3>
      <div class="flex align-center">
        <ul v-if="roastLevel" class="flex roast-level" :class="'level-' + roastLevel">
          <li
            class="level-1"
            :class="[roastLevel === 1 ? 'half' : null, roastLevel > 1 ? 'full' : null]"
          ></li>
          <li
            class="level-2"
            :class="[roastLevel === 3 ? 'half' : null, roastLevel > 3 ? 'full' : null]"
          ></li>
          <li
            class="level-3"
            :class="[roastLevel === 5 ? 'half' : null, roastLevel > 5 ? 'full' : null]"
          ></li>
        </ul>
        <h6>{{roastLevelTitle || roastProfile.name}}</h6>
      </div>
      <div class="roast-profile-card-actions flex justify-end">
        <cta
          v-if="showStartRoast"
          :type="ctaType"
          :disabled="isHidden"
          @click.stop="onRoast"
        >
          <slot></slot>
        </cta>
      </div>
    </div>
  </div>
</template>

<style>
  /* Web Theme */
  .roast-profile-card {
    position: relative;
  }
  .roast-profile-card .roast-profile-card-hidden-icon {
    position: absolute;
    width: 100%;
    height: calc(100%);
  }
  .roast-profile-card h3 {
    width: 40%;
    margin: 0 1.6rem 0 0;
  }
  .roast-profile-card h6 {
    margin: 0;
    padding: 0;
  }
  .roast-profile-card .roast-profile-card-attachment {
    display: none;
  }
  .roast-profile-card .roast-profile-card-info {
    padding: 1.7rem 1.9rem;
  }
  @media only screen and (min-width: 768px) {
    .roast-profile-card .roast-profile-card-info {
      display: flex;
    }
  }
  @media only screen and (max-width: 767px) {
    .roast-profile-card h3 {
      margin: 0 0 1.8rem;
    }
  }

  /* Roast Level */
  .roast-level li {
    overflow: hidden;
    width: 1.6rem;
    height: 1.6rem;
    margin: 0 .5rem 0 0;
    background-color: #E0E0E0;
    border-radius: 100%;
  }
  .roast-level li:last-child {
    margin: 0 1.6rem 0 0;
  }
  .roast-level li:before {
    display: block;
    width: 100%;
    height: 100%;
    content: '';
  }
  .roast-level li.half:before,
  .roast-level li.full:before {
    background-color: #000;
  }
  .roast-level li.half:before {
    transform: translateX(-50%);
  }

  /* Roaster Theme */
  .roaster-theme .roast-profile-card {
    border-radius: 4px;
  }
  .roaster-theme .roast-profile-card h3 {
    width: 100%;
    font-size: 2.8rem;
    margin: 0 0 1.2rem;
    font-weight: 600;
  }
  .roaster-theme .roast-profile-card .roast-profile-card-attachment {
    display: block;
  }
  .roaster-theme .roast-profile-card .roast-profile-card-info {
    display: block;
    padding: 2.4rem;
  }
  .roaster-theme .roast-level li {
    background-color: transparent;
    position: relative;
  }

  .roaster-theme .roast-level li:before,
  .roaster-theme .roast-level li:after {
    content:'';
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
  }

  .roaster-theme .roast-level li:after {
    border: 2px solid #fff;
    border-radius: 50%;
  }

  .roaster-theme .roast-level li.half:before,
  .roaster-theme .roast-level li.full:before {
    background-color: #fff;
  }
  .roaster-theme .roast-profile-card.is-hidden {
    opacity: 0.4;
  }

  .roaster-theme .roast-profile-card .btn-primary {
    font-weight: 600;
    padding: 0.8rem 2.4rem;
  }

  /* Web Theme */
  .web-theme .roast-profile-card.is-hidden {
    background-color: #92D2E6;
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
   * @version 1.0.14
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
       * Roast level title.
       * @since 1.0.11
       * @var {string}
       */
      roastLevelTitle: {
        type: String,
        default: undefined,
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
       * Button CTA color type.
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
      /**
       * Roast profile title segments separator.
       * @since 1.0.14
       * @var {string}
       */
      titleSeparator: {
        type: String,
        default: '-',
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
          'color-primary',
          {
            'is-hidden': this.isHidden,
          },
        ];
      },
      /**
       * Returns roast level.
       * @since 1.0.0
       * 
       * @return {string}
       */
      roastLevel() {
        return this.roastProfile.roastLevel;
      },
      /**
       * Returns bean name.
       * @since 1.0.0
       * 
       * @return {string}
       */
      beanName() {
        return this.roastProfile.beanData && this.roastProfile.beanData.name ? this.roastProfile.beanData.name : undefined;
      },
      /**
       * Returns card title.
       * @since 1.0.13
       * 
       * @return {string}
       */
      profileCardTitle() {
        var title = [];
        if (this.beanName)
          title.push(this.beanName);
        if (this.roastProfile.name) {
          if (title.length)
            title.push(this.titleSeparator);
          title.push(this.roastProfile.name);
        }
        return title.join(' ');
      },
      /**
       * Returns bean cover attachment.
       * @since 1.0.0
       * 
       * @return {object}
       */
      beanCover() {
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
