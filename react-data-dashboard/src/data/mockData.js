export const generateMockData = () => {
  const categories = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports'];
  const regions = ['North', 'South', 'East', 'West'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  // Sales data for line chart
  const salesData = months.map(month => ({
    month,
    sales: Math.floor(Math.random() * 10000) + 5000,
    revenue: Math.floor(Math.random() * 50000) + 20000,
    customers: Math.floor(Math.random() * 1000) + 500
  }));
  
  // Category data for pie chart
  const categoryData = categories.map(category => ({
    name: category,
    value: Math.floor(Math.random() * 10000) + 2000,
    color: `#${Math.floor(Math.random()*16777215).toString(16)}`
  }));
  
  // Regional data for bar chart
  const regionalData = regions.map(region => ({
    region,
    sales: Math.floor(Math.random() * 50000) + 10000,
    growth: (Math.random() * 30 - 10).toFixed(1)
  }));
  
  // Performance metrics
  const performanceData = months.map(month => ({
    month,
    conversion: (Math.random() * 10 + 2).toFixed(1),
    bounce: (Math.random() * 20 + 10).toFixed(1),
    engagement: (Math.random() * 40 + 60).toFixed(1)
  }));
  
  return {
    salesData,
    categoryData,
    regionalData,
    performanceData,
    summary: {
      totalSales: 145230,
      totalRevenue: 892450,
      avgOrderValue: 156.78,
      customerCount: 8421,
      growth: 12.3
    }
  };
};

export const mockData = generateMockData();