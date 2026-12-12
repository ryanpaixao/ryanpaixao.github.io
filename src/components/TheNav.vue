<script setup lang="ts"></script>

<template>
  <nav class="main-nav w-full">
    <RouterLink class="main-nav-button" to="/">Home</RouterLink>
    <RouterLink class="main-nav-button" to="/projects">Projects</RouterLink>
    <RouterLink class="main-nav-button" to="/about">About</RouterLink>
  </nav>
</template>

<style>
.main-nav {
  height: 32px;
  background-color: var(--surface-dark);
}

.main-nav-button {
  padding: 12px;
  background-color: var(--surface-dark);
  border: solid var(--cool-accent) 0.5px;
  border-radius: 5%;
  color: var(--cool-accent);

  &:hover {
    background-color: var(--surface-dark-hover);
  }
}
</style>
