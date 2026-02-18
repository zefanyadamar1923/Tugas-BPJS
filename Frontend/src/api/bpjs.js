import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
});

api.interceptors.request.use((config) => {
  console.log("Request:", config.url);
  return config;
});

api.interceptors.response.use(
  (res) => res, // Mengembalikan object res utuh agar komponen bisa akses res.data
  (err) => {
    alert("API Error");
    return Promise.reject(err);
  }
);

// --- TAMBAHKAN EXPORT FUNGSI DI BAWAH INI ---

export const getPeserta = (nik, tglSEP) => {
  return api.get(`/bpjs/peserta/${nik}/${tglSEP}`);
};

export const getMonitoringKunjungan = (tgl, jenis) => {
  return api.get(`/bpjs/monitoring/kunjungan/${tgl}/${jenis}`);
};

export const getRencanaKontrol = (tglAwal, tglAkhir, filter) => {
  return api.get(`/bpjs/rencanakontrol/${tglAwal}/${tglAkhir}/${filter}`);
};

export const getRencanaKontrolNoKP = (bulan, tahun, noKP, filter) => {
  return api.get(
    `/bpjs/rencanakontrol/noKP/${bulan}/${tahun}/${noKP}/${filter}`
  );
};

export default api;
