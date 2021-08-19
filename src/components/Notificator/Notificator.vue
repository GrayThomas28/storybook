<template>
  <div :class="css">
    <div v-show="message" :class="notificationCss" v-html="notificationMessage"></div>
  </div>
</template>

<style>
  .notificator {
    position: fixed;
    top: -100%;
    left: 0;
    width: 100vw;
    z-index: 9999999;
    transition: top 0.5s ease;
    display: flex;
    justify-content: center;
  }
  .notificator.active {
    top: 0;
  }
  .notificator .message {
    padding: 2rem;
    max-width: 80rem;
    width: 100%;
    text-align: center;
  }
  @media only screen and (min-width: 801px) {
    .notificator .message {
      border-radius: 0 0 1.5rem 1.5rem;
    }
  }
  .notificator .message .btn-primary {
    font-weight: 500;
    line-height: 1.35;
    margin-left: 2rem;
    background-color: white;
    color: #7876E0;
    box-shadow: none;
    border-radius: 1rem;
  }
  @media only screen and (max-width: 450px) {
    .notificator .message .btn-primary {
      margin: 1.5rem auto 0;
    }
  }
  .notificator .bg-white {
    color: #3b3b3b;
  }
  .notificator .woocommerce-error,
  .notificator .woocommerce-info {
    margin: 0 !important;
    padding: 0 0 0 3rem !important;
    text-align: left !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
  }
  .notificator .woocommerce-error:before,
  .notificator .woocommerce-info:before {
    left: 0;
  }
  @media only screen and (max-width: 450px) {
    .notificator  .woocommerce-error,
    .notificator  .woocommerce-info {
      flex-direction: column;
      text-align: center !important;
      padding: 3rem 0 0 !important;
    }
    .notificator .woocommerce-error:before,
    .notificator .woocommerce-info:before {
      top: 0;
      left: calc(50% - 1rem);
    }
  }
  body.admin-bar .notificator.active {
    top: 3.2rem;
  }
  body.admin-bar.wp-admin .notificator.active {
    top: 0 !important;
  }
</style>

<script>
  /**
   * Noticator Component.
   * This components notifies messages in screen. Implementes a queue system.
   * A message will always be notified at the top of the screen.
   *
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @package ecommerce
   * @version 1.0.0
   */
  export default {
    name: 'notificator',
    props: {
      /**
       * v-model messages queue to notify.
       * @since 1.0.0
       * @var {array}
       */
      value: {
          default: undefined,
          type: Array,
      },
      /**
       * Notification display time (in milliseconds).
       * @since 1.0.0
       * @var {int}
       */
      time: {
          default: 3000,
          type: Number,
      },
      /**
       * Background color to use for display (can be overwritten in the message object).
       * @since 1.0.0
       * @var {string}
       */
      type: {
        type: String,
        default: 'primary',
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
       * Unselected option text color type.
       * @since 1.0.0
       * @var {string}
       */
      textType: {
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
            'white',
          ].indexOf(value) !== -1;
        },
      },
    },
    data: function()
    {
      return {
        /**
         * The selected message to display in notificator.
         * @since 1.0.0
         * @var {string}|{object}
         */
        message: undefined,
        /**
         * Flag that indicates if the notificator is showing the message (counting animation time).
         * @since 1.0.0
         * @var {bool}
         */
        isShowing: false,
        /**
         * Flag that indicates if the message is active and visible in screen.
         * @since 1.0.0
         * @var {bool}
         */
        isActive: false,
        /**
         * Time needed for the notification to animate and display the message (in milliseconds).
         * @var {int}
         */
        animationTime: 500,
      };
    },
    computed:
    {
      /**
       * Returns list of CSS classes to be applied to component.
       * @since 1.0.0
       * 
       * @return {object}
       */
      css: function()
      {
        var classes = ['notificator'];
        if ( this.isActive )
          classes.push( 'active' );
        return classes;
      },
      /**
       * Returns the notification background color class.
       * @since 1.0.0
       *
       * @return {string}
       */
      messageBackgroundColor()
      {
        return this.message && typeof this.message === 'object' && this.message.type
          ? 'bg-' + this.message.type
          : 'bg-' + this.type;
      },
      /**
       * Returns the notification text color class.
       * @since 1.0.0
       *
       * @return {string}
       */
      messageTextColor()
      {
        return this.message && typeof this.message === 'object' && this.message.textType
          ? 'color-' + this.message.textType
          : 'color-' + this.textType;
      },
      /**
       * Returns the message to display.
       * @since 1.0.0
       *
       * @return {string}
       */
      notificationMessage()
      {
        return this.message && typeof this.message === 'object' ? this.message.message : this.message;
      },
      /**
       * Returns the list of css classes to apply to notification.
       * @since 1.0.0
       *
       * @return {array}
       */
      notificationCss()
      {
        return [
          'message grey-8dp',
          this.messageBackgroundColor,
          this.messageTextColor,
        ];
      },
    },
    watch:
    {
      /**
       * Listens to messages array changes.
       * @since 1.0.0
       */
      value: function()
      {
        this.notify();
      },
    },
    methods:
    {
      /**
       * Notifies / displayes a message in the screen.
       * @since 1.0.0
       */
      notify: function()
      {
        if (this.isShowing || this.value === undefined && this.value.length === 0)
          return;
        this.isShowing = true;
        this.isActive = true;
        this.message = this.value.shift();
        this.$emit('input', this.value);
        this.$emit('change');
        this.$emit('beforeNotify', this.message);
        setTimeout(this.activate, this.animationTime);
      },
      /**
       * Activates component and shows message.
       * @since 1.0.0
       */
      activate: function()
      {
        this.$emit('notify', this.message);
        setTimeout(this.deactivate, this.time);
      },
      /**
       * Deactivates component and triggers hide animation.
       * @since 1.0.0
       */
      deactivate: function()
      {
        this.isActive = false;
        setTimeout(this.next, this.animationTime);
      },
      /**
       * Checks if we have another message to notify, notifies or ends.
       * @since 1.0.0
       */
      next: function()
      {
        this.$emit('afterNotify', this.message);
        this.isShowing = false;
        if (this.value !== undefined && this.value.length)
          this.notify();
      },
    },
    mounted()
    {
      this.notify();
    }
  };
</script>