import Slide from '../../components/Slider/Slide.vue';
import Slider from '../../components/Slider/Slider.vue';

export default {
  title: 'Vue/Slider',
  description: 'Slider and slide Components.',
  component: Slider,
  argTypes: {
    /**
     * Props
     */
    value: {
      control: 'number',
      description: 'v-model value used to sync back the selected slide index.',
    },
    height: {
      description: 'Slider height (in pixels).',
      control: {
        type: 'number',
      },
    },
    buttonHeight: {
      description: 'Next and previous buttons height (in pixels). This is used to align the buttons correctly vertically in the middle of the slider.',
      control: {
        type: 'number'
      },
    },
    /**
     * Events
     */
    input: {
      action: 'input',
      description: 'Vue event sent to sync v-model.',
      table: {
        category: 'Events',
      },
    },
    change: {
      action: 'change',
      description: 'Event triggered when the slide index has changed.',
      table: {
        category: 'Events',
      },
    },
    next: {
      action: 'next',
      description: 'Event triggered after the next slide is swapped (it does not take into consideration the 0.5s of the animation).',
      table: {
        category: 'Events',
      },
    },
    prev: {
      action: 'prev',
      description: 'Event triggered after the previous slide is swapped (it does not take into consideration the 0.5s of the animation).',
      table: {
        category: 'Events',
      },
    },
    /**
     * Slots
     */
    default: {
      control: 'text',
      description: '[slot] were slide components should be placed.',
      table: {
        category: 'Slots',
      },
    },
    leftButton: {
      control: 'text',
      description: '[slot] to replace the left or previous action button.',
      table: {
        category: 'Slots',
      },
    },
    rightButton: {
      control: 'text',
      description: '[slot] to replace the right or next action button.',
      table: {
        category: 'Slots',
      },
    },
  },
  args: {
    height: 400,
    buttonHeight: 32,
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Slider, Slide },
  template: `
    <slider height="${ args.height }" buttonHeight="${ args.buttonHeight }" @input="input" @change="change" @next="next" @prev="prev">
      <slide>
        <div style="background: url('https://iso.500px.com/wp-content/uploads/2015/07/landscapers_cover.jpeg'); width:100%; height:400px;background-position: center;background-size: cover;"></div>
      </slide>
      <slide>
        <div style="background: url('https://iso.500px.com/wp-content/uploads/2016/03/stock-photo-137144955.jpg'); width:100%; height:400px;background-position: center;background-size: cover;"></div>
      </slide>
      <slide>
        <div style="background: url('https://iso.500px.com/wp-content/uploads/2014/06/W4A2827-1-3000x2000.jpg'); width:100%; height:400px;background-position: center;background-size: cover;"></div>
      </slide>
    </slider>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Slide, Slider <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const ExampleStartingInTwoAndVmodel = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Slider, Slide },
  data() {
    return {
      sliderNumber: 2,
    };
  },
  template: `
    <div style="width:100;">
      <label>Slide Number</label>
      <input type="number" v-model.number="sliderNumber" />
      <slider height="${ args.height }" buttonHeight="${ args.buttonHeight }" v-model="sliderNumber">
        <slide>
          <div style="background: url('https://iso.500px.com/wp-content/uploads/2015/07/landscapers_cover.jpeg'); width:100%; height:400px;background-position: center;background-size: cover;"></div>
        </slide>
        <slide>
          <div style="background: url('https://iso.500px.com/wp-content/uploads/2016/03/stock-photo-137144955.jpg'); width:100%; height:400px;background-position: center;background-size: cover;"></div>
        </slide>
        <slide>
          <div style="background: url('https://iso.500px.com/wp-content/uploads/2014/06/W4A2827-1-3000x2000.jpg'); width:100%; height:400px;background-position: center;background-size: cover;"></div>
        </slide>
      </slider>
    </div>
  `,
});
