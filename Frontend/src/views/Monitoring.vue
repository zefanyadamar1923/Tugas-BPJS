<script setup>
import { ref, onMounted } from "vue";
import { getMonitoringKunjungan } from "../api/bpjs.js";
import { Bar } from "vue-chartjs";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
);

const tglMonitor = ref(new Date().toISOString().split("T")[0]);
const jenisLayanan = ref("1");
const isLoading = ref(false);
const showResult = ref(false);

const listKunjungan = ref([]);
const rekapData = ref({ total: 0, rInap: 0, rJalan: 0 });

const handleFetchMonitoring = async () => {
  isLoading.value = true;
  try {
    const res = await getMonitoringKunjungan(
      tglMonitor.value,
      jenisLayanan.value
    );
    const dataSep = res.data.response?.sep || [];
    listKunjungan.value = dataSep;

    const total = dataSep.length;
    const rInap = dataSep.filter(
      (item) => item.jnsPelayanan === "R.Inap"
    ).length;
    const rJalan = total - rInap;

    rekapData.value = { total, rInap, rJalan };
    showResult.value = true;
  } catch (error) {
    console.error("Error:", error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  handleFetchMonitoring();
});
</script>

<template>
  <div class="monitoring-container">
    <header class="header-section">
      <h2 class="title">Monitoring SEP</h2>
      <p class="subtitle">
        Data kunjungan berdasarkan Surat Eligibilitas Peserta
      </p>
    </header>

    <div class="card-main filter-card">
      <div class="filter-grid">
        <div class="input-field">
          <label>TANGGAL SEP</label>
          <input v-model="tglMonitor" type="date" />
        </div>
        <div class="input-field">
          <label>JENIS PELAYANAN</label>
          <select v-model="jenisLayanan">
            <option value="1">Rawat Jalan</option>
            <option value="2">Rawat Inap</option>
          </select>
        </div>
      </div>
      <button
        @click="handleFetchMonitoring"
        :disabled="isLoading"
        class="btn-refresh"
      >
        <span v-if="isLoading">⏳ Memproses Data...</span>
        <span v-else>⚡ Refresh Data</span>
      </button>
    </div>

    <div v-if="showResult" class="fade-in">
      <div class="stats-grid">
        <div class="stat-card">
          <span class="label">TOTAL SEP</span>
          <h2 class="value text-purple">{{ rekapData.total }}</h2>
        </div>
        <div class="stat-card">
          <span class="label">RAWAT INAP</span>
          <h2 class="value text-pink">{{ rekapData.rInap }}</h2>
        </div>
        <div class="stat-card">
          <span class="label">RAWAT JALAN</span>
          <h2 class="value text-green">{{ rekapData.rJalan }}</h2>
        </div>
      </div>

      <div class="card-main table-section">
        <h3 class="table-title">Daftar Pasien (SEP)</h3>
        <div class="table-responsive">
          <table class="modern-table">
            <thead>
              <tr>
                <th>No. SEP</th>
                <th>Nama Pasien</th>
                <th>Diagnosa</th>
                <th>Tgl Pulang</th>
                <th>Kelas</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="sep in listKunjungan" :key="sep.noSep">
                <td class="col-sep">{{ sep.noSep }}</td>
                <td class="col-name">{{ sep.nama }}</td>
                <td class="col-diag">{{ sep.diagnosa }}</td>
                <td class="col-date">{{ sep.tglPlgSep }}</td>
                <td class="col-class">Kelas {{ sep.kelasRawat }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Main Container */
.monitoring-container {
  padding: 10px;
  color: #f8fafc;
}

.header-section {
  margin-bottom: 25px;
}
.title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 5px;
}
.subtitle {
  color: #94a3b8;
  font-size: 14px;
}

/* Global Cards */
.card-main {
  background: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 12px;
  padding: 24px;
}

/* Filter Card */
.filter-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}
.input-field label {
  display: block;
  font-size: 11px;
  font-weight: 800;
  color: #8b5cf6;
  margin-bottom: 8px;
}
.input-field input,
.input-field select {
  width: 100%;
  background: #020617;
  border: 1px solid #334155;
  color: white;
  padding: 12px;
  border-radius: 8px;
  outline: none;
  transition: 0.3s;
}
.input-field input:focus {
  border-color: #8b5cf6;
}

.btn-refresh {
  width: 100%;
  background: #8b5cf6;
  color: white;
  border: none;
  font-weight: 700;
  padding: 14px;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s;
}
.btn-refresh:hover {
  background: #7c3aed;
  transform: translateY(-2px);
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
  margin: 25px 0;
}
.stat-card {
  background: #0f172a;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid #1e293b;
  text-align: left;
}
.stat-card .label {
  font-size: 10px;
  font-weight: 900;
  color: #64748b;
  letter-spacing: 0.5px;
}
.stat-card .value {
  font-size: 32px;
  font-weight: 800;
  margin-top: 5px;
}

.text-purple {
  color: #a78bfa;
}
.text-pink {
  color: #f472b6;
}
.text-green {
  color: #4ade80;
}

/* Modern Table */
.table-section {
  margin-top: 25px;
  padding: 0;
  overflow: hidden;
}
.table-title {
  padding: 20px;
  font-size: 16px;
  font-weight: 700;
  color: #e2e8f0;
  border-bottom: 1px solid #1e293b;
}

.table-responsive {
  overflow-x: auto;
}
.modern-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 800px;
}
.modern-table th {
  background: #1e293b;
  color: #94a3b8;
  font-size: 11px;
  text-transform: uppercase;
  padding: 15px 20px;
  text-align: left;
}
.modern-table td {
  padding: 15px 20px;
  border-bottom: 1px solid #1e293b;
  font-size: 13px;
}

.col-sep {
  font-family: "Courier New", monospace;
  color: #94a3b8;
}
.col-name {
  font-weight: 600;
  color: #f1f5f9;
}
.col-diag {
  color: #fbbf24;
  font-weight: 700;
}
.col-date {
  color: #94a3b8;
}
.col-class {
  color: #38bdf8;
}

.modern-table tr:hover {
  background: rgba(139, 92, 246, 0.05);
}

/* Animations */
.fade-in {
  animation: fadeIn 0.5s ease-in-out;
}
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .filter-grid,
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
