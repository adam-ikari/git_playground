<template>
  <div class="hello-world">
    <h2>{{ msg }}</h2>
    <p>This is a simple component added to the project.</p>
    <div>beyond compares</div>
    <button @click="incrementCounter">Clicked {{ count }} times</button>
    <button @click="incrementCounter">Clicked {{ count }} times</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  msg: {
    type: String,
    default: 'Hello World Component'
  }
})

const count = ref(0)
const incrementCounter = () => {
  count.value++
}
</script>

<style scoped>
.hello-world {
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  text-align: center;
  max-width: 400px;
  margin: 20px auto;
}

button {
  margin-top: 10px;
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
