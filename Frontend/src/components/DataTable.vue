<template>
  <div class="table-wrapper">
    <table v-if="items && items.length > 0">
      <thead>
        <tr>
          <th v-for="h in displayHeaders" :key="h">{{ h.toUpperCase() }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, i) in items" :key="i">
          <td v-for="h in displayHeaders" :key="h">
            {{ row[h] ?? "-" }}
          </td>
        </tr>
      </tbody>
    </table>
    <p v-else style="color: white; padding: 20px">Tidak ada data.</p>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  headers: Array,
  items: Array,
});

const displayHeaders = computed(() => {
  if (props.headers && props.headers.length > 0) return props.headers;
  return props.items && props.items.length > 0
    ? Object.keys(props.items[0])
    : [];
});
</script>
