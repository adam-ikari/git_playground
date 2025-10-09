<script setup>
import HelloWorld from './components/HelloWorld.vue'
import CounterComponent from './components/CounterComponent.vue'
import NavigationComponent from './components/NavigationComponent.vue'
import FormComponent from './components/FormComponent.vue'
import ButtonDemo from '@/components/ButtonDemo.vue';
</script>

<template>
  <div class="app-container">
    <NavigationComponent />

    <router-view></router-view>

    <div v-if="$route.path === '/'">
      <h1>You did it!</h1>
      <p>
        Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
        documentation
      </p>

      <HelloWorld msg="Welcome to Our Vue.js App" />

      <CounterComponent />

      <FormComponent />
    </div>
      <button-demo></button-demo>
  </div>
</template>

<style scoped>
.app-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}
</style>
