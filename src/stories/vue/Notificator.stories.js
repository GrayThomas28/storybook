import Notificator from '../../components/Notificator/Notificator.vue';

export default {
  title: 'Vue/Notificator',
  component: Notificator,
  argTypes: {
    /**
     * v-model prop
     */
    value: {
      description: '[v-model] message queue to notify (array of messages). Refresh page to see messages again.',
      defaultValue: [
        'A simple notification message string',
        {type: 'critical', message: 'Critical object message'},
        {type: 'tertiary', message: 'Warning message'},
        {type: 'success', message: 'Success message'},
        'A message with <b>HTML</b> <u>content</u>.',
        {type: 'white', message: 'White notification with <b>black</b> text', textType: 'black'},
      ],
      control: {
        type: 'array'
      },
    },
    /**
     * Props
     */
    time: {
      description: 'Notification display time (in milliseconds)',
      defaultValue: 3000,
      control: {
        type: 'number'
      },
    },
    type: {
      description: 'Default notification message background color type.',
      defaultValue: 'primary',
      control: {
        type: 'select',
        options: [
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
        ],
      },
    },
    textType: {
      description: 'Default notification message text color type.',
      defaultValue: 'white',
      control: {
        type: 'select',
        options: [
          'default',
          'primary',
          'secondary',
          'tertiary',
          'success',
          'critical',
          'white',
        ],
      },
    },
    /**
     * Events
     * */
    input: {
      action: 'input',
      description: 'Triggered when a message is shifted from the queue and selected for notification, auto-bind for v-model.',
      table: {
        category: 'Events',
      }
    },
    change: {
      action: 'change',
      description: 'Event triggered when the queue has changed.',
      table: {
        category: 'Events',
      }
    },
    beforeNotify: {
      action: 'beforeNotify',
      description: 'Event triggered before the selected message is notified.',
      table: {
        category: 'Events',
      }
    },
    afterNotify: {
      action: 'afterNotify',
      description: 'Event triggered after the selected message has been notified.',
      table: {
        category: 'Events',
      }
    },
    notify: {
      action: 'notify',
      description: 'Event triggered when the selected message is being notified.',
      table: {
        category: 'Events',
      }
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Notificator },
  template: `
    <notificator v-bind="$props" @input="input" @change="change" @beforeNotify="beforeNotify" @afterNotify="afterNotify" @notify="notify"/>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Notificator <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const TypeBlack = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Notificator },
  template: `
    <notificator
      :value="[{type: 'black', message: 'Notification Message'}]"
      style="position: static; width: 100%;"
    />
  `,
});

export const TypeBlue = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Notificator },
  template: `
    <notificator
      :value="[{type: 'blue', message: 'Notification Message'}]"
      style="position: static; width: 100%;"
    />
  `,
});

export const TypeCritical = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Notificator },
  template: `
    <notificator
      :value="[{type: 'critical', message: 'Notification Message'}]"
      style="position: static; width: 100%;"
    />
  `,
});

export const TypeDarkGrey = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Notificator },
  template: `
    <notificator
      :value="[{type: 'dark-grey', message: 'Notification Message'}]"
      style="position: static; width: 100%;"
    />
  `,
});

export const TypeGrey = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Notificator },
  template: `
    <notificator
      :value="[{type: 'grey', message: 'Notification Message'}]"
      style="position: static; width: 100%;"
    />
  `,
});

export const TypePrimary = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Notificator },
  template: `
    <notificator
      :value="[{type: 'primary', message: 'Notification Message'}]"
      style="position: static; width: 100%;"
    />
  `,
});

export const TypeSecondary = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Notificator },
  template: `
    <notificator
      :value="[{type: 'secondary', message: 'Notification Message'}]"
      style="position: static; width: 100%;"
    />
  `,
});

export const TypeSuccess = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Notificator },
  template: `
    <notificator
      :value="[{type: 'success', message: 'Notification Message'}]"
      style="position: static; width: 100%;"
    />
  `,
});

export const TypeTertiary = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Notificator },
  template: `
    <notificator
      :value="[{type: 'tertiary', message: 'Notification Message'}]"
      style="position: static; width: 100%;"
    />
  `,
});

export const TypeTrueBlack = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Notificator },
  template: `
    <notificator
      :value="[{type: 'true-black', message: 'Notification Message'}]"
      style="position: static; width: 100%;"
    />
  `,
});

export const TypeWhite = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Notificator },
  template: `
    <notificator
      :value="[{type: 'white', message: 'Notification Message'}]"
      style="position: static; width: 100%;"
    />
  `,
});
