<template>
  <div
    v-if="hasAttachment"
    :style="attachmentStyle"
    class="store-attachment"
  >
    <slot></slot>
    <video v-if="isVideo" width="100%" :height="height" controls>
      <source :src="attachmentUrl" :type="attachmentMime"/>
      Your browser does not support the video tag.
    </video>
  </div>
</template>

<style>
  .store-attachment {
    width: 100%;
    background-position: center center;
    background-repeat: no-repeat;
    background-size: cover;
  }
</style>

<script>
  /**
   * Store Attachment Component.
   * Displays attachment media (image or video) from the the store (marketplace).
   *
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @package ecommerce
   * @version 1.0.0
   */
  export default {
    name: 'store-attachment',
    props: {
      /**
       * Attachment model object.
       * @since 1.0.0
       * @var {object}
       */
      attachment: {
        required: true,
        type: [Object, String],
        default() {
          return {};
        },
      },
      /**
       * Attachment Height.
       * @since 1.0.0
       * @var {string}
       */
      height: {
        type: String,
        default: '100px',
      },
      /**
       * Attachment Image Size.
       * @since 1.0.0
       * @var {string}
       */
      size: {
        type: String,
        default: undefined,
      },
      /**
       * Fallback url if the attachment is invalid.
       * @since 1.0.0
       * @var {string}
       */
      fallbackUrl: {
        type: String,
        default: undefined,
      },
    },
    computed:
    {
      /**
       * Returns flag indicating if the component has a valid attachment or not.
       * If not, load the fallback image
       * @since 1.0.0
       *
       * @return {bool}
       */
      hasAttachment()
      {
        return this.attachment && this.attachment.url
          ? this.attachment.url
          : this.fallbackImage;
      },
      /**
       * Returns the attachment type.
       * @since 1.0.0
       * 
       * @return {string}
       */
      attachmentType()
      {
        return this.attachment && this.attachment.type
          ? this.attachment.type
          : 'image';
      },
      /**
       * Returns the attachment subtype.
       * @since 1.0.0
       * 
       * @return {string}
       */
      attachmentSubtype()
      {
        return this.attachment && this.attachment.subtype
          ? this.attachment.subtype
          : 'jpg';
      },
      /**
       * Returns the attachment mime.
       * @since 1.0.0
       * 
       * @return {string}
       */
      attachmentMime()
      {
        return this.attachment && this.attachment.mime
          ? this.attachment.mime
          : 'image/jpg';
      },
      /**
       * Returns flag indicating if the attachment is a video.
       * @since 1.0.0
       *
       * @return {bool}
       */
      isVideo() {
        return this.attachmentType === 'video';
      },
      /**
       * Returns the attachment url to use.
       * @since 1.0.0
       *
       * @return {string}
       */
      attachmentUrl()
      {
        return !this.isVideo
          && this.size
          && this.attachment
          && this.attachment.sizes
          && this.attachment.sizes[this.size]
            ? this.attachment.sizes[this.size]
            : this.attachment.url;
      },
      /**
       * Attachment Image.
       * @since 1.0.0
       * 
       * @return {object}
       */
      attachmentStyle()
      {
        var styles = {};
        if (!this.isVideo)
          styles.backgroundImage = `url(${this.attachmentUrl ? this.attachmentUrl : this.fallbackImage})`;
        if ( this.height )
          styles.height = this.height;
        return styles;
      },
    },
  };
</script>