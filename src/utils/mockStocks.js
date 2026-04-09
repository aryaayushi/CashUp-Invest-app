const prefixes = ["Quantum", "Apex", "Nexus", "Starlight", "Horizon", "Blue", "Red", "Green", "Titan", "Eco", "Global", "Next", "Pro", "Alpha", "Omega", "Prime", "Tech", "Bio", "Fin", "Auto"];
const suffixes = ["Inc", "Corp", "Ltd", "Group", "Holdings", "Technologies", "Solutions", "Motors", "Energy", "Bank", "Finance", "Pharma", "Industries", "Enterprises", "Systems", "Networks", "Labs"];
const sectors = ['Banking', 'IT', 'Pharma', 'Energy', 'Automobile', 'FMCG', 'Consumer Goods', 'Real Estate'];
const capabilities = ['Stable', 'Moderate', 'High Growth'];
const risks = ['Low Risk', 'Medium Risk', 'High Risk'];
const marketCaps = ['Large Cap', 'Mid Cap', 'Small Cap'];

const getRandomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getRandomPrice = (min, max) => (Math.random() * (max - min) + min).toFixed(2);
const getRandomChange = () => (Math.random() * 10 - 5).toFixed(2);

export const generateMockStocks = () => {
  const stocks = [];
  for (let i = 0; i < 150; i++) {
    const prefix = getRandomElement(prefixes);
    const suffix = getRandomElement(suffixes);
    const name = `${prefix} ${suffix}`;
    const symbol = (prefix.substring(0, 3) + suffix.substring(0, 1)).toUpperCase();
    
    // Assign reasonable combinations
    const priceRange = Math.random() > 0.8 ? [2000, 5000] : (Math.random() > 0.5 ? [500, 2000] : [50, 500]);
    const price = parseFloat(getRandomPrice(priceRange[0], priceRange[1]));
    
    const marketCap = getRandomElement(marketCaps);
    const change = parseFloat(getRandomChange());
    
    let riskLevel = 'Medium Risk';
    let returnPotential = 'Moderate';
    
    if (marketCap === 'Large Cap') {
      riskLevel = Math.random() > 0.2 ? 'Low Risk' : 'Medium Risk';
      returnPotential = 'Stable';
    } else if (marketCap === 'Small Cap') {
      riskLevel = Math.random() > 0.5 ? 'High Risk' : 'Medium Risk';
      returnPotential = Math.random() > 0.5 ? 'High Growth' : 'Moderate';
    } else {
      riskLevel = getRandomElement(risks);
      returnPotential = getRandomElement(capabilities);
    }
    
    // AI Score (0 to 10)
    let aiScore = (Math.random() * 10).toFixed(1);
    
    // Low risk + high return + stable = better score
    if (riskLevel === 'Low Risk') {
        const val = parseFloat(aiScore) + 2;
        aiScore = Math.min(val, 9.9).toFixed(1);
    }

    stocks.push({
      id: `stock-${i}`,
      symbol,
      name,
      price,
      change,
      changePercent: ((change / price) * 100).toFixed(2),
      sector: getRandomElement(sectors),
      marketCap,
      riskLevel,
      returnPotential,
      aiScore: parseFloat(aiScore),
      peRatio: (Math.random() * 50 + 5).toFixed(2),
      high52Week: (price * (1 + Math.random() * 0.2)).toFixed(2),
      low52Week: (price * (1 - Math.random() * 0.2)).toFixed(2)
    });
  }
  
  // Sort alphabetically or keep random
  return stocks.sort((a,b) => a.name.localeCompare(b.name));
};

export const MOCK_STOCKS = generateMockStocks();
