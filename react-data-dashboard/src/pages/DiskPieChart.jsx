import { PieChart, Pie, Tooltip, Legend } from 'recharts';

const DiskPieChart = ({ diskName, used, available }) => {
  const data = [
    { name: 'Использовано', value: used/1024/1024/1024, fill: "#fc5858" },
    { name: 'Свободно', value: available/1024/1024/1024, fill: "#58fc74" }
  ];

  return (
    <PieChart width={400} height={400}>
      <Pie
        data={data}
        dataKey="value"
        nameKey="name"
        cx="50%"
        cy="50%"
        outerRadius={100}
        fill="fill"
      />
      <Tooltip />
      <Legend />
    </PieChart>
  );
};

export default DiskPieChart;