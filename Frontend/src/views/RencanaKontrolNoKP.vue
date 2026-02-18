<script setup>
import { ref } from "vue";
import { getRencanaKontrolNoKP } from "../api/bpjs.js";

const isLoading = ref(false);
const showResult = ref(false);
const listRencana = ref([]);

const form = ref({
  noKP: "0002004326919",
  bulan: 12,
  tahun: 2025,
  filter: "2",
});

const handleSearch = async () => {
  isLoading.value = true;
  showResult.value = false;

  // Delay kecil untuk memicu ulang animasi transisi saat mencari lagi
  setTimeout(async () => {
    try {
      const response = await getRencanaKontrolNoKP(
        form.value.bulan,
        form.value.tahun,
        form.value.noKP,
        form.value.filter
      );
      listRencana.value = response.data.response?.list || [];
      showResult.value = true;
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    } finally {
      isLoading.value = false;
    }
  }, 300);
};
</script>

<template>
  <div class="rencana-view">
    <div class="glass-card filter-section">
      <div class="filter-grid">
        <div class="f-group">
          <label>NO. KARTU BPJS</label>
          <input
            v-model="form.noKP"
            type="text"
            class="custom-input"
            placeholder="Masukkan No. Kartu"
          />
        </div>
        <div class="f-group">
          <label>BULAN</label>
          <select v-model="form.bulan" class="custom-select">
            <option v-for="n in 12" :key="n" :value="n">Bulan {{ n }}</option>
          </select>
        </div>
        <div class="f-group">
          <label>TAHUN</label>
          <input v-model="form.tahun" type="number" class="custom-input" />
        </div>
        <div class="f-group">
          <label>JENIS FILTER</label>
          <select v-model="form.filter" class="custom-select">
            <option value="1">Tgl Entri</option>
            <option value="2">Tgl Rencana Kontrol</option>
          </select>
        </div>
      </div>

      <div class="action-container">
        <button
          @click="handleSearch"
          class="btn-primary-action"
          :disabled="isLoading"
        >
          <span v-if="isLoading">⏳ Memproses...</span>
          <div v-else class="btn-content">
            <span class="search-icon">🔍</span>
            <span>Cari Data Rencana</span>
          </div>
        </button>
      </div>
    </div>

    <div class="results-wrapper">
      <TransitionGroup name="slide-fade" tag="div" class="cards-grid">
        <div
          v-if="showResult && listRencana.length > 0"
          v-for="item in listRencana"
          :key="item.noSuratKontrol"
          class="medical-card"
        >
          <div class="m-card-header">
            <div class="badge-group">
              <span class="m-badge">SPRI</span>
              <span class="m-id">#{{ item.noSuratKontrol }}</span>
            </div>
          </div>

          <div class="m-card-body">
            <div class="patient-main">
              <div class="p-icon">👤</div>
              <div class="p-info">
                <h3>{{ item.nama }}</h3>
                <p>{{ item.noKartu }}</p>
              </div>
            </div>

            <div class="medical-details">
              <div class="info-row">
                <span class="info-label">Poli Tujuan</span>
                <span class="info-val text-indigo">{{
                  item.namaPoliTujuan
                }}</span>
              </div>

              <div class="info-row doctor-block">
                <span class="info-label">Dokter Spesialis</span>
                <span class="info-val doctor-name">{{ item.namaDokter }}</span>
              </div>

              <div class="info-row">
                <span class="info-label">Jadwal Kontrol</span>
                <span class="info-val highlight">{{
                  item.tglRencanaKontrol
                }}</span>
              </div>
            </div>
          </div>

          <div class="m-card-footer">
            <div
              :class="[
                'status-pill',
                item.terbitSEP === 'Sudah' ? 'success' : 'warning',
              ]"
            >
              <span class="dot"></span>
              {{ item.terbitSEP === "Sudah" ? "Terbit SEP" : "Belum Terbit" }}
            </div>
            <button class="btn-text">Detail ➔</button>
          </div>
        </div>
      </TransitionGroup>

      <Transition name="fade">
        <div v-if="showResult && listRencana.length === 0" class="empty-state">
          <div class="empty-icon">📂</div>
          <h3>Data Tidak Ditemukan</h3>
          <p>Coba sesuaikan filter pencarian Anda.</p>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
