import { useState, useMemo, useEffect } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { DollarSign, ShoppingCart, Users, TrendingUp } from 'lucide-react';

import Card from '../components/Card';
import ChartCard from '../components/ChartCard';
import FilterBar from '../components/FilterBar';
import { mockData } from '../data/mockData';

import DiskPieChart from './DiskPieChart';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import io from 'socket.io-client';
import axios from "axios";
import "../App.css";

const Dashboard = () => {
  const [filters, setFilters] = useState({
    timeRange: 'month',
    category: 'all'
  });

  const filteredData = useMemo(() => {
    // In a real app, this would filter the actual data
    // For now, we'll just return the mock data
    return mockData;
  }, [filters]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const [Percent, setPercent] = useState(null);
  const [Seconds, setSeconds] = useState(null);
  const [TotalCores, setTotalCores] = useState(null);
  const [ModelCPU, setModelCPU] = useState("");
  const [ClockMHzAvg, setClockMHzAvg] = useState(null);
  const [ShowTotalMemory, setShowTotalMemory] = useState(null);
  const [ShowFreeMemory, setShowFreeMemory] = useState(null);

  const [cpuInfo, setCPUInfo] = useState([]);
  const [memoryInfo, setMemoryInfo] = useState([]);
  const [diskInfo, setDiskInfo] = useState([]);

  useEffect(() => {
      // Подключение к серверу Socket.IO
      const socket = io('http://localhost:3001');
  
      
  
      socket.on('coresInfo', (data) => {
        setPercent(data.percent);
        setSeconds(data.seconds);
        setTotalCores(data.totalCores);
        setModelCPU(data.cpuModel)
        setClockMHzAvg(data.avgClockMHz)
      });

      socket.on('diskInfo', (data) => {
        setDiskInfo(data);
      });

      socket.on('memoryInfo', (data) => {
        setShowTotalMemory(data.showTotalMemory);
        setShowFreeMemory(data.showFreeMemory);
      });

      const cpuData = async () => {

        try{

          const response = await axios.get(`http://localhost:3001/cpu`);
          setCPUInfo(response.data)

        }catch (error) {
          console.log(error);
        }

      }

      const memoryData = async () => {

        try{

          const response = await axios.get(`http://localhost:3001/memory`);
          setMemoryInfo(response.data)

        }catch (error) {
          console.log(error);
        }

      }

      cpuData();
      memoryData();
  
      //Перезагружать страницу браузера каждые 28 секунд
      setTimeout(() => { window.location.reload() }, 28000)
      // Отключаемся при уничтожении компонента
      return () => {
        socket.disconnect();
      };
    }, []);





    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);

    const [startDate2, setStartDate2] = useState(null);
    const [endDate2, setEndDate2] = useState(null);
    
      // Фильтрация данных по диапазону дат
      const filteredCPU = useMemo(() => {
        if (!startDate || !endDate) return cpuInfo.slice(-10);
    
        const start = new Date(startDate);
        const end = new Date(endDate);
    
        return cpuInfo.filter(order => {
          const orderDate = new Date(order.createdAt);
          return orderDate >= start && orderDate <= end;
        });
      }/***, [startDate, endDate]***/);

      // Фильтрация данных по диапазону дат
      const filteredMemory = useMemo(() => {
        if (!startDate2 || !endDate2) return memoryInfo.slice(-10);
    
        const start = new Date(startDate2);
        const end = new Date(endDate2);
    
        return memoryInfo.filter(order => {
          const orderDate = new Date(order.createdAt);
          return orderDate >= start && orderDate <= end;
        });
      }/***, [startDate2, endDate2]***/);


      const truncateTableCPU = async () => {

        if(window.confirm("Удалить данные CPU?")){

          await axios.delete(`http://localhost:3001/cpu/delete-all`);
          await axios
            .get("http://localhost:3001/cpu")
            .then((response) => {
              setCPUInfo(response.data);
            });

        }

      }

      const truncateTableMemory = async () => {

        if(window.confirm("Удалить данные Memory?")){

          await axios.delete(`http://localhost:3001/memory/delete-all`);
          await axios
            .get("http://localhost:3001/memory")
            .then((response) => {
              setMemoryInfo(response.data);
            });

        }

      }


  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Система мониторинга сервера</h1>
          {/*<p className="text-gray-600 mt-2">Monitor your key metrics and performance indicators</p>*/}
        </div>

        <div style={{display: "flex"}}>
              <div style={{flexGrow: "1"}}>
                <b>Всего ядер</b>
                <p>
                  <i>{TotalCores !== null ? TotalCores : 'Загрузка...'}</i>
                </p>
              </div>
              <div style={{flexGrow: "1"}}>
                <b>Модель процессора</b>
                <p>
                  <i>{ModelCPU !== null ? ModelCPU : 'Загрузка...'}</i>
                </p>
              </div>
              <div style={{flexGrow: "1"}}>
                <b>Средняя тактовая частота (МГц)</b>
                <p>
                  <i>{ClockMHzAvg !== null ? ClockMHzAvg : 'Загрузка...'}</i>
                </p>
              </div>
              <div style={{flexGrow: "1"}}>
                <b>Используемая память (%)</b>
                <p>
                  <i>{(ShowTotalMemory !== null && ShowFreeMemory !== null) ? ((ShowFreeMemory / ShowTotalMemory) * 100).toFixed(2) : 'Загрузка...'}</i>
                </p>
              </div>
          </div>

          <div style={{color: "red", marginTop: "30px", fontSize: "20px"}}><b>Мониторинг (каждая новая точка появляется на графике в течение 30-ти секунд)</b></div>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', marginTop: '100px' }}>
                  <div>
                    <label>С: </label>
                    <DatePicker
                      selected={startDate}
                      onChange={setStartDate}
                      selectsStart
                      startDate={startDate}
                      endDate={endDate}
                      placeholderText="Начало"
                    />
                  </div>
                  <div>
                    <label>По: </label>
                    <DatePicker
                      selected={endDate}
                      onChange={setEndDate}
                      selectsEnd
                      startDate={startDate}
                      endDate={endDate}
                      minDate={startDate}
                      placeholderText="Конец"
                    />
                  </div>
                </div>

        {/* Charts Grid */}
        <div className="dashboard-grid">
          <button style={{float: "right"}} onClick={()=>truncateTableCPU()}>Удалить данные CPU</button>
          {/* Sales Trend Chart */}
          <ChartCard title="Средняя тактовая частота">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                width={600}
                height={400}
                data={filteredCPU}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="createdAt"
                  tickFormatter={(unixTimestamp) =>
                    new Date(unixTimestamp).toLocaleDateString()
                  }
                />
                <YAxis />
                <Tooltip
                  labelFormatter={(label) =>
                    `Дата: ${new Date(label).toLocaleString()}`
                  }
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="avgClockMHz"
                  stroke="#8884d8"
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', marginTop: '100px' }}>
                  <div>
                    <label>С: </label>
                    <DatePicker
                      selected={startDate2}
                      onChange={setStartDate2}
                      selectsStart
                      startDate={startDate2}
                      endDate={endDate2}
                      placeholderText="Начало"
                    />
                  </div>
                  <div>
                    <label>По: </label>
                    <DatePicker
                      selected={endDate2}
                      onChange={setEndDate2}
                      selectsEnd
                      startDate={startDate2}
                      endDate={endDate2}
                      minDate={startDate2}
                      placeholderText="Конец"
                    />
                  </div>
                </div>

          <button style={{float: "right"}} onClick={()=>truncateTableMemory()}>Удалить данные Memory</button>

          {/* Sales Trend Chart */}
          <ChartCard title="Используемая память">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                width={600}
                height={400}
                data={filteredMemory}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="createdAt"
                  tickFormatter={(unixTimestamp) =>
                    new Date(unixTimestamp).toLocaleDateString()
                  }
                />
                <YAxis />
                <Tooltip
                  labelFormatter={(label) =>
                    `Дата: ${new Date(label).toLocaleString()}`
                  }
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="memoryUsage"
                  stroke="#8884d8"
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <div style={{display: "flex", justifyContent: "center", gap: "16px", marginTop: "100px"}}>
            {diskInfo.map((disk, index) => (
              <div key={index} style={{padding: "16px"}}>
                <b>{disk.mounted}</b>
                <DiskPieChart
                  diskName={disk.name}
                  used={disk.used}
                  available={disk.available}
                />
              </div>
            ))}
          </div>

          <div style={{marginTop: "100px"}}>
            <b>Информация о дисках</b>
            <table style={{ border: "1px solid black", width: '100%', marginTop: "20px" }}>
              <thead>
                <tr style={{ border: "1px solid black" }}>
                  <th>Точка монтирования</th>
                  <th>Файловая система</th>
                  <th>Использовано</th>
                  <th>Доступно</th>
                  <th>Всего</th>
                  <th>Занято (%)</th>
                </tr>
              </thead>
              <tbody>
                {diskInfo.map((disk, index) => (
                  <tr key={index}>
                    <td>{disk.mounted}</td>
                    <td>{disk.filesystem}</td>
                    <td>
                      {(disk.used / (1024 * 1024 * 1024)).toFixed(2)} ГБ
                    </td>
                    <td>
                      {(disk.available / (1024 * 1024 * 1024)).toFixed(2)} ГБ
                    </td>
                    <td>
                      {((disk.used + disk.available) / (1024 * 1024 * 1024)).toFixed(2)} ГБ
                    </td>
                    <td>{disk.capacity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
      
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;