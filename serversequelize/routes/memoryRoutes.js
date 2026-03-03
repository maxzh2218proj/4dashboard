const express = require("express");
const router = express.Router();
const { memory } = require("../models");
const nodesystemstats = require('node-system-stats');
const cron = require("node-cron");
const axios = require('axios');

router.get("/", async (req, res) => {

  const data = await memory.findAll();
  res.json(data);

});

router.post("/", async (req, res) => {
  const value1 = await nodesystemstats.showFreeMemory();
  const value2 = await nodesystemstats.showTotalMemory();
  const memoryUsage = value2 - value1;
  memory.create({showFreeMemory: value1, showTotalMemory: value2, memoryUsage: memoryUsage});
  res.json(memoryUsage);
})

async function axiosPostData() {
    try {
        const response = await axios.post('http://localhost:3001/memory');
        console.log(response.data);
    } catch (error) {
        console.error('Ошибка при получении данных:', error);
    }
}

router.delete('/delete-all', async (req, res) => {
  try {
    const result = await memory.destroy({
      where: {} // Пустое условие — удаляем всё
    });

    res.status(200).json({
      message: `Удалено записей: ${result}`
    });
  } catch (error) {
    console.error('Ошибка при удалении:', error);
    res.status(500).json({
      error: 'Произошла ошибка при удалении записей'
    });
  }
});

cron.schedule("*/30 * * * * * *", () => {
  console.log("A cron job that runs every 30 seconds");
  axiosPostData();
});

module.exports = router;