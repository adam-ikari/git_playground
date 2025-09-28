<template>
  <div class="about-component">
    <h2>About Component</h2>
    <p>This component demonstrates routing in Vue.js.</p>
    <p>Current route: {{ $route.path }}</p>
    <div class="navigation">
      <button @click="goHome">Go to Home</button>
      <button @click="goToExternal">Visit Vue.js</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => {
  router.push('/')
}

const goToExternal = () => {
  window.open('https://vuejs.org/', '_blank')
}
</script>

<style scoped>
.about-component {
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  text-align: center;
  max-width: 400px;
  margin: 20px auto;
}

.navigation {
  margin-top: 15px;
}

button {
  margin: 0 5px;
  padding: 8px 16px;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #369870;
}
</style>