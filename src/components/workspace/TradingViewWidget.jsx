import React, { useEffect, useRef, memo } from 'react';

const TradingViewWidget = ({ symbol = 'EURUSD', interval = '60' }) => {
  const container = useRef();
  const scriptRef = useRef();

  useEffect(() => {
    if (!container.current) return;

    // Remove old script if exists
    if (scriptRef.current) {
      scriptRef.current.remove();
    }

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol: `OANDA:${symbol.replace('/', '')}`,
      interval: interval,
      timezone: 'Etc/UTC',
      theme: 'dark',
      style: '1',
      locale: 'en',
      enable_publishing: false,
      backgroundColor: 'rgba(0, 0, 0, 1)',
      gridColor: 'rgba(42, 46, 57, 0.06)',
      hide_top_toolbar: false,
      hide_legend: false,
      save_image: false,
      calendar: false,
      support_host: 'https://www.tradingview.com',
      studies: [
        'STD;EMA',
        'STD;VWAP'
      ],
      show_popup_button: true,
      popup_width: '1000',
      popup_height: '650'
    });

    container.current.appendChild(script);
    scriptRef.current = script;

    return () => {
      if (scriptRef.current) {
        scriptRef.current.remove();
      }
    };
  }, [symbol, interval]);

  return (
    <div className="tradingview-widget-container h-full" ref={container}>
      <div className="tradingview-widget-container__widget h-full"></div>
    </div>
  );
};

export default memo(TradingViewWidget);

