<script setup>
import { ref } from "vue";
import { getRencanaKontrol } from "../api/bpjs.js"; // Pastikan path file API benar

const isLoading = ref(false);
const showResult = ref(false);
const listRencana = ref([]);

// State form disesuaikan dengan parameter API: tgl_awal, tgl_akhir, filter
const form = ref({
  tgl_awal: "2025-12-01",
  tgl_akhir: "2025-12-31",
  filter: "2", // 1: Tgl Entri, 2: Tgl Rencana Kontrol
});

const handleSearch = async () => {
  isLoading.value = true;
  showResult.value = false;

  // Delay 300ms untuk memastikan animasi transisi terpicu dengan halus
  setTimeout(async () => {
    try {
      const response = await getRencanaKontrol(
        form.value.tgl_awal,
        form.value.tgl_akhir,
        form.value.filter
      );

      // Menyesuaikan dengan struktur response BPJS (biasanya di response.data.response.list)
      listRencana.value = response.data.response?.list || [];
      showResult.value = true;
    } catch (error) {
      console.error("Gagal memuat data rencana kontrol:", error);
    } finally {
      isLoading.value = false;
    }
  }, 300);
};
</script>

<template>
  <div class="rencana-view">
    <div class="header-content">
      <h2 class="page-title">Rencana Kontrol Pasien</h2>
      <p class="page-subtitle">
        Monitoring data surat rencana kontrol dan SPRI
      </p>
    </div>

    <div class="glass-card filter-section">
      <div class="filter-grid">
        <div class="f-group">
          <label>TANGGAL AWAL</label>
          <input v-model="form.tgl_awal" type="date" class="custom-input" />
        </div>
        <div class="f-group">
          <label>TANGGAL AKHIR</label>
          <input v-model="form.tgl_akhir" type="date" class="custom-input" />
        </div>
        <div class="f-group">
          <label>JENIS FILTER</label>
          <select v-model="form.filter" class="custom-select">
            <option value="1">Tanggal Entri</option>
            <option value="2">Tanggal Rencana Kontrol</option>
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
            <span>Tampilkan Data Rencana</span>
          </div>
        </button>
      </div>
    </div>

    <div class="results-wrapper">
      <TransitionGroup name="slide-up" tag="div" class="cards-grid">
        <div
          v-if="showResult && listRencana.length > 0"
          v-for="item in listRencana"
          :key="item.noSuratKontrol"
          class="medical-card"
        >
          <div class="m-card-header">
            <span class="m-badge">{{ item.namaJnsKontrol || "SPRI" }}</span>
            <span class="m-id">#{{ item.noSuratKontrol }}</span>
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
            <button class="btn-detail">Detail ➔</button>
          </div>
        </div>
      </TransitionGroup>

      <Transition name="fade">
        <div v-if="showResult && listRencana.length === 0" class="empty-state">
          <div class="empty-icon">📂</div>
          <h3>Data Tidak Ditemukan</h3>
          <p>Tidak ada jadwal kontrol pada periode ini.</p>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
/* --- 1. ANIMASI --- */
.slide-up-enter-active {
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-up-enter-from {
  transform: translateY(30px);
  opacity: 0;
}

.fade-enter-active {
  transition: opacity 0.4s;
}
.fade-enter-from {
  opacity: 0;
}

/* --- 2. LAYOUT & FILTER --- */
.rencana-view {
  padding: 20px;
  color: white;
}
.header-content {
  margin-bottom: 25px;
}
.page-title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 5px;
}
.page-subtitle {
  color: #94a3b8;
  font-size: 14px;
}

.filter-section {
  padding: 25px;
  background: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 16px;
  margin-bottom: 30px;
}
.filter-grid {
  display: grid;
  grid-template-columns: 1.5fr 1.5fr 1fr;
  gap: 20px;
  align-items: end;
}
.f-group label {
  display: block;
  font-size: 11px;
  font-weight: 800;
  color: #818cf8;
  margin-bottom: 8px;
  letter-spacing: 0.05em;
}
.custom-input,
.custom-select {
  width: 100%;
  background: #020617;
  border: 1px solid #334155;
  color: white;
  padding: 12px;
  border-radius: 10px;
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
  border-radius: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.3s;
}
.btn-primary-action:hover {
  background: #4f46e5;
}
.btn-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

/* --- 3. CARDS & HOVER ANIMATION --- */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 25px;
}

.medical-card {
  background: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 18px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  overflow: hidden;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

/* EFEK ZOOM SAAT HOVER */
.medical-card:hover {
  transform: scale(1.03);
  border-color: #6366f1;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3);
}

.m-card-header {
  padding: 15px 20px;
  border-bottom: 1px solid #1e293b;
  display: flex;
  justify-content: space-between;
}
.m-badge {
  background: rgba(99, 102, 241, 0.2);
  color: #a5b4fc;
  padding: 4px 10px;
  border-radius: 6px;
  font-weight: 700;
  font-size: 11px;
}
.m-id {
  color: #64748b;
  font-size: 11px;
  font-family: monospace;
}

.m-card-body {
  padding: 20px;
}
.patient-main {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
}
.p-icon {
  background: #1e293b;
  padding: 12px;
  border-radius: 14px;
  font-size: 22px;
}
.p-info h3 {
  font-size: 18px;
  margin: 0;
  color: #f8fafc;
}
.p-info p {
  font-size: 12px;
  color: #64748b;
  margin: 0;
}

.medical-details {
  background: #020617;
  padding: 15px;
  border-radius: 14px;
}
.info-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 13px;
}

/* DOKTER KE BARIS BARU */
.doctor-block {
  flex-direction: column;
  gap: 5px;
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
  font-weight: 700;
}
.highlight {
  color: #fbbf24;
  font-weight: 700;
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
  font-size: 11px;
  font-weight: 700;
  padding: 5px 12px;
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
.btn-detail {
  background: none;
  border: none;
  color: #818cf8;
  cursor: pointer;
  font-weight: 700;
}

.empty-state {
  text-align: center;
  padding: 60px;
  color: #64748b;
}

@media (max-width: 768px) {
  .filter-grid {
    grid-template-columns: 1fr;
  }
}
</style>
