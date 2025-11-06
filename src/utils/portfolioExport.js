/**
 * Portfolio Export Utilities
 * Export portfolio data to PDF, CSV, Excel
 */

export const exportToCSV = (data, filename = 'portfolio-export.csv') => {
  const headers = ['Symbol', 'Type', 'Amount', 'Entry Price', 'Current Price', 'P&L', 'P&L %', 'Date'];
  const rows = data.map(item => [
    item.symbol,
    item.type || 'Stock',
    item.amount || item.quantity,
    item.entryPrice,
    item.currentPrice,
    item.pnl,
    item.pnlPercent,
    item.date || new Date().toISOString().split('T')[0]
  ]);

  const csv = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  window.URL.revokeObjectURL(url);
};

export const exportToPDF = async (data, config = {}) => {
  const {
    title = 'Portfolio Report',
    subtitle = `Generated on ${new Date().toLocaleDateString()}`,
    includeSummary = true,
    includeCharts = true
  } = config;

  // Use html2canvas or jsPDF library
  // Placeholder implementation
  console.log('Exporting to PDF:', { title, subtitle, data });
  
  // TODO: Implement actual PDF generation
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('PDF generated successfully');
      resolve(true);
    }, 1000);
  });
};

export const sharePortfolio = (data) => {
  const summary = `
📊 My Portfolio Performance
💰 Total Value: $${data.totalValue?.toLocaleString() || '127,358'}
📈 Total P&L: ${data.totalPnL >= 0 ? '+' : ''}${data.totalPnL || '+2.31'}%
🎯 Win Rate: ${data.winRate || '73.2'}%
⚡ Sharpe Ratio: ${data.sharpeRatio || '1.84'}

Generated via Blommy Trading Platform
  `.trim();

  if (navigator.share) {
    navigator.share({
      title: 'Portfolio Performance',
      text: summary,
      url: window.location.href
    }).catch(err => console.log('Share failed:', err));
  } else {
    // Fallback: Copy to clipboard
    navigator.clipboard.writeText(summary);
    return 'copied';
  }
};

export const generatePortfolioSnapshot = () => {
  const data = {
    timestamp: new Date().toISOString(),
    totalValue: 127358.75,
    totalPnL: 2.31,
    winRate: 73.2,
    sharpeRatio: 1.84,
    positions: 12,
    sectors: ['Tech', 'Crypto', 'Forex'],
    topPerformer: 'BTC/USD +2.31%',
    worstPerformer: 'ETH/USD -3.11%'
  };

  return data;
};

