<template>
  <div class='slider-component'>
    <button type="button" class="slider-component-button slider-component-left" :style="buttonStyle" @click.stop="prev">
      <span v-if="!$slots.leftButton" class="bg-light with-hover slider-component-icon rounded-circle" :style="iconStyle">
        <icon name="ri-arrow-left-s-line"/>
      </span>
      <slot name="leftButton"></slot>
    </button>
    <div class='slider-component-slides' :style='slidesStyle'>
      <slot></slot>
    </div>
    <button type="button" class="slider-component-button slider-component-right" :style="buttonStyle" @click.stop='next'>
      <span v-if="!$slots.rightButton"class="bg-light with-hover slider-component-icon rounded-circle" :style="iconStyle">
        <icon name="ri-arrow-right-s-line"/>
      </span>
      <slot name="rightButton"></slot>
    </button>
  </div>
</template>

<style>
  .slider-component {
    position: relative;
  }
  .slider-component .slider-component-slides {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .slider-component .slide-component {
    position: absolute;
    width: 100%;
    height: auto;
    opacity: 0;
  }
  .slider-component .slide-component.active {
    z-index: 3;
    opacity: 1;
  }
  .slider-component .slide-component.prev-slide {
    z-index: 2;
    opacity: 1;
  }
  .slider-component .slide-component.right-slide {
    animation: slider_component_right__slide 0.5s linear 1;
  }
  .slider-component .slide-component.left-slide {
    animation: slider_component_left__slide 0.5s linear 1;
  }
  .slider-component .slide-component.left-slide-out {
    animation: slider_component_left__slide_out 0.5s linear 1;
  }
  .slider-component .slide-component.right-slide-out {
    animation: slider_component_right__slide_out 0.5s linear 1;
  }
  .slider-component .slider-component-icon {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .slider-component .slider-component-icon .icon {
    font-size: 1.6rem;
  }
  .slider-component .slider-component-button {
    position: absolute;
    cursor: pointer;
    z-index: 4;
  }
  .slider-component .slider-component-button.slider-component-right {
    right: 15px;
  }
  .slider-component .slider-component-button.slider-component-left {
    left: 15px;
  }
  @keyframes slider_component_right__slide {
    0% {
      transform: translateX(100%);
      z-index: 1;
    }
    100% {
      transform: translateX(0%);
      z-index: 3;
    }
  }
  @keyframes slider_component_left__slide {
    0% {
      transform: translateX(-100%);
      z-index: 1;
    }
    100% {
      transform: translateX(0%);
      z-index: 3;
    }
  }
  @keyframes slider_component_left__slide_out {
    0% {
      transform: translateX(0%);
      z-index: 2;
    }
    100% {
      transform: translateX(-100%);
      z-index: 1;
    }
  }
  @keyframes slider_component_right__slide_out {
    0% {
      transform: translateX(0%);
      z-index: 2;
    }
    100% {
      transform: translateX(100%);
      z-index: 1;
    }
  }
</style>

<script>
  import Icon from './../Icon/Icon';
  import Slide from './Slide';
  /**
   * Slider Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.19
   * 
   * @link https://codepen.io/vaishak101/pen/KKywedb
   */
  export default {
    name: 'slider',
    components: {
      Icon,
      Slide,
    },
    props: {
      /**
       * v-model value used to sync back the selected slide index.
       * @since 1.0.19
       * @var {int}
       */
      value: {
        type: Number,
        default: 0,
      },
      /**
       * Slider height (in pixels).
       * @since 1.0.19
       * @var {number}
       */
      height: {
        type: [Number, String],
        required: true,
        default: 400,
      },
      /**
       * Next and previous buttons height (in pixels). This is used to align the buttons correctly vertically in the middle of the slider.
       * @since 1.0.19
       * @var {number}
       */
      buttonHeight: {
        type: [Number, String],
        default: 32,
      },
    },
    data() {
      return {
        currentPosition: this.value ? this.value : 0,
      };
    },
    computed: {
      /**
       * Returns the DOM style to be applied to the slides container.
       * @since 1.0.19
       * 
       * @return {object}
       */
      slidesStyle() {
        return {
          height: this.height+'px',
        };
      },
      /**
       * Returns the list of slide components found.
       * @since 1.0.19
       * 
       * @return {array}
       */
      slides() {
        return this.$children.filter((child) => {
          return child.$options.name === 'slide';
        });
      },
      /**
       * Returns the list of slide DOM elements found.
       * @since 1.0.19
       * 
       * @return {array}
       */
      slideElements() {
        return this.slides.map((slide) => {
          return slide.$el;
        });
      },
      /**
       * Returns the maximum position allowed to display.
       * @since 1.0.19
       * 
       * @return {int}
       */
      maxPosition() {
        return this.slides.length-1;
      },
      /**
       * Returns the DOM styles to apply to button icons.
       * @since 1.0.19
       * 
       * @return {object}
       */
      iconStyle() {
        return {
          width: this.buttonHeight+'px',
          height: this.buttonHeight+'px',
        };
      },
      /**
       * Returns the DOM styles to apply to buttons.
       * @since 1.0.19
       * 
       * @return {object}
       */
      buttonStyle() {
        return {
          top: 'calc(50% - '+(this.buttonHeight/2)+'px)',
        };
      },
    },
    watch: {
      /**
       * Watches for parent index change and slides to new index.
       * @since 1.0.19
       */
      value() {
        if (this.value < 0 || this.value >= this.slides.length) {
          this.$emit('input', this.currentPosition);
        } else {
          let prevSlide = this.currentPosition;
          this.currentPosition = this.value;
          this.slideElements[this.currentPosition].classList.add('right-slide');
          this.slideElements[this.currentPosition].classList.add('active');
          this.slideElements[prevSlide].classList.add('prev-slide');
          this.slideElements[prevSlide].classList.add('left-slide-out');
        }
      },
    },
    methods: {
      /**
       * Moves to the previous slide.
       * @since 1.0.19
       */
      prev() {
        if (this.currentPosition === 0) {
          this.currentPosition = this.maxPosition;
        } else if (this.currentPosition >= 1) {
          this.currentPosition--;
        }
        let prevSlide;
        this.currentPosition == this.maxPosition ? (prevSlide = 0) : (prevSlide = this.currentPosition + 1);
        this.slideElements.forEach((slide) => slide.classList.remove('prev-slide'));
        this.slideElements.forEach((slide) => slide.classList.remove('left-slide-out'));
        this.slideElements.forEach((slide) => slide.classList.remove('right-slide-out'));
        this.slideElements.forEach((slide) => slide.classList.remove('right-slide'));
        this.slideElements.forEach((slide) => slide.classList.remove('left-slide'));
        this.slideElements.forEach((slide) => slide.classList.remove('active'));
        this.slideElements[this.currentPosition].classList.add('left-slide');
        this.slideElements[this.currentPosition].classList.add('active');
        this.slideElements[prevSlide].classList.add('prev-slide');
        this.slideElements[prevSlide].classList.add('right-slide-out');
        this.$emit('input', this.currentPosition);
        this.$emit('change');
        this.$emit('prev');
      },
      /**
       * Moves to the next slide.
       * @since 1.0.19
       */
      next() {
        if (this.currentPosition === this.maxPosition) {
          this.currentPosition = 0;
        } else {
          this.currentPosition++;
        }
        let prevSlide;
        this.currentPosition == 0
          ? (prevSlide = this.maxPosition)
          : (prevSlide = this.currentPosition - 1);
        this.slideElements.forEach((slide) => slide.classList.remove('prev-slide'));
        this.slideElements.forEach((slide) => slide.classList.remove('left-slide-out'));
        this.slideElements.forEach((slide) => slide.classList.remove('right-slide-out'));
        this.slideElements.forEach((slide) => slide.classList.remove('right-slide'));
        this.slideElements.forEach((slide) => slide.classList.remove('left-slide'));
        this.slideElements.forEach((slide) => slide.classList.remove('active'));
        this.slideElements[this.currentPosition].classList.add('right-slide');
        this.slideElements[this.currentPosition].classList.add('active');
        this.slideElements[prevSlide].classList.add('prev-slide');
        this.slideElements[prevSlide].classList.add('left-slide-out');
        this.$emit('input', this.currentPosition);
        this.$emit('change');
        this.$emit('next');
      },
    },
    mounted() {
      this.slideElements[0].classList.add('active');
    },
  };
</script>