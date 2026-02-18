<template>
  <div class="bg-slate-900 p-6 rounded-xl">
    <h3 class="text-lg font-semibold mb-4">Monitoring Antrian</h3>
    <Bar :data="chartData" />
  </div>
</template>

<script setup>
import { Bar } from "vue-chartjs";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const chartData = {
  labels: ["Menunggu", "Dipanggil", "Selesai"],
  datasets: [
    {
      label: "Jumlah Antrian",
      data: [10, 5, 20],
      backgroundColor: ["#facc15", "#8b5cf6", "#22c55e"],
    },
  ],
};
</script>
