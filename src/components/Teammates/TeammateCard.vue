<template>
  <div :class="css" @click="onClick">
    <div class="col-3 col-sm-1 flex justify-center">
      <div :class="initialsCss">{{initials}}</div>
    </div>
    <div class="col-9 col-sm-11">
      <div :class="infoCss">
        <div>
          <strong>{{teammate.fullname}}</strong>
          <span v-if="showId && teammate.id" class="teammate-card-info-id">- <small><i>ID:{{teammate.id}}</i></small></span>
        </div>
        <div v-if="showEmail && teammate.email" class="teammate-card-info-email">{{teammate.email}}</div>
        <div v-if="showRoles && teammate.roles" class="teammate-card-info-roles">{{teammate.roles.join(', ')}}</div>
      </div>
    </div>
  </div>
</template>

<style>
  .teammate-card-component {
    cursor: pointer;
    padding: 15px 0;
  }
  .teammate-card-component .teammate-card-initials {
    width: 45px;
    height: 45px;
    font-size: 20px;
  }
  .teammate-card-component .teammate-card-info {
    height: calc(100%);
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
       * Initials background color type.
       * @since 1.0.0
       * @var {string}
       */
      initialsType: {
        type: String,
        default: 'tertiary',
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
       * Initials text color type.
       * @since 1.0.0
       * @var {string}
       */
      initialsTextType: {
        type: String,
        default: 'white',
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
          'teammate-card-component teammate-card row',
          'with-hover',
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
          'teammate-card-initials',
          'bg-' + this.initialsType,
          'color-' + this.initialsTextType,
          'rounded-circle',
          'inline-flex',
          'justify-center',
          'align-center',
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
          'teammate-card-info',
          'color-' + this.textType,
          'flex',
          'justify-center',
          'direction-column',
        ];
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