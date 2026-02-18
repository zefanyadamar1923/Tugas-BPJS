<script setup>
import { ref } from "vue";
import { getPeserta } from "../api/bpjs.js"; // Menggunakan export dari api.js Anda

// State untuk Form Input
const searchNik = ref("");
const searchTglSep = ref("");
const isSearching = ref(false);
const showResult = ref(false);

// State untuk menyimpan data lengkap peserta sesuai JSON Anda
const dataPeserta = ref(null);

const handleSearch = async () => {
  if (!searchNik.value || !searchTglSep.value) {
    alert("NIK dan Tanggal SEP wajib diisi");
    return;
  }

  isSearching.value = true;
  showResult.value = false;
  dataPeserta.value = null;

  try {
    const response = await getPeserta(searchNik.value, searchTglSep.value);

    // Sesuai struktur standar BPJS: response.data.response.peserta
    if (
      response.data &&
      response.data.response &&
      response.data.response.peserta
    ) {
      dataPeserta.value = response.data.response.peserta;
      showResult.value = true;
    } else {
      alert("Data tidak ditemukan dalam format yang sesuai");
    }
  } catch (error) {
    console.error("Gagal mengambil data:", error);
    // Error alert sudah ditangani oleh interceptor di api.js Anda
  } finally {
    isSearching.value = false;
  }
};
</script>

<template>
  <div class="peserta-page">
    <div class="header-section mb-6">
      <h2 class="text-2xl font-bold">Cari Data Peserta</h2>
      <p class="text-slate-400 text-sm">
        Validasi kepesertaan berdasarkan NIK dan Tanggal SEP
      </p>
    </div>

    <div class="card-bg mb-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
        <div class="input-group">
          <label class="label-text">NIK / No. KTP</label>
          <input
            v-model="searchNik"
            type="text"
            placeholder="16 Digit NIK"
            class="input-dark"
          />
        </div>
        <div class="input-group">
          <label class="label-text">Tanggal SEP</label>
          <input v-model="searchTglSep" type="date" class="input-dark" />
        </div>
        <button
          @click="handleSearch"
          :disabled="isSearching"
          class="btn-primary"
        >
          {{ isSearching ? "⏳ Mencari..." : "🔍 Cari Peserta" }}
        </button>
      </div>
    </div>

    <div
      v-if="showResult && dataPeserta"
      class="result-container animate-fade-in"
    >
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="card-bg border-l-4 border-indigo-500">
          <h3
            class="text-indigo-400 font-bold mb-4 uppercase text-xs tracking-wider"
          >
            Profil Dasar
          </h3>
          <div class="space-y-4">
            <div class="info-box">
              <label>Nama Lengkap</label>
              <p class="text-lg font-bold">{{ dataPeserta.nama }}</p>
            </div>
            <div class="info-box">
              <label>No. Kartu BPJS</label>
              <p class="text-indigo-400 font-mono text-lg">
                {{ dataPeserta.noKartu }}
              </p>
            </div>
            <div class="info-box">
              <label>NIK</label>
              <p>{{ dataPeserta.nik }}</p>
            </div>
            <div class="info-box">
              <label>Status Peserta</label>
              <span
                class="status-badge"
                :class="
                  dataPeserta.statusPeserta.kode === '0' ? 'active' : 'inactive'
                "
              >
                {{ dataPeserta.statusPeserta.keterangan }}
              </span>
            </div>
          </div>
        </div>

        <div class="card-bg">
          <h3
            class="text-indigo-400 font-bold mb-4 uppercase text-xs tracking-wider"
          >
            Detail Kepesertaan
          </h3>
          <div class="space-y-4">
            <div class="info-box">
              <label>Jenis Kelamin</label>
              <p>{{ dataPeserta.sex === "L" ? "Laki-Laki" : "Perempuan" }}</p>
            </div>
            <div class="info-box">
              <label>Tanggal Lahir / Umur</label>
              <p>
                {{ dataPeserta.tglLahir }} ({{ dataPeserta.umur.umurSekarang }})
              </p>
            </div>
            <div class="info-box">
              <label>Hak Kelas</label>
              <p>{{ dataPeserta.hakKelas.keterangan }}</p>
            </div>
            <div class="info-box">
              <label>Jenis Peserta</label>
              <p>{{ dataPeserta.jenisPeserta.keterangan }}</p>
            </div>
          </div>
        </div>

        <div class="card-bg">
          <h3
            class="text-indigo-400 font-bold mb-4 uppercase text-xs tracking-wider"
          >
            Provider & Informasi
          </h3>
          <div class="space-y-4">
            <div class="info-box">
              <label>Faskes Tingkat I</label>
              <p>
                {{ dataPeserta.provUmum.nmProvider }} ({{
                  dataPeserta.provUmum.kdProvider
                }})
              </p>
            </div>
            <div class="info-box">
              <label>No. Rekam Medis / HP</label>
              <p>
                {{ dataPeserta.mr.noMR }} /
                {{ dataPeserta.mr.noTelepon || "-" }}
              </p>
            </div>
            <div class="info-box">
              <label>Informasi Medis</label>
              <p class="text-yellow-500 font-semibold">
                {{ dataPeserta.informasi.prolanisPRB || "Tidak Ada" }}
              </p>
            </div>
            <div class="info-box">
              <label>Tgl Cetak Kartu</label>
              <p>{{ dataPeserta.tglCetakKartu }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card-bg {
  background: #0f172a;
  padding: 24px;
  border-radius: 16px;
  border: 1px solid #1e293b;
}

.input-dark {
  width: 100%;
  background: #020617;
  border: 1px solid #1e293b;
  color: white;
  padding: 12px;
  border-radius: 10px;
  outline: none;
  transition: 0.3s;
}

.input-dark:focus {
  border-color: #8b5cf6;
}

.label-text {
  display: block;
  font-size: 11px;
  color: #8b5cf6;
  font-weight: bold;
  text-transform: uppercase;
  margin-bottom: 8px;
}

.btn-primary {
  background: #8b5cf6;
  color: white;
  padding: 12px 24px;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
  border: none;
  transition: 0.3s;
}

.btn-primary:hover:not(:disabled) {
  background: #7c3aed;
  transform: translateY(-2px);
}

.info-box label {
  display: block;
  font-size: 10px;
  color: #64748b;
  text-transform: uppercase;
  font-weight: 800;
  margin-bottom: 2px;
}

.info-box p {
  color: #f1f5f9;
  font-size: 15px;
}

.status-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
}

.status-badge.active {
  background: rgba(34, 197, 94, 0.1);
  color: #22c55e;
}
.status-badge.inactive {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}

.animate-fade-in {
  animation: fadeIn 0.5s ease-out;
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
</style>
