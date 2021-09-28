import Icon from '../../components/Icon/Icon.vue';

export default {
  title: 'Vue/Icon',
  component: Icon,
  argTypes: {
    /**
     * Props
     * */
    color: {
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
    name: {
      control: 'text',
      description: 'Icon Name',
      defaultValue: 'ri-cup-line',
    },
    size: {
      control: {
        type: 'select',
        options: ['small', 'default', 'medium', 'large', 'xl'],
      }
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Icon },
  template: `
    <div class="flex justify-center">
      <icon v-bind="$props">${ args.default }</icon>
    </div>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> Icon <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const Color = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Icon },
  template: `
    <ul class="preview-list">
      <li>
        <p><small>color="alternative"</small></p>
        <icon name="ri-cup-line" color="alternative" />
      </li>
      <li>
        <p><small>color="critical"</small></p>
        <icon name="ri-cup-line" color="critical" />
      </li>
      <li>
        <p><small>color="primary"</small></p>
        <icon name="ri-cup-line" color="primary" />
      </li>
      <li class="bg-primary">
        <p class="color-secondary"><small>color="secondary"</small></p>
        <icon name="ri-cup-line" color="secondary" />
      </li>
      <li>
        <p><small>color="success"</small></p>
        <icon name="ri-cup-line" color="success" />
      </li>
      <li>
        <p><small>color="tertiary"</small></p>
        <icon name="ri-cup-line" color="tertiary" />
      </li>
    </ul>
  `,
});

export const Size = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Icon },
  template: `
    <ul class="preview-list">
      <li>
        <p><small>size="small"</small></p>
        <icon name="ri-cup-line" size="small" />
      </li>
      <li>
        <p><small>default</small></p>
        <icon name="ri-cup-line" />
      </li>
      <li>
        <p><small>size="medium"</small></p>
        <icon name="ri-cup-line" size="medium" />
      </li>
      <li>
        <p><small>size="large"</small></p>
        <icon name="ri-cup-line" size="large" />
      </li>
      <li>
        <p><small>size="xl"</small></p>
        <icon name="ri-cup-line" size="xl" />
      </li>
    </ul>
  `,
});
