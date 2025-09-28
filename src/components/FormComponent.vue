<template>
  <div class="form-component">
    <h2>Contact Form</h2>
    <form @submit.prevent="submitForm">
      <div class="form-group">
        <label for="name">Name:</label>
        <input id="name" v-model="form.name" type="text" required />
      </div>
      
      <div class="form-group">
        <label for="email">Email:</label>
        <input id="email" v-model="form.email" type="email" required />
      </div>
      
      <div class="form-group">
        <label for="message">Message:</label>
        <textarea id="message" v-model="form.message" required></textarea>
      </div>
      
      <button type="submit">Submit</button>
    </form>
    
    <div v-if="submitted" class="success-message">
      <h3>Form submitted successfully!</h3>
      <p>Name: {{ form.name }}</p>
      <p>Email: {{ form.email }}</p>
      <p>Message: {{ form.message }}</p>
      <button @click="resetForm">Submit Another</button>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'

const form = reactive({
  name: '',
  email: '',
  message: ''
})

const submitted = ref(false)

const submitForm = () => {
  // In a real application, you would send this data to a server
  console.log('Form submitted:', form)
  submitted.value = true
}

const resetForm = () => {
  form.name = ''
  form.email = ''
  form.message = ''
  submitted.value = false
}
</script>

<style scoped>
.form-component {
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  max-width: 400px;
  margin: 20px auto;
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}

input,
textarea {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  box-sizing: border-box;
}

textarea {
  min-height: 100px;
}

button {
  padding: 10px 20px;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #369870;
}

.success-message {
  margin-top: 20px;
  padding: 15px;
  background-color: #d4edda;
  border: 1px solid #c3e6cb;
  border-radius: 4px;
}
</style>