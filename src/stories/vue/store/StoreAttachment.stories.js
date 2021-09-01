import StoreAttachment from '../../../components/Store/StoreAttachment.vue';

export default {
  title: 'Vue/Store/StoreAttachment',
  component: StoreAttachment,
  argTypes: {
    /**
     * Props
     */
    attachment: {
      description: 'Attachment data model object.',
      defaultValue: {
        ID: 404,
        mime: 'image/jpg',
        type: 'image',
        subtype: 'jpg',
        url: 'https://images.unsplash.com/photo-1589802829985-817e51171b92?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxleHBsb3JlLWZlZWR8Mnx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=60',
        sizes: {
          'medium': 'https://images.unsplash.com/photo-1589802829985-817e51171b92?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxleHBsb3JlLWZlZWR8Mnx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=60',
          'thumbnail': 'https://images.unsplash.com/photo-1589802829985-817e51171b92?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxleHBsb3JlLWZlZWR8Mnx8fGVufDB8fHx8&auto=format&fit=crop&w=300&q=60',
          'small': 'https://images.unsplash.com/photo-1589802829985-817e51171b92?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxleHBsb3JlLWZlZWR8Mnx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=60',
        },
      },
      control: {
        type: 'object',
      },
    },
    height: {
      description: 'Attachment height.',
      defaultValue: '500px',
      control: {
        type: 'text',
      },
    },
    size: {
      description: 'Attachment size resolution variation.',
      defaultValue: '',
      control: {
        type: 'select',
        options: [
          '',
          'medium',
          'thumbnail',
          'small',
        ],
      },
    },
    fallbackUrl: {
      description: 'Fallback url if the attachment is invalid.',
      defaultValue: undefined,
      control: {
        type: 'text',
      },
    },
    /**
     * Slots
     * */
    default: {
      control: 'text',
      description: 'HTL content to display over the attachment (if the attachment is an image)',
      defaultValue: '',
    },
  },
};

export const Example = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { StoreAttachment },
  template: `
    <store-attachment v-bind="$props">${ args.default }</store-attachment>
  `,
});

export const Import = () => ({
  template: `
    <code>
      <span class="code-pink">import</span> <span class="code-yellow">{</span> StoreAttachment <span class="code-yellow">}</span> <span class="code-pink">from</span> <span class="code-yellow">'@bellwethercoffee/roasted-vue'</span>;
    </code>
  `,
});

export const ExampleVideoAttachment = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { StoreAttachment },
  template: `
    <store-attachment height="350px" :attachment="{
      mime:'video/mp4',
      type:'video',
      subtype:'mp4',
      url: 'https://www.learningcontainer.com/wp-content/uploads/2020/05/sample-mp4-file.mp4',
    }"/>
  `,
});

export const ExampleWithSlot = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { StoreAttachment },
  template: `
    <store-attachment v-bind="$props"><div class="flex align-center justify-center" style="height:calc(100%)"><button type="button" class="btn-critical">Click me</button></div></store-attachment>
  `,
});

export const ExampleWithFallback = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { StoreAttachment },
  template: `
    <store-attachment
      height="350px"
      attachment=""
      fallbackUrl="https://via.placeholder.com/150"
    />
  `,
});
