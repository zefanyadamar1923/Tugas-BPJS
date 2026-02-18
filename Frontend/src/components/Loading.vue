<template>
  <div class="monitoring-container">
    <h2 class="page-title">Monitoring Kunjungan</h2>

    <div class="content-card filter-section">
      <div class="filter-group">
        <label>Tanggal Kunjungan</label>
        <input type="date" v-model="tgl" class="styled-input" />
      </div>
      <div class="filter-group">
        <label>Jenis Pelayanan</label>
        <select v-model="jenis" class="styled-input">
          <option value="1">Rawat Jalan</option>
          <option value="2">Rawat Inap</option>
        </select>
      </div>
      <button @click="load" class="btn-load">Tampilkan Data</button>
    </div>

    <div class="content-card chart-section">
      <h3>Visualisasi Status Antrian</h3>
      <div class="chart-container">
        <Bar :data="chartData" :options="chartOptions" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-title {
  margin-bottom: 25px;
  font-size: 22px;
  color: #fff;
}
.content-card {
  background: #0f172a;
  padding: 25px;
  border-radius: 15px;
  border: 1px solid #1e293b;
  margin-bottom: 25px;
}

.filter-section {
  display: flex;
  align-items: flex-end;
  gap: 20px;
}
.filter-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.filter-group label {
  font-size: 12px;
  color: #94a3b8;
}

.styled-input {
  background: #020617;
  border: 1px solid #1e293b;
  padding: 10px;
  border-radius: 6px;
  color: #fff;
}
.btn-load {
  padding: 10px 25px;
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
}
.btn-load:hover {
  background: #2563eb;
}

.chart-section h3 {
  margin-bottom: 20px;
  font-size: 16px;
  color: #a78bfa;
}
.chart-container {
  height: 350px;
  width: 100%;
}
</style>
