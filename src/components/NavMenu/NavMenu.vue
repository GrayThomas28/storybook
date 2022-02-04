<template>
  <nav class="flex justify-space-between color-secondary nav-menu">
    <ul class="flex primary-nav main-menu">
      <li
        v-for="option in options"
        v-bind:key="option.key"
        :class="option === selectedOptionKey || option === selectedParentKey ? 'active nav-item' : 'nav-item'"
      >
        <a
          class="flex direction-column align-center justify-center"
          :class="option.mobileIconOnly ? 'mobile-icon-only' : ''"
          :href="option.url ? option.url : option.options ? Object.values(option.options)[0].url : null"
          @click="onClick(option)"
        >
          <icon
            v-if="option.icon"
            :name="option.icon ? option.icon : ''"
            color="secondary"
          />
          {{option.label ? option.label : noLabelText}}
          <ul
            v-if="selectedParentKey === option && isSidebarActive"
            class="bg-dark border-primary border-right secondary-nav"
          >
            <li
              v-for="option in selectedParentKey.options"
              v-bind:key="option.key"
              :class="option === selectedOptionKey ? 'active nav-item' : 'nav-item'"
            >
              <a class="block" :href="option.url ? option.url : null">
                {{option.label ? option.label : noLabelText}}
              </a>
            </li>
          </ul>
        </a>
      </li>
    </ul>
    <ul class="flex primary-nav user-menu">
      <li
        v-for="option in userOptions"
        v-bind:key="option.key"
        :class="option === selectedOptionKey || option === selectedParentKey ? 'active nav-item' : 'nav-item'"
      >
        <a
          class="flex direction-column align-center justify-center"
          :href="option.url ? option.url : null"
        >
          <icon
            v-if="option.icon"
            :name="option.icon ? option.icon : ''"
            color="secondary"
          />
          {{option.label ? option.label : noLabelText}}
        </a>
      </li>
    </ul>
  </nav>
</template>

<script>
  import Icon from './../Icon/Icon.vue';
  /**
   * NavMenu.
   *
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.7
   */
  export default {
    name: 'nav-menu',
    components: {
      Icon,
    },
    data() {
      return {
        isSidebarActive: false,
        selectedOptionKey: undefined,
        selectedParentKey: undefined,
      }
    },
    props: {
      /**
       * Nav main menu options.
       * @since 1.0.7
       * @var {object}
       */
      options: {
        type: Object,
        default() {
          return {};
        },
      },
      /**
       * Label text displayed for missing menu options.
       * @since 1.0.12
       */
      noLabelText: {
        default: '-MISSING LABEL-',
      },
      /**
       * Nav user mnenu options.
       * @since 1.0.7
       * @var {object}
       */
      userOptions: {
        type: Object,
        default() {
          return {};
        },
      },
    },
    methods: {
      /**
       * Listens to click event and emits selectedOptionKey.
       * @since 1.0.7
       * @param {object} option
       */
      onClick(option) {
        this.selectedOptionKey = option;

        if ( option.options ) {
          this.selectedParentKey = option;
        }

        this.$emit('click', this.selectedOptionKey);
      },
      /**
       * sets sidebar active and suboption.
       * @since 1.0.19
       * @param {int} option
       * @param {int} suboption
       */
      setSuboptionSelected(option, suboption) {
        this.selectedOptionKey = this.options[option].options[suboption];
        this.selectedParentKey = this.options[option];
        this.isSidebarActive = true;
      },
    },
    created() {
      /**
       * Check for active route and if sidebar should be displayed.
       * @since 1.0.7
       */
      let currentPath = window.location.pathname;

      for ( let option in this.options ) {
        let optionUrl = this.options[option].url;

        if ( optionUrl != undefined && optionUrl === currentPath ) {
          this.selectedOptionKey = this.options[option];

          // Display sidebar if selectedParentKey has suboptions
          if ( this.options[option].options != undefined ) {
            this.selectedParentKey = this.options[option];
            this.isSidebarActive = true;
          }
        }

        for ( let suboption in this.options[option].options ) {
          let suboptionUrl = this.options[option].options[suboption].url;

          // Display sidebar if suboption is selected
          if ( suboptionUrl != undefined && suboptionUrl === currentPath) {
            this.setSuboptionSelected(option, suboption);
            return;
          }

          //display if extraUrls on suboption is selected.
          if (
              this.options[option].options[suboption].extraUrls
              && this.options[option].options[suboption].extraUrls.length > 0
            ) {
            for ( let extraUrlIndex in this.options[option].options[suboption].extraUrls) {
              let extraUrl = this.options[option].options[suboption].extraUrls[extraUrlIndex];
              if (extraUrl === currentPath || (extraUrl && currentPath.match(RegExp(extraUrl)))) {
                this.setSuboptionSelected(option, suboption);
                return;
              }
            }
          }
        }
      }

      for ( let option in this.userOptions ) {
        let optionUrl = this.userOptions[option].url;

        if ( optionUrl != undefined && optionUrl === currentPath ) {
          this.selectedOptionKey = this.userOptions[option];
        }
      }
    },
  }
</script>
