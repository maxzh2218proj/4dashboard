const express = require("express");
const router = express.Router();
const { cpu } = require("../models");
const nodesystemstats = require('node-system-stats');
const cron = require("node-cron");
const axios = require('axios');

router.get("/", async (req, res) => {

  const data = await cpu.findAll();
  res.json(data);

});

router.post("/", async (req, res) => {
  const data = await nodesystemstats.avgClockMHz();
  cpu.create({avgClockMHz: data});
  res.json(data);
})

async function axiosPostData() {
    try {
        const response = await axios.post('http://localhost:3001/cpu');
        console.log(response.data);
    } catch (error) {
        console.error('Ошибка при получении данных:', error);
    }
}

router.delete('/delete-all', async (req, res) => {
  try {
    const result = await cpu.destroy({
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