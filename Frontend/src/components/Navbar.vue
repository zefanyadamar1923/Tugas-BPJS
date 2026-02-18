<template>
  <nav class="navbar">
    <h2>BPJS App</h2>
    <router-link to="/">Dashboard</router-link>
    <router-link to="/peserta">Peserta</router-link>
    <router-link to="/monitoring">Monitoring</router-link>
    <router-link to="/rencanakontrol">Rencana Kontrol</router-link>
    <router-link to="/rencanakontrolnokp">Rencana Kontrol No KP</router-link>
  </nav>
</template>

<script setup></script>

<style scoped>
.navbar {
  background: #020617;
  padding: 16px;
  display: flex;
  gap: 16px;
}

a {
  color: white;
}
</style>
