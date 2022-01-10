<template>
  <div class="flex align-center roast-profile-level-icon">
    <ul v-if="level" class="flex roast-level" :class="'level-' + level">
      <li
        class="level-1"
        :class="[level === 1 ? 'half' : null, level > 1 ? 'full' : null]"
      ></li>
      <li
        class="level-2"
        :class="[level === 3 ? 'half' : null, level > 3 ? 'full' : null]"
      ></li>
      <li
        class="level-3"
        :class="[level === 5 ? 'half' : null, level > 5 ? 'full' : null]"
      ></li>
    </ul>
    <h6 v-if="title">{{title}}</h6>
  </div>
</template>

<style>
  .roast-profile-level-icon h6 {
    font-size: 14px;
    line-height: 14px;
    padding-top: 3px;
    font-weight: 600;
  }

  .roast-profile-card h6 {
    margin: 0;
    padding: 0;
    padding-top: 2px !important;
  }

  /* Roast Level */
  .roast-level li {
    overflow: hidden;
    width: 1.6rem;
    height: 1.6rem;
    margin: 0 .5rem 0 0;
    background-color: #BDBDBD;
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
</style>

<script>
  /**
   * Roast profile Icon display component.
   *
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.16
   */
  export default {
    name: 'roast-profile-level-icon',
    props: {
      /**
       * roast profile object.
       * @since 1.0.15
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
       * Title at the right of the icon.
       * @since 1.0.15
       * @var {string}
       */
      title: {
        required: false,
        type: String,
        default: '',
      },
    },
    computed: {
      /**
       * Roast level to display.
       * @since 1.0.15
       *
       * @return {number}
       */
      level() {
        return this.roastProfile.roastLevel ? this.roastProfile.roastLevel : -1;
      },
    }
  };
</script>
