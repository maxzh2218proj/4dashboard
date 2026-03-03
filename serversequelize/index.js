const express = require('express');
const app = express();
const cors = require("cors");
const http = require('http');
const { Server } = require('socket.io');
const diskInfo = require('node-disk-info');
const nodesystemstats = require('node-system-stats');

app.use(express.json());
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const db = require("./models");
const { usagePercent } = require('node-system-stats');

// Маршрут для проверки работы сервера
app.get('/', (req, res) => {
  res.send('<h1>Сервер работает!</h1>');
});

// Функция для получения информации о дисках
async function getDiskInfoFunc() {
  try {
    const disks = await diskInfo.getDiskInfo();
    return disks.map(disk => ({
      filesystem: disk.filesystem,
      size: disk.size,
      used: disk.used,
      available: disk.available,
      capacity: disk.capacity,
      mounted: disk.mounted,
    }));
  } catch (err) {
    console.error('Ошибка при получении информации о дисках:', err);
    return [];
  }
}

// Отправка данных о дисках клиенту каждые 5 секунд
io.on('connection', (socket) => {
  console.log('Клиент подключён:', socket.id);

  const sendInfo = async () => {

    const info = await getDiskInfoFunc();

    socket.emit('coresInfo', { usagePercent: nodesystemstats.usagePercent().percent, seconds: nodesystemstats.usagePercent().seconds, totalCores: nodesystemstats.totalCores, cpuModel: nodesystemstats.cpuModel, avgClockMHz: nodesystemstats.avgClockMHz() });
    
    socket.emit('diskInfo', info);

    socket.emit('memoryInfo', { showTotalMemory: nodesystemstats.showTotalMemory(), showFreeMemory: nodesystemstats.showFreeMemory() });

  };

  // Отправляем данные сразу после подключения
  sendInfo();

  // Затем каждые 5 секунд
  setInterval(sendInfo, 5000);

  socket.on('disconnect', () => {
    console.log('Клиент отключён:', socket.id);
  });
});

const cpuRoutes = require("./routes/cpuRoutes")
app.use("/cpu", cpuRoutes)

const memoryRoutes = require("./routes/memoryRoutes")
app.use("/memory", memoryRoutes)

db.sequelize.sync().then(() => {
    server.listen(3001, () => {
        console.log("Server run");
    });
});