export default {
  title: 'Styles/Buttons',
  argTypes: {

  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  template: '<button class="btn-primary">Example</button>',
});

export const Type = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  template: `
    <div class="flex justify-space-around">
      <button class="btn-primary">.btn-primary</button>
      <button class="btn-secondary">.btn-secondary</button>
      <button class="btn-tertiary">.btn-tertiary</button>
      <button class="btn-success">.btn-success</button>
      <button class="btn-critical">.btn-critical</button>
    </div>
  `,
});

export const Appearance = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  template: `
    <div class="flex justify-space-around">
      <button class="btn-primary">default</button>
      <button class="btn-primary btn-light">.btn-light</button>
      <button class="btn-primary btn-white">.btn-white</button>
      <button class="btn-primary btn-outline">.btn-outline</button>
    </div>
  `,
});

export const Variant = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  template: `
    <div class="flex align-center justify-space-around">
      <button class="btn-primary">default</button>
      <button class="btn-primary btn-round">.btn-round</button>
      <div>
        <button class="btn-primary btn-circle">+</button>
        <span>.btn-circle</span>
      </div>
      <div>
        <button class="btn-primary btn-square">+</button>
        <span>.btn-square</span>
      </div>
    </div>
  `,
});
