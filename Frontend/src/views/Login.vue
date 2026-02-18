<script setup>
import { ref } from "vue";
// Pastikan file Monitoring.vue ada di folder src/views/
import Monitoring from "./views/Monitoring.vue";

// --- STATE LOGIC ---
const isLoggedIn = ref(false);
const username = ref("");
const password = ref("");
const errorMessage = ref(""); // Untuk menampilkan pesan error di UI

const handleLogin = () => {
  // Validasi login: Pesan error dibuat umum agar aman
  if (username.value === "admin" && password.value === "12345") {
    isLoggedIn.value = true;
    errorMessage.value = "";
  } else {
    errorMessage.value = "Username atau Password salah!";
    password.value = ""; // Kosongkan password jika gagal
  }
};

const handleLogout = () => {
  isLoggedIn.value = false;
  username.value = "";
  password.value = "";
};
</script>

<template>
  <div v-if="!isLoggedIn" class="login-container">
    <div class="login-card">
      <div class="login-header">
        <h1>BPJS System</h1>
        <p>Silakan login untuk mengakses dashboard</p>
      </div>

      <div class="login-form">
        <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>

        <div class="input-group">
          <label>Username</label>
          <input
            v-model="username"
            type="text"
            placeholder="Masukkan username"
            @keyup.enter="handleLogin"
          />
        </div>

        <div class="input-group">
          <label>Password</label>
          <input
            v-model="password"
            type="password"
            placeholder="Masukkan password"
            @keyup.enter="handleLogin"
          />
        </div>

        <button @click="handleLogin" class="btn-login">Masuk</button>
      </div>
    </div>
  </div>

  <div v-else class="dashboard-layout">
    <aside class="sidebar">
      <div class="sidebar-logo">
        <span class="icon">🏢</span>
        <h2>BPJS App</h2>
      </div>
      <nav class="sidebar-nav">
        <ul>
          <li><span class="menu-icon">📊</span> Dashboard</li>
          <li><span class="menu-icon">👥</span> Peserta</li>
          <li class="active"><span class="menu-icon">🖥️</span> Monitoring</li>
          <li><span class="menu-icon">📜</span> Histori</li>
          <li><span class="menu-icon">📅</span> Rencana Kontrol</li>
        </ul>
      </nav>
    </aside>

    <main class="main-body">
      <header class="top-header">
        <div class="breadcrumb">Beranda / Monitoring Kunjungan</div>
        <div
          class="user-action"
          @click="handleLogout"
          title="Klik untuk keluar"
        >
          <span class="user-avatar">👤</span>
          <span class="logout-label">Keluar</span>
        </div>
      </header>

      <section class="content-scroll">
        <Monitoring />
      </section>
    </main>
  </div>
</template>

<style>
/* Reset Dasar */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Inter", sans-serif;
}
body {
  background: #020617;
  color: #f8fafc;
  overflow: hidden;
}

/* --- STYLING LOGIN --- */
.login-container {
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
  width: 100%;
  max-width: 400px;
  border: 1px solid #1e293b;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  text-align: center;
}
.login-header h1 {
  font-size: 24px;
  color: #fff;
  margin-bottom: 8px;
}
.login-header p {
  color: #94a3b8;
  font-size: 14px;
  margin-bottom: 30px;
}
.error-text {
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
  padding: 10px;
  border-radius: 8px;
  font-size: 13px;
  margin-bottom: 20px;
}
.input-group {
  text-align: left;
  margin-bottom: 20px;
}
.input-group label {
  display: block;
  color: #a78bfa;
  font-size: 11px;
  font-weight: bold;
  text-transform: uppercase;
  margin-bottom: 8px;
}
.input-group input {
  width: 100%;
  padding: 12px 16px;
  background: #020617;
  border: 1px solid #1e293b;
  border-radius: 10px;
  color: #fff;
  outline: none;
  transition: 0.3s;
}
.input-group input:focus {
  border-color: #8b5cf6;
  box-shadow: 0 0 0 2px rgba(139, 92, 246, 0.2);
}
.btn-login {
  width: 100%;
  padding: 14px;
  background: #8b5cf6;
  color: #fff;
  border: none;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
  margin-top: 10px;
}
.btn-login:hover {
  background: #7c3aed;
  transform: translateY(-2px);
}

/* --- STYLING DASHBOARD --- */
.dashboard-layout {
  display: flex;
  height: 100vh;
  width: 100vw;
}

/* Sidebar */
.sidebar {
  width: 260px;
  background: #0f172a;
  border-right: 1px solid #1e293b;
  display: flex;
  flex-direction: column;
}
.sidebar-logo {
  padding: 30px 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid #1e293b;
}
.sidebar-logo h2 {
  font-size: 18px;
  color: #fff;
}
.sidebar-nav {
  flex: 1;
  padding: 20px 12px;
}
.sidebar-nav ul {
  list-style: none;
}
.sidebar-nav li {
  padding: 12px 16px;
  color: #94a3b8;
  cursor: pointer;
  border-radius: 10px;
  margin-bottom: 4px;
  transition: 0.3s;
  display: flex;
  align-items: center;
  gap: 12px;
}
.sidebar-nav li:hover {
  background: rgba(255, 255, 255, 0.05);
  color: #fff;
}
.sidebar-nav li.active {
  background: #8b5cf6;
  color: #fff;
  font-weight: bold;
}

/* Main Content Area */
.main-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #020617;
}
.top-header {
  height: 70px;
  background: #0f172a;
  border-bottom: 1px solid #1e293b;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30px;
}
.breadcrumb {
  font-size: 13px;
  color: #64748b;
}
.user-action {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  padding: 8px 16px;
  border-radius: 12px;
  background: #020617;
  border: 1px solid #1e293b;
  transition: 0.3s;
}
.user-action:hover {
  border-color: #ef4444;
  background: rgba(239, 68, 68, 0.05);
}
.logout-label {
  font-size: 13px;
  color: #ef4444;
  font-weight: bold;
}
.content-scroll {
  flex: 1;
  padding: 30px;
  overflow-y: auto;
}
</style>
