<template>
  <li :class="css" @click="onClick">
    <strong :class="initialsCss">{{initials}}</strong>
    <div :class="'col ' + infoCss">
      <p class="teammate-card-info-name">
        <strong>{{teammate.fullname}}</strong>
      </p>
      <p v-if="showId && teammate.id" class="teammate-card-info-id">
        - <small><i>ID:{{teammate.id}}</i></small>
      </p>
      <p v-if="showEmail && teammate.email" class="teammate-card-info-email">
        {{teammate.email}}
      </p>
      <p v-if="showRoles && teammate.roles" class="teammate-card-info-roles">
        {{roles}}
      </p>
    </div>
  </li>
</template>

<style>
  .teammate-card-component {
    cursor: pointer;
    margin: 0;
    padding: 1.6rem;
  }
  .teammate-card-component .teammate-card-initials {
    flex: 0 0 4.8rem;
    width: 4.8rem;
    height: 4.8rem;
    font-size: 2rem;
    text-transform: uppercase;
    border-radius: 100%;
  }
  .teammate-card-component .teammate-card-initials.bg-alternative {
    background-color: #92D2E6;
    color: #2B7FA4;
  }
  .teammate-card-component .teammate-card-initials.bg-critical {
    background-color: #E56655;
    color: #963F3B;
  }
  .teammate-card-component .teammate-card-initials.bg-tertiary {
    background-color: #F3BE5C;
    color: #C38717;
  }
  .teammate-card-component p {
    margin: 0;
  }
  .teammate-card-component p:not(.teammate-card-info-name) {
    opacity: .6;
  }
</style>

<script>
  /**
   * Teammate card display component.
   * 
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'teammate-card',
    props: {
      /**
       * Teammate model object.
       * - {firstname, lastname, pin, email, fullname}
       * @since 1.0.0
       * @var {object}
       */
      teammate: {
        type: Object,
        default() {
          return {};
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
            'light',
            'dark',
            'default',
          ].indexOf(value) !== -1;
        },
      },
      /**
       * Initials background color type.
       * @since 1.0.0
       * @var {string}
       */
      initialsType: {
        type: String,
        default: 'tertiary',
        validator: function (value) {
          return [
            'alternative',
            'critical',
            'tertiary',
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
    computed:
    {
      /**
       * Returns list of CSS classes to apply main element.
       * @since 1.0.0
       * 
       * @return {array}
       */
      css() {
        return [
          'teammate-card-component teammate-card row align-center with-hover border-soft border-bottom ',
          'bg-' + this.type,
        ];
      },
      /**
       * Returns name initials.
       * @since 1.0.0
       * 
       * @return {string} 
       */
      initials() {
        return (this.teammate.firstname ? this.teammate.firstname.substr(0, 1) : '') + (this.teammate.lastname ? this.teammate.lastname.substr(0, 1) : '');
      },
      /**
       * Returns list of CSS classes to apply to initials.
       * @since 1.0.0
       * 
       * @return {array}
       */
      initialsCss() {
        return [
          'inline-flex align-center justify-center teammate-card-initials',
          'bg-' + this.initialsType,
        ];
      },
      /**
       * Returns list of CSS classes to apply to info.
       * @since 1.0.0
       * 
       * @return {array}
       */
      infoCss() {
        return [
          'teammate-card-info flex justify-center direction-column ',
          'color-' + this.textType,
        ];
      },
      /**
       * Returns teammate roles.
       * @since 1.0.0
       * 
       * @return {string}
       */
      roles() {
        return this.teammate.roles && this.teammate.roles.length
          ? this.teammate.roles.map((role) => {
            return role.display_name ? role.display_name : role.name;
          }).join(', ')
          : undefined;
      },
    },
    methods: {
      /**
       * Listens to click event an emits teammate id.
       * @since 1.0.0
       */
      onClick() {
        this.$emit('click', this.teammate.id);
        this.$emit('select', this.teammate.id);
      },
    },
  }
</script>  