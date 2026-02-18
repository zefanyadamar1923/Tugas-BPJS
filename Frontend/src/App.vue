<script setup>
import { ref } from "vue";
import Peserta from "./views/Peserta.vue";
import Monitoring from "./views/Monitoring.vue";
import RencanaKontrol from "./views/RencanaKontrol.vue";
import RencanaKontrolNoKP from "./views/RencanaKontrolNoKP.vue";

// State Login
const isLoggedIn = ref(false);
const username = ref("");
const password = ref("");

// State Menu Aktif
const activeMenu = ref("dashboard");

const handleLogin = () => {
  if (username.value === "admin" && password.value === "12345") {
    isLoggedIn.value = true;
  } else {
    alert("Login Gagal!");
  }
};

const handleLogout = () => {
  isLoggedIn.value = false;
  activeMenu.value = "dashboard";
};
</script>

<template>
  <div v-if="!isLoggedIn" class="login-page">
    <div class="login-card">
      <div class="login-header">
        <h1>Selamat Datang</h1>
        <p>Silakan login untuk mengakses sistem BPJS App</p>
      </div>
      <div class="login-body">
        <div class="input-group">
          <label>Username</label>
          <input
            v-model="username"
            type="text"
            placeholder="Masukkan username"
          />
        </div>
        <div class="input-group">
          <label>Password</label>
          <input
            v-model="password"
            type="password"
            placeholder="Masukkan password"
          />
        </div>
        <button @click="handleLogin" class="btn-primary">Masuk Sekarang</button>
      </div>
    </div>
  </div>

  <div v-else class="dashboard-wrapper">
    <aside class="app-sidebar">
      <div class="sidebar-brand">
        <span class="logo-icon">🏥</span>
        <h2>BPJS App</h2>
      </div>
      <nav class="sidebar-menu">
        <div
          @click="activeMenu = 'dashboard'"
          :class="['menu-item', activeMenu === 'dashboard' ? 'active' : '']"
        >
          Dashboard
        </div>

        <div
          @click="activeMenu = 'peserta'"
          :class="['menu-item', activeMenu === 'peserta' ? 'active' : '']"
        >
          Peserta
        </div>

        <div
          @click="activeMenu = 'monitoring'"
          :class="['menu-item', activeMenu === 'monitoring' ? 'active' : '']"
        >
          Monitoring
        </div>

        <div
          @click="activeMenu = 'rencanakontrol'"
          :class="['menu-item', activeMenu === 'rencana' ? 'active' : '']"
        >
          Rencana Kontrol
        </div>

        <div
          @click="activeMenu = 'rencanakontrolnokp'"
          :class="['menu-item', activeMenu === 'rencana-nokp' ? 'active' : '']"
        >
          Rencana Kontrol (NoKP)
        </div>
      </nav>
    </aside>

    <main class="app-main">
      <header class="main-header">
        <div class="breadcrumb">
          Beranda /
          <span class="capitalize">{{ activeMenu.replace("-", " ") }}</span>
        </div>
        <div class="user-profile" @click="handleLogout">
          <span class="user-icon">👤</span>
          <span class="logout-text">Keluar</span>
        </div>
      </header>

      <section class="main-content">
        <div v-if="activeMenu === 'dashboard'" class="welcome-card">
          <h2 class="text-xl font-bold mb-2">Halo, Admin!</h2>
          <p class="text-slate-400">
            Selamat datang di Sistem Informasi BPJS. Silakan pilih menu di
            samping untuk mulai mengelola data.
          </p>
        </div>

        <Peserta v-if="activeMenu === 'peserta'" />
        <Monitoring v-if="activeMenu === 'monitoring'" />
        <RencanaKontrol v-if="activeMenu === 'rencanakontrol'" />
        <RencanaKontrolNoKP v-if="activeMenu === 'rencanakontrolnokp'" />
      </section>
    </main>
  </div>
</template>

<style>
/* Reset & Global */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}
body {
  background: #020617;
  color: #f8fafc;
}

.capitalize {
  text-transform: capitalize;
}

/* LOGIN STYLING */
.login-page {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at center, #1e1b4b 0%, #020617 100%);
}
.login-card {
  background: #0f172a;
  padding: 40px;
  border-radius: 20px;
  width: 380px;
  border: 1px solid #1e293b;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
}
.login-header h1 {
  color: #fff;
  font-size: 24px;
  margin-bottom: 8px;
}
.login-header p {
  color: #94a3b8;
  font-size: 14px;
  margin-bottom: 30px;
}
.input-group {
  margin-bottom: 20px;
}
.input-group label {
  display: block;
  color: #a78bfa;
  font-size: 12px;
  font-weight: bold;
  text-transform: uppercase;
  margin-bottom: 8px;
}
.input-group input {
  width: 100%;
  padding: 12px;
  background: #020617;
  border: 1px solid #1e293b;
  border-radius: 8px;
  color: #fff;
  transition: 0.3s;
}
.input-group input:focus {
  border-color: #8b5cf6;
  outline: none;
}
.btn-primary {
  width: 100%;
  padding: 14px;
  background: #8b5cf6;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}
.btn-primary:hover {
  background: #7c3aed;
  transform: translateY(-2px);
}

/* DASHBOARD LAYOUT */
.dashboard-wrapper {
  display: flex;
  height: 100vh;
}
.app-sidebar {
  width: 260px;
  background: #0f172a;
  border-right: 1px solid #1e293b;
  display: flex;
  flex-direction: column;
}
.sidebar-brand {
  padding: 30px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid #1e293b;
}
.sidebar-brand h2 {
  font-size: 18px;
  color: #fff;
}
.sidebar-menu {
  padding: 20px 10px;
  flex: 1;
}
.menu-item {
  padding: 12px 15px;
  border-radius: 8px;
  color: #94a3b8;
  cursor: pointer;
  margin-bottom: 5px;
  transition: 0.3s;
  font-size: 14px;
}
.menu-item:hover {
  background: rgba(139, 92, 246, 0.1);
  color: #fff;
}
.menu-item.active {
  background: #8b5cf6;
  color: #fff;
  font-weight: bold;
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
}

.app-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.main-header {
  height: 70px;
  background: #0f172a;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30px;
  border-bottom: 1px solid #1e293b;
}
.breadcrumb {
  font-size: 13px;
  color: #64748b;
}
.user-profile {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  padding: 8px 15px;
  border-radius: 20px;
  background: #020617;
  border: 1px solid #1e293b;
}
.logout-text {
  font-size: 13px;
  color: #ef4444;
  font-weight: bold;
}

.main-content {
  flex: 1;
  padding: 30px;
  overflow-y: auto;
}
.welcome-card {
  background: #0f172a;
  padding: 30px;
  border-radius: 16px;
  border: 1px solid #1e293b;
}
</style>
