import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  Wallet,
  LineChart,
  Newspaper,
  Calendar,
  Settings,
  BookOpen,
  Bot,
  BrainCircuit,
  Network,
  CircuitBoard,
  Database,
  HelpCircle,
  BarChart2,
  TrendingUp,
  Target,
  Zap,
  X,
  ChevronLeft
} from 'lucide-react';
import ThemeSwitcher from '@/components/ui/ThemeSwitcher';
import { motion } from 'framer-motion';

const NavItem = ({ item }) => {
  return (
    <NavLink
      to={item.path}
      end={item.exact}
      className={({ isActive }) => `
        flex items-center p-3 rounded-lg transition-all duration-200 text-sm font-medium
        ${isActive 
          ? 'bg-accent text-white shadow-lg' 
          : 'text-text-on-card-secondary hover:bg-white/10 hover:text-text-on-card-primary'
        }
      `}
    >
      <item.icon className="w-5 h-5 mr-3" />
      <span>{item.label}</span>
    </NavLink>
  );
};

const Sidebar = ({ isOpen = true, onClose, isMobile = false }) => {
  const [mousePosition, setMousePosition] = React.useState({ x: -100, y: -100 });
  const navRef = React.useRef(null);

  const handleMouseMove = (e) => {
    if (navRef.current) {
      const rect = navRef.current.getBoundingClientRect();
      setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: -100, y: -100 });
  };

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && isMobile && isOpen && onClose) {
      onClose();
    }
  };

  React.useEffect(() => {
    if (isMobile && isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isMobile, isOpen]);

  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Dashboard', exact: true },
    { path: '/portfolio', icon: Wallet, label: 'Portfolio', exact: true },
    { path: '/watchlist', icon: LineChart, label: 'Watchlist', exact: true },
    { path: '/markets', icon: BarChart2, label: 'Markets', exact: true },
    { path: '/news', icon: Newspaper, label: 'News Hub', exact: true },
    { path: '/calendar', icon: Calendar, label: 'Economic Calendar', exact: true },
  ];

  const tradingTools = [
    { path: '/trade-journal', icon: BookOpen, label: 'Trade Journal', exact: true },
    { path: '/market-scanner', icon: Target, label: 'Market Scanner', exact: true },
    { path: '/dark-pool', icon: Database, label: 'Dark Pool', exact: true },
    { path: '/derivatives', icon: Network, label: 'Derivatives', exact: true },
    { path: '/heatmap', icon: CircuitBoard, label: 'Market Heatmap', exact: true },
  ];

  const aiSuite = [
    { path: '/ai-suite', icon: BrainCircuit, label: 'AI Suite', exact: true },
    { path: '/ai-copilot', icon: Bot, label: 'AI Copilot', exact: true },
    { path: '/ai-trading-bot', icon: Bot, label: 'AI Trading Bot', exact: true },
    { path: '/portfolio-analysis', icon: TrendingUp, label: 'Portfolio Analysis', exact: true },
    { path: '/correlation-matrix', icon: Network, label: 'Correlation Matrix', exact: true },
  ];

  const institutional = [
    { path: '/institutional-cockpit', icon: Zap, label: 'Institutional Cockpit', exact: true },
    { path: '/institutional-bot', icon: Bot, label: 'Institutional Bot', exact: true },
    { path: '/backtesting', icon: LineChart, label: 'Backtesting', exact: true },
    { path: '/paper-trading', icon: TrendingUp, label: 'Paper Trading', exact: true },
  ];

  const settings = [
    { path: '/settings', icon: Settings, label: 'Settings', exact: true },
    { path: '/help', icon: HelpCircle, label: 'Help & Support', exact: true },
  ];

  return (
    <aside
      id="main-sidebar"
      className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-border-color bg-card-bg/95 backdrop-blur-md text-text-on-card-primary shadow-xl transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
      aria-label="Primary navigation"
      aria-hidden={!isOpen}
    >
      {/* Header */}
      <div className="px-4 py-6 border-b border-border-on-card bg-card-bg/100">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-lg font-bold text-text-on-card-primary">Blommy</h1>
          <div className="flex items-center gap-2">
            <ThemeSwitcher />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-text-on-card-secondary transition-colors hover:text-text-on-card-primary hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              title="Sidebar-ı bağla"
            >
              {isMobile ? <X className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <nav 
        ref={navRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        role="navigation"
        aria-label="Main navigation"
        className="flex-1 px-4 py-6 space-y-6 overflow-y-auto scrollbar-thin relative bg-card-bg/100"
      >
        <motion.div
          className="absolute top-0 left-0 w-full h-full pointer-events-none z-0"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255, 255, 255, 0.02), transparent 70%)`,
          }}
          animate={{ x: mousePosition.x - 250, y: mousePosition.y - 250, width: 500, height: 500 }}
          transition={{ type: 'tween', ease: 'easeOut', duration: 0.2 }}
        />
        
        {/* Main Navigation */}
        <div className="relative z-10">
          <h2 className="px-3 mb-3 text-xs font-semibold tracking-wider text-text-on-card-secondary uppercase">Main</h2>
          <div className="space-y-1">
            {navItems.map((item) => <NavItem key={item.path} item={item} />)}
          </div>
        </div>

        {/* Trading Tools */}
        <div className="relative z-10">
          <h2 className="px-3 mb-3 text-xs font-semibold tracking-wider text-text-on-card-secondary uppercase">Trading Tools</h2>
          <div className="space-y-1">
            {tradingTools.map((item) => <NavItem key={item.path} item={item} />)}
          </div>
        </div>

        {/* AI Suite */}
        <div className="relative z-10">
          <h2 className="px-3 mb-3 text-xs font-semibold tracking-wider text-text-on-card-secondary uppercase">AI Suite</h2>
          <div className="space-y-1">
            {aiSuite.map((item) => <NavItem key={item.path} item={item} />)}
          </div>
        </div>

        {/* Institutional */}
        <div className="relative z-10">
          <h2 className="px-3 mb-3 text-xs font-semibold tracking-wider text-text-on-card-secondary uppercase">Institutional</h2>
          <div className="space-y-1">
            {institutional.map((item) => <NavItem key={item.path} item={item} />)}
          </div>
        </div>

        {/* Settings */}
        <div className="relative z-10">
          <h2 className="px-3 mb-3 text-xs font-semibold tracking-wider text-text-on-card-secondary uppercase">Settings</h2>
          <div className="space-y-1">
            {settings.map((item) => <NavItem key={item.path} item={item} />)}
          </div>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
