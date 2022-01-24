<template>
  <div class="stepper-component">
    <div  v-if="showText || showCountdown" class="stepper-info flex align-start justify-content-between">
      <strong v-if="showText && currentText" class="stepper-info-text">{{currentText}}</strong>
      <strong v-if="showCountdown && countdown" :class="countdownCss">{{countdown}}</strong>
    </div>
    <div class="stepper-progress">
      <div :class="progressCss" :style="progressStyle"></div>
    </div>
  </div>
</template>

<style>
  .stepper-component .stepper-info {
    padding: 20px 0;
  }
  .stepper-component .stepper-info .stepper-info-text {
    font-size: 1.8rem;
  }
  .stepper-component .stepper-info .stepper-info-countdown {
    font-size: 1.4rem;
    color: #B04B20;
  }
  .stepper-component .stepper-info .stepper-info-countdown.is-completed {
    color: #6FB80F;
  }
  .stepper-component .stepper-progress {
    position: relative;
    height: 4px;
    background-color: #BDBDBD;
  }
  .stepper-component .stepper-progress .stepper-progress-bar {
    position: absolute;
    top: 0;
    left: 0;
    height: 4px;
    background-color: #B04B20;
  }
  .stepper-component .stepper-progress .stepper-progress-bar.is-completed {
    background-color: #6FB80F;
  }
</style>

<script>
  /**
   * Stepper Component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.19
   */
  export default {
    name: 'stepper',
    props: {
      /**
       * Current step (v-model).
       * @since 1.0.19
       * @var {string}
       */
      step: {
        type: [String, Number],
        default: undefined,
      },
      /**
       * Steps list.
       * @since 1.0.19
       * @var {array}
       */
      steps: {
        type: Array,
        default() {
          return [];
        },
      },
      /**
       * Name of the field in a step object used to display the text / label.
       * @since 1.0.19
       * @var {string}
       */
      stepTextField: {
        type: String,
        default: 'text',
      },
      /**
       * Name of the field in a step object used to match the step value.
       * @since 1.0.19
       * @var {string}
       */
      stepValueField: {
        type: String,
        default: 'value',
      },
      /**
       * Text used to display a text count down.
       * @since 1.0.19
       * @var {string}
       */
      stepCountdown: {
        type: String,
        default: 'Step {number} of {count}',
      },
      /**
       * Text used to display when the countdown is completed.
       * @since 1.0.19
       * @var {string}
       */
      completeText: {
        type: String,
        default: 'Complete',
      },
      /**
       * Flag that indicates if the countdown should be visible.
       * @since 1.0.19
       * @var {bool}
       */
      showCountdown: {
        type: Boolean,
        default: true,
      },
      /**
       * Flag that indicates if the step text / label should be visible.
       * @since 1.0.19
       * @var {bool}
       */
      showText: {
        type: Boolean,
        default: true,
      },
      /**
       * Flag that indicates if the stepper can show a complete state one it reaches the last step.
       * @since 1.0.19
       * @var {bool}
       */
      canComplete: {
        type: Boolean,
        default: false,
      },
    },
    computed: {
      /**
       * Returns flag indicating if steps have been completed.
       * @since 1.0.19
       * 
       * @return {bool}
       */
      isCompleted() {
        return this.canComplete && this.currentIndex >= 0 && this.currentIndex === (this.steps.length-1);
      },
      /**
       * Returns current step.
       * @since 1.0.19
       * 
       * @return {object}
       */
      currentStep() {
        return this.steps.find((step) => {
          return step[this.stepValueField] == this.step;
        })
      },
      /**
       * Returns current step text.
       * @since 1.0.19
       * 
       * @return {string}
       */
      currentText() {
        return this.currentStep && this.currentStep[this.stepTextField] ? this.currentStep[this.stepTextField] : undefined;
      },
      /**
       * Returns current step index.
       * @since 1.0.19
       * 
       * @return {int}
       */
      currentIndex() {
        return this.steps.findIndex((step) => {
          return step[this.stepValueField] == this.step;
        })
      },
      /**
       * Returns countdown.
       * @since 1.0.19
       * 
       * @return {string}
       */
      countdown() {
        return !this.isCompleted && this.currentIndex >= 0 && this.steps
          ? this.stepCountdown
            .replace(/{number}/g, this.currentIndex + 1)
            .replace(/{count}/g, this.steps.length)
          : (this.isCompleted ? this.completeText : undefined);
      },
      /**
       * Returns progress bar DOM style.
       * @since 1.0.19
       * 
       * @return {object}
       */
      progressStyle() {
        return {
          width:(this.isCompleted ? 100 : ((this.currentIndex / this.steps.length)*100))+'%',
        };
      },
      /**
       * Returns progress bar DOM css classes.
       * @since 1.0.19
       * 
       * @return {array}
       */
      progressCss() {
        return [
          'stepper-progress-bar',
          {
            'is-completed': this.isCompleted,
          },
        ];
      },
      /**
       * Returns countdown text DOM css classes.
       * @since 1.0.19
       * 
       * @return {array}
       */
      countdownCss() {
        return [
          'stepper-info-countdown',
          {
            'is-completed': this.isCompleted,
          },
        ];
      },
    },
    watch: {
      /**
       * Watches computed to emit complete event.
       * @since 1.0.19
       */
      isCompleted() {
        if (this.isCompleted)
          this.$emit('complete');
      },
    }
  };
</script>