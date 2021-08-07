<template>
  <div class="tags tag-cloud-control">
    <label
      v-for="(option, tag) in options"
      :key="option.id"
      :class="getTagCss(tag)"
      :for="name + '-' + option"
      @click="selectTag(tag)"
    >
      <input
        type="checkbox"
        :id="name + '-' + option"
        :name="name"
        :value="option"
      />
      <span class="tag-label">{{option}}</span>
      <slot></slot>
    </label>
  </div>
</template>

<style scoped>
  .tag-cloud-control {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    flex-wrap: wrap;
    padding: 0 7px;
  }
  .tag {
    display: flex;
    flex-direction: row;
    align-items: center;
    font-weight: 400;
    margin: 0 1rem 2rem;
    padding: .8rem 1.5rem;
    background-color: #f2f2f2;
    color: #3c434a;
    border-radius: 1.5rem;
    box-shadow: 0 0 10px #aaa;
    cursor: pointer;
    transition: all .35s;
  }
  .tag:hover {
    background-color: #8c8c8c;
  }
  .tag.active {
    background-color: #7876e0;
    color: #fff;
  }
  .tag.active:hover {
    background-color: #4f4cd7;
  }
  .tag input[type="checkbox"] {
    display: none !important;
  }

  /* Admin Styles */
  .tag.admin {
    background-color: #fff;
  }
  .tag.admin:hover {
    background-color: #e5e5e5;
  }
</style>

<script>
  /**
   * Tag cloud (pill option) component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.0
   */
  export default {
    name: 'tag-cloud',
    props: {
      /**
       * Flag that indicates if admin styles should be applied or not.
       * @since 1.0.0
       * @var {bool}
       */
      adminStyles: {
        type: Boolean,
        default: false,
      },
      /**
       * Input name and DOM id.
       * @since 1.0.0
       * @var {string}
       */
      name: {
        type: String,
        required: true,
        default: undefined,
      },
      /**
       * List of options available.
       * @since 1.0.0
       * @var {object}|{array}
       */
      options: {
        type: [Object],
        required: true,
        default() {
          return [];
        }
      },
      /**
       * v-model value.
       * @since 1.0.0
       */
      value: {
        default: undefined,
      },
    },
    data() {
      return {
        /**
         * Selected tag.
         * @since 1.0.0
         * @var {mixed}
         */
        selectedTag: this.value,
      }
    },
    methods: {
      /**
       * Returns the list of css classes to assign to a segment tag.
       * @since 1.0.0
       * @param {mixed} tag
       * @return {array}
       */
      getTagCss( tag ) {
        return [
          'tag',
          { 'active': this.selectedTag === tag, },
          { 'admin': this.adminStyles, },
        ];
      },
      /**
       * Selects a tag within the segment and emit events.
       * @since 1.0.0
       * @param {mixed} tag
       */
      selectTag( tag ) {
        this.selectedTag = tag;
        this.$emit('input', this.selectedTag);
        this.$emit('change', this.selectedTag);
        this.$emit('option', this.options[this.selectedTag]);
        this.$emit('click');
      },
    },
  };
</script>
