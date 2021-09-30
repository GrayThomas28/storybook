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
        {textType: 'secondary', message: 'A simple notification message string'},
        {type: 'critical', message: 'Critical object message'},
        {type: 'tertiary', message: 'Warning message'},
        {type: 'success', message: 'Success message'},
        {textType: 'secondary', message: 'A message with <b>HTML</b> <u>content</u>.'},
        {type: 'secondary', message: 'Secondary notification with <b>primary</b> text', textType: 'primary'},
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
          'alternative',
          'critical',
          'primary',
          'secondary',
          'success',
          'tertiary',
        ],
      },
    },
    textType: {
      description: 'Default notification message text color type.',
      defaultValue: 'secondary',
      control: {
        type: 'select',
        options: [
          'default',
          'primary',
          'secondary',
          'tertiary',
          'success',
          'critical',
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

export const TypeAlternative = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Notificator },
  template: `
    <notificator
      :value="[{type: 'alternative', message: 'Notification Message'}]"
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

export const TypePrimary = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Notificator },
  template: `
    <notificator
      :value="[{type: 'primary', textType: 'secondary', message: 'Notification Message'}]"
      style="position: static; width: 100%;"
    />
  `,
});

export const TypeSecondary = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Notificator },
  template: `
    <notificator
      :value="[{type: 'secondary', textType: 'primary', message: 'Notification Message'}]"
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
