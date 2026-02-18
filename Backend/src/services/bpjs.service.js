const axios = require('axios');
const dateRange = require('../utils/dateRange');
const bpjsHeader = require('../utils/bpjsHeader');

async function getTaskRange(start, end) {
  const dates = dateRange(start, end);
  const result = [];

  for (const tanggal of dates) {

    // ambil antrian per tanggal
    const antrianRes = await axios.get(
      `${process.env.BPJS_URL}/antreanpertanggal/${tanggal}`,
      { headers: bpjsHeader() }
    );

    const antrianList = antrianRes.data?.response?.list || [];

    for (const a of antrianList) {

      // ambil task berdasarkan kodebooking
      const taskRes = await axios.post(
        `${process.env.BPJS_URL}/listwaktutaskid`,
        { kodebooking: a.kodebooking },
        { headers: bpjsHeader() }
      );

      const taskList = taskRes.data?.response?.list || [];

      result.push({
        tanggal,
        kodebooking: a.kodebooking,
        task: taskList.sort(
          (x, y) => new Date(x.waktu) - new Date(y.waktu)
        )
      });
    }
  }

  return result;
}

module.exports = {
  getTaskRange
};
