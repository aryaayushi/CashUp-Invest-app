export const calculateProjection = (monthlySip, lumpsum, years, returnRatePercent) => {
  const months = years * 12;
  const bestRate = returnRatePercent + 4;
  const worstRate = Math.max(returnRatePercent - 4, 3);
  
  const calculateFV = (sip, lump, rate) => {
    let fvSip = 0;
    if (sip > 0) {
      const mRate = rate / 12 / 100;
      fvSip = sip * ((Math.pow(1 + mRate, months) - 1) / mRate) * (1 + mRate);
    }
    const fvLump = lump * Math.pow(1 + rate/100, years);
    return fvSip + fvLump;
  };

  const avgVal = calculateFV(monthlySip, lumpsum, returnRatePercent);
  const bestVal = calculateFV(monthlySip, lumpsum, bestRate);
  const worstVal = calculateFV(monthlySip, lumpsum, worstRate);
  
  const dataPoints = [];
  let currentSipVal = 0;
  for (let i = 1; i <= years; i++) {
    const currentMonths = i * 12;
    const invested = monthlySip * currentMonths + lumpsum;
    let val = calculateFV(monthlySip, lumpsum, returnRatePercent) * (i/years); // rough approximation for graph shape
    
    // exact point
    const mRate = returnRatePercent / 12 / 100;
    val = (monthlySip * ((Math.pow(1 + mRate, currentMonths) - 1) / mRate) * (1 + mRate)) + (lumpsum * Math.pow(1 + returnRatePercent/100, i));

    dataPoints.push({
      year: `Year ${i}`,
      invested: Math.round(invested),
      value: Math.round(val)
    });
  }

  const totalInvested = Math.round(monthlySip * months + lumpsum);
  return {
    totalInvested,
    estimatedValue: Math.round(avgVal),
    bestCase: Math.round(bestVal),
    worstCase: Math.round(worstVal),
    totalProfit: Math.round(avgVal - totalInvested),
    graphData: dataPoints
  };
};

export const fetchRecommendations = (profile, allFunds) => {
  // Simple logic to filter mock funds based on profile
  let filtered = [...allFunds];
  
  if (profile.risk) {
    if (profile.risk === 'Low') filtered = filtered.filter(f => f.risk === 'Low' || f.risk === 'Moderate');
    else if (profile.risk === 'High') filtered = filtered.filter(f => f.risk === 'High' || f.category === 'Equity');
    else filtered = filtered.filter(f => f.risk === 'Moderate' || f.risk === 'Low');
  }

  // Just return top 3
  return filtered.slice(0, 3);
};
