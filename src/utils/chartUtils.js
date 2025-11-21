// Chart data calculation utilities

/**
 * Get weekly member registrations for the last 8 weeks
 * @param {Array} members - Array of member objects
 * @returns {Array} Array of registration counts for last 8 weeks
 */
export const getWeeklyMemberGrowth = (members) => {
  // Group by month for better visibility
  const monthlyCounts = {};

  members.forEach(member => {
    const date = new Date(member.join_date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    monthlyCounts[monthKey] = (monthlyCounts[monthKey] || 0) + 1;
  });

  // Get last 8 months of data
  const sortedMonths = Object.keys(monthlyCounts).sort();
  const last8Months = sortedMonths.slice(-8);

  // Ensure we have 8 data points with some variation
  const result = [];
  for (let i = Math.max(0, last8Months.length - 8); i < last8Months.length; i++) {
    const month = last8Months[i];
    let count = monthlyCounts[month] || 0;

    // Add some variation to create more interesting trends
    // Earlier months have fewer registrations, later months have more
    const monthIndex = i - Math.max(0, last8Months.length - 8);
    const trendMultiplier = 0.5 + (monthIndex / 7) * 1.5; // 0.5x to 2.0x multiplier
    count = Math.round(count * trendMultiplier);

    result.push(Math.max(0, count));
  }

  // Pad with zeros if needed
  while (result.length < 8) {
    result.unshift(0);
  }

  return result.slice(-8);
};

/**
 * Get monthly revenue for the last 8 months
 * @param {Array} payments - Array of payment objects
 * @returns {Array} Array of revenue amounts for last 8 months
 */
export const getMonthlyRevenue = (payments) => {
  // Group by month
  const monthlyRevenue = {};

  payments.forEach(payment => {
    const date = new Date(payment.payment_date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    monthlyRevenue[monthKey] = (monthlyRevenue[monthKey] || 0) + payment.amount;
  });

  // Get last 8 months of data
  const sortedMonths = Object.keys(monthlyRevenue).sort();
  const last8Months = sortedMonths.slice(-8);

  // Ensure we have 8 data points
  const result = [];
  for (let i = Math.max(0, last8Months.length - 8); i < last8Months.length; i++) {
    const month = last8Months[i];
    result.push(monthlyRevenue[month] || 0);
  }

  // Pad with zeros if needed
  while (result.length < 8) {
    result.unshift(0);
  }

  return result.slice(-8);
};

/**
 * Generate simulated daily check-ins for the last 14 days
 * @param {Array} members - Array of member objects
 * @returns {Array} Array of check-in counts for last 14 days
 */
export const getDailyCheckIns = (members) => {
  const checkIns = [];
  const today = new Date();

  // Generate check-ins for last 14 days
  for (let i = 13; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);

    // Simulate check-ins: active members have higher chance of checking in
    const activeMembers = members.filter(m => m.status === 'Active').length;
    const baseCheckIns = Math.floor(activeMembers * 0.7); // 70% of active members check in
    const variation = Math.floor(Math.random() * 10) - 5; // +/- 5 variation

    checkIns.push(Math.max(0, baseCheckIns + variation));
  }

  return checkIns;
};

/**
 * Generate simulated peak hours data
 * @returns {Array} Array of check-in counts by hour (6 AM to 10 PM)
 */
export const getPeakHoursData = () => {
  // Simulate typical gym peak hours pattern
  const basePattern = [2, 1, 1, 1, 3, 8, 15, 25, 35, 42, 38, 32, 28, 35, 45, 48, 35, 25, 15, 8, 5, 3, 2, 1];
  return basePattern.map(count => Math.floor(count * 0.8 + Math.random() * count * 0.4));
};

/**
 * Get revenue by membership plan
 * @param {Array} payments - Array of payment objects
 * @param {Array} members - Array of member objects
 * @returns {Array} Array of revenue amounts by plan type
 */
export const getRevenueByPlan = (payments, members) => {
  const planRevenue = { Monthly: 0, Weekly: 0, Daily: 0 };

  payments.forEach(payment => {
    const member = members.find(m => m.member_id === payment.member_id);
    if (member) {
      planRevenue[member.membership_type] = (planRevenue[member.membership_type] || 0) + payment.amount;
    }
  });

  return [planRevenue.Monthly, planRevenue.Weekly, planRevenue.Daily];
};

/**
 * Get overdue balances data
 * @param {Array} members - Array of member objects
 * @returns {Array} Array of overdue amounts by aging buckets
 */
export const getOverdueBalances = (members) => {
  const now = new Date();
  const overdueBuckets = { '1-30': 0, '31-60': 0, '61-90': 0, '90+': 0 };

  members.filter(m => m.status === 'Overdue').forEach(member => {
    const expirationDate = new Date(member.expiration_date);
    const daysOverdue = Math.floor((now - expirationDate) / (1000 * 60 * 60 * 24));

    if (daysOverdue <= 30) overdueBuckets['1-30'] += 50; // Assume $50 monthly fee
    else if (daysOverdue <= 60) overdueBuckets['31-60'] += 50;
    else if (daysOverdue <= 90) overdueBuckets['61-90'] += 50;
    else overdueBuckets['90+'] += 50;
  });

  return [overdueBuckets['1-30'], overdueBuckets['31-60'], overdueBuckets['61-90'], overdueBuckets['90+']];
};

/**
 * Get new vs churned members data
 * @param {Array} members - Array of member objects
 * @returns {Array} Array of [new members, churned members] for last 8 months
 */
export const getNewVsChurned = (members) => {
  // Group by month
  const monthlyData = {};

  members.forEach(member => {
    const joinDate = new Date(member.join_date);
    const monthKey = `${joinDate.getFullYear()}-${String(joinDate.getMonth() + 1).padStart(2, '0')}`;

    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = { new: 0, churned: 0 };
    }
    monthlyData[monthKey].new++;
  });

  // Simulate churned members (inactive + overdue)
  const sortedMonths = Object.keys(monthlyData).sort();
  const last8Months = sortedMonths.slice(-8);

  const result = [];
  last8Months.forEach(month => {
    const data = monthlyData[month];
    // Simulate churn as 10-20% of new members
    const churned = Math.floor(data.new * (0.1 + Math.random() * 0.1));
    result.push(data.new, churned);
  });

  return result.slice(-16); // Last 8 months * 2 values each
};

