<template>
    <div class="list-item border-soft border-bottom">
        <slot></slot>
    </div>
</template>

<style>
    .list-item {
        position: relative;
        display: flex;
        padding: 1.7rem 1.9rem;
    }
    .web-theme .list .list-item:nth-child(even) {
        background-color: #F5F5F5;
    }
    .web-theme .list-item:hover {
        background-color: #92D2E6;
    }
    .web-theme .list .list-item:hover:nth-child(even) {
        background-color: #92D2E6;
    }
</style>

<script>
  /**
   * List item component.
   * @author Bellwether Coffee <https://www.bellwethercoffee.com/>
   * @version 1.0.4
   */
  export default {
    name: 'list-item',
  };
</script>