/* --- 1. ANIMASI TRANSISI (SAAT MUNCUL) --- */
.slide-fade-enter-active {
  transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-fade-enter-from {
  transform: translateY(40px);
  opacity: 0;
}

.fade-enter-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from {
  opacity: 0;
}

/* --- 2. FILTER SECTION --- */
.filter-section {
  padding: 30px;
  background: #0f172a;
  border-radius: 16px;
  border: 1px solid #1e293b;
  margin-bottom: 2rem;
}
.filter-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1.5fr;
  gap: 20px;
  align-items: end;
}
.f-group label {
  display: block;
  font-size: 11px;
  font-weight: 800;
  color: #94a3b8;
  margin-bottom: 8px;
  letter-spacing: 0.05em;
}
.custom-input,
.custom-select {
  width: 100%;
  background: #020617;
  border: 1px solid #1e293b;
  color: #fff;
  padding: 12px;
  border-radius: 8px;
  font-size: 14px;
}
.action-container {
  margin-top: 20px;
}
.btn-primary-action {
  width: 100%;
  padding: 14px;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 10px;
  font-weight: 700;
  cursor: pointer;
}
.btn-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

/* --- 3. MEDICAL CARD (GRID & HOVER ZOOM) --- */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 25px;
}

.medical-card {
  background: #0f172a;
  border-radius: 16px;
  border: 1px solid #1e293b;
  width: 100%;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

/* EFEK ZOOM SAAT HOVER */
.medical-card:hover {
  transform: scale(1.03);
  border-color: #6366f1;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.4);
}

.m-card-header {
  padding: 12px 20px;
  border-bottom: 1px solid #1e293b;
  display: flex;
  justify-content: space-between;
}
.m-badge {
  background: #312e81;
  color: #818cf8;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: bold;
}
.m-id {
  color: #64748b;
  font-size: 11px;
  margin-left: 10px;
  font-family: monospace;
}

.m-card-body {
  padding: 20px;
}
.patient-main {
  display: flex;
  gap: 15px;
  margin-bottom: 15px;
}
.p-icon {
  background: #1e293b;
  padding: 10px;
  border-radius: 12px;
  font-size: 20px;
}
.p-info h3 {
  font-size: 18px;
  margin: 0;
  color: #fff;
}
.p-info p {
  font-size: 12px;
  color: #64748b;
  margin: 0;
}

.medical-details {
  background: #020617;
  padding: 15px;
  border-radius: 12px;
}
.info-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 13px;
}

/* NAMA DOKTER KE BARIS BARU */
.doctor-block {
  flex-direction: column;
  gap: 6px;
  border-top: 1px solid #1e293b;
  margin-top: 5px;
  padding-top: 10px;
}
.doctor-name {
  color: #fff;
  font-weight: 600;
  font-size: 14px;
}

.text-indigo {
  color: #818cf8;
  font-weight: bold;
}
.highlight {
  color: #fbbf24;
  font-weight: bold;
}

.m-card-footer {
  padding: 15px 20px;
  border-top: 1px solid #1e293b;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.status-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: bold;
  padding: 4px 12px;
  border-radius: 20px;
}
.status-pill.success {
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
}
.status-pill.warning {
  background: rgba(245, 158, 11, 0.1);
  color: #f59e0b;
}
.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.btn-text {
  background: none;
  border: none;
  color: #818cf8;
  cursor: pointer;
  font-weight: bold;
}

.empty-state {
  text-align: center;
  padding: 50px;
  color: #64748b;
}

@media (max-width: 768px) {
  .filter-grid {
    grid-template-columns: 1fr;
  }
}
</style>
