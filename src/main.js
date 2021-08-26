import Vue from 'vue';
import App from './App.vue';

// Import components
import Alert from './components/Alert/Alert.vue';

Vue.config.productionTip = false;

// Globally register components
Vue.component('alert', Alert);

new Vue({
  render: h => h(App),
}).$mount('#app');
