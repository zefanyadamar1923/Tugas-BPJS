<template>
  <aside class="sidebar">
    <router-link to="/">Dashboard</router-link>
    <router-link to="/peserta">Peserta</router-link>
    <router-link to="/monitoring">Monitoring</router-link>
    <router-link to="/rencanakontrol">Rencana Kontrol</router-link>
    <router-link to="/rencanakontrolnokp">Rencana Kontrol No KP</router-link>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 220px;
  min-height: 100vh;
  background: #020617;
  border-right: 1px solid #1e293b;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sidebar a {
  color: #cbd5f5;
  text-decoration: none;
}

.router-link-active {
  color: #8b5cf6;
  font-weight: bold;
}
</style>