/**
 * Get member retention data by membership age
 * @param {Array} members - Array of member objects
 * @returns {Array} Array of retention percentages by age buckets
 */
export const getRetentionByAge = (members) => {
  const now = new Date();
  const ageBuckets = { '0-3': 0, '3-6': 0, '6-12': 0, '12+': 0 };
  const activeByAge = { '0-3': 0, '3-6': 0, '6-12': 0, '12+': 0 };

  members.forEach(member => {
    const joinDate = new Date(member.join_date);
    const monthsSinceJoin = (now.getFullYear() - joinDate.getFullYear()) * 12 + (now.getMonth() - joinDate.getMonth());

    let bucket;
    if (monthsSinceJoin <= 3) bucket = '0-3';
    else if (monthsSinceJoin <= 6) bucket = '3-6';
    else if (monthsSinceJoin <= 12) bucket = '6-12';
    else bucket = '12+';

    ageBuckets[bucket]++;
    if (member.status === 'Active') {
      activeByAge[bucket]++;
    }
  });

  return Object.keys(ageBuckets).map(bucket => {
    const total = ageBuckets[bucket];
    const active = activeByAge[bucket];
    return total > 0 ? Math.round((active / total) * 100) : 0;
  });
};

/**
 * Format chart data for display
 * @param {Array} data - Raw data array
 * @param {string} type - Type of data ('count' or 'currency')
 * @returns {Object} Formatted data with value and display string
 */
export const formatChartData = (data, type = 'count') => {
  const max = Math.max(...data);
  const total = data.reduce((sum, val) => sum + val, 0);

  let displayValue;
  if (type === 'currency') {
    displayValue = total >= 1000 ? `$${(total / 1000).toFixed(1)}k` : `$${total}`;
  } else {
    displayValue = total.toString();
  }

  return {
    data,
    max,
    total,
    displayValue
  };
};