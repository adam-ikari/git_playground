<template>
  <nav class="navigation">
    <ul>
      <li>
        <router-link to="/">Home</router-link>
      </li>
      <li>
        <router-link to="/about">About</router-link>
      </li>
    </ul>
  </nav>
</template>

<script setup></script>

<style scoped>
.navigation {
  background-color: #f8f9fa;
  padding: 1rem;
  margin-bottom: 1rem;
}

ul {
  list-style-type: none;
  margin: 0;
  padding: 0;
  display: flex;
}

li {
  margin-right: 1rem;
}

a {
  text-decoration: none;
  color: #42b883;
  font-weight: bold;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background-color 0.3s;
}

a:hover {
  background-color: #e9ecef;
}

.router-link-exact-active {
  background-color: #42b883;
  color: white;
}
</style>