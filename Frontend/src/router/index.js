import { createRouter, createWebHistory } from "vue-router";

import Dashboard from "../views/Dashboard.vue";
import Peserta from "../views/Peserta.vue";
import Monitoring from "../views/Monitoring.vue";
import RencanaKontrol from "../views/RencanaKontrol.vue";
import RencanaKontrolNoKP from "../views/RencanaKontrolNoKP.vue";

const routes = [
  { path: "/", component: Dashboard },
  { path: "/peserta", component: Peserta },
  { path: "/monitoring", component: Monitoring },
  { path: "/rencanakontrol", component: RencanaKontrol },
  { path: "/rencanakontrolnokp", component: RencanaKontrolNoKP },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");
  if (to.path !== "/login" && !token) next("/login");
  else next();
});

export default router;
