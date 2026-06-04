import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  DollarSign, 
  Utensils, 
  Car, 
  Hotel, 
  Calendar, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Printer, 
  RotateCcw, 
  Info, 
  Phone, 
  ShieldCheck, 
  TrendingUp, 
  AlertTriangle, 
  Star, 
  Users, 
  Check,
  Compass,
  Navigation,
  ExternalLink,
  ChevronRight,
  Share2,
  Copy,
  Sun,
  Moon,
  LogIn,
  LogOut,
  User
} from 'lucide-react';

import { HUB_LOCATIONS, HOTELS_DATA, DINING_DATA, TRANSIT_DATA } from './data.js';
import { PieChart, Pie, Cell, Tooltip as ChartTooltip } from 'recharts';

const CURRENCY_CONFIGS = {
  INR: { code: 'INR', symbol: '₹', rate: 1.0, locale: 'en-IN', precision: 0 },
  USD: { code: 'USD', symbol: '$', rate: 0.012, locale: 'en-US', precision: 2 },
  EUR: { code: 'EUR', symbol: '€', rate: 0.011, locale: 'de-DE', precision: 2 },
  GBP: { code: 'GBP', symbol: '£', rate: 0.0094, locale: 'en-GB', precision: 2 },
  JPY: { code: 'JPY', symbol: '¥', rate: 1.88, locale: 'ja-JP', precision: 0 }
};

const getFutureDate = (dateStr, days) => {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
};

export default function App() {
  // --- STATE MANAGEMENT ---
  const [currentPage, setCurrentPage] = useState(1); // 1: Landing, 2: Dashboard, 3: Confirmation
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // --- DARK MODE STATE ---
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');

  // --- USER AUTHENTICATION STATE ---
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    try {
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginEmail, setLoginEmail] = useState('aranyaraha@gmail.com');
  const [loginName, setLoginName] = useState('Aranya Raha');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  // --- COMPREHENSIVE FILTERING STATES ---
  const [stayRatingFilter, setStayRatingFilter] = useState(0);
  const [stayMaxPriceFilter, setStayMaxPriceFilter] = useState(15000);
  const [stayTierFilter, setStayTierFilter] = useState('All');

  const [diningRatingFilter, setDiningRatingFilter] = useState(0);
  const [diningMaxPriceFilter, setDiningMaxPriceFilter] = useState(2000);
  const [diningPreferenceFilter, setDiningPreferenceFilter] = useState('All');

  const [transitRatingFilter, setTransitRatingFilter] = useState(0);
  const [transitMaxPriceFilter, setTransitMaxPriceFilter] = useState(3000);
  const [transitTypeFilter, setTransitTypeFilter] = useState('All');

  const [showStayFilters, setShowStayFilters] = useState(false);
  const [showDiningFilters, setShowDiningFilters] = useState(false);
  const [showTransitFilters, setShowTransitFilters] = useState(false);

  // --- SHARE STATES & LINKS ---
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);

  // Shared Link auto-load trigger with client-side fallback
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedHub = params.get('hub');
    if (sharedHub) {
      const bVal = Number(params.get('budget')) || 12500;
      const dVal = Number(params.get('duration')) || 2;
      const tVal = params.get('transport') || '4-Seater Car';
      const fVal = params.get('food') || 'Veg Indian';
      const hVal = params.get('tier') || '3-Star Hotel';
      const sName = params.get('stay');
      const dName = params.get('dining');
      const trName = params.get('transit');

      setHub(sharedHub);
      setBudget(bVal);
      setDuration(dVal);
      setStartDate('2026-05-23');
      setEndDate(getFutureDate('2026-05-23', dVal));
      setTransportType(tVal);
      setFoodPreference(fVal);
      setHotelTier(hVal);

      // Auto load the details in state
      setTimeout(() => {
        const matchedStays = HOTELS_DATA.filter(h => h.hub === sharedHub)
          .sort((a, b) => b.rating - a.rating)
          .map(item => ({
            ...item,
            totalCost: item.price * dVal,
            days: dVal,
            fitsInBudget: (item.price * dVal) <= bVal
          }));

        const matchedDining = DINING_DATA.filter(d => d.hub === sharedHub)
          .sort((a, b) => b.rating - a.rating)
          .map(item => ({
            ...item,
            totalCost: item.price * dVal,
            days: dVal,
            fitsInBudget: (item.price * dVal) <= bVal
          }));

        const matchedTransit = TRANSIT_DATA.filter(t => t.hub === sharedHub)
          .sort((a, b) => b.rating - a.rating)
          .map(item => ({
            ...item,
            totalCost: item.price * dVal,
            days: dVal,
            fitsInBudget: (item.price * dVal) <= bVal
          }));

        setStays(matchedStays);
        setDining(matchedDining);
        setTransit(matchedTransit);

        const sharedStay = matchedStays.find(s => s.name === sName) || matchedStays[0];
        const sharedDining = matchedDining.find(d => d.name === dName) || matchedDining[0];
        const sharedTransit = matchedTransit.find(t => t.name === trName) || matchedTransit[0];

        setSelectedStay(sharedStay || null);
        setSelectedDining(sharedDining || null);
        setSelectedTransit(sharedTransit || null);

        setCurrentPage(2);
      }, 350);
    }
  }, []);

  const getShareUrl = () => {
    const baseUrl = window.location.origin + window.location.pathname;
    const params = new URLSearchParams();
    params.set('hub', hub);
    params.set('budget', budget.toString());
    params.set('duration', duration.toString());
    params.set('transport', transportType);
    params.set('food', foodPreference);
    params.set('tier', hotelTier);
    if (selectedStay) params.set('stay', selectedStay.name);
    if (selectedDining) params.set('dining', selectedDining.name);
    if (selectedTransit) params.set('transit', selectedTransit.name);
    return `${baseUrl}?${params.toString()}`;
  };

  const handleCopyLink = () => {
    const link = getShareUrl();
    try {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(link);
      } else {
        const temp = document.createElement('input');
        temp.value = link;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error("Failed to copy link", e);
    }
  };

  const formatPrice = (priceInINR) => {
    if (priceInINR === undefined || priceInINR === null) return '';
    const config = CURRENCY_CONFIGS[selectedCurrency] || CURRENCY_CONFIGS.INR;
    const converted = priceInINR * config.rate;
    return `${config.symbol}${converted.toLocaleString(config.locale, {
      minimumFractionDigits: config.precision,
      maximumFractionDigits: config.precision
    })}`;
  };

  const [hub, setHub] = useState('New Delhi Railway Station');
  const [locationCoords, setLocationCoords] = useState(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState(null);
  const [budget, setBudget] = useState(12500);

  // Geolocation detector with secure fallback mechanics
  const fetchLiveLocation = () => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser status");
      setHub("Your Current Location");
      setLocationCoords({ lat: 28.6139, lng: 77.2090 });
      return;
    }

    setIsLocating(true);
    setLocationError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocationCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setHub("Your Current Location");
        setIsLocating(false);
      },
      (error) => {
        console.warn("Geolocation browser error detail:", error);
        let errorMsg = "Unable to retrieve device location coordinates";
        if (error.code === error.PERMISSION_DENIED) {
          errorMsg = "Permission denied. (To allow checking on your VM deployment, ensure you are running over https:// secure origins). Using simulated coordinates.";
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          errorMsg = "Position unavailable. Using simulated coordinates.";
        } else if (error.code === error.TIMEOUT) {
          errorMsg = "Location request timed out. Using simulated coordinates.";
        }
        
        setLocationError(errorMsg);
        // Automatically activate simulated coordinates to prevent flow disruption
        setHub("Your Current Location");
        setLocationCoords({ lat: 28.6139, lng: 77.2090 });
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 6000, maximumAge: 0 }
    );
  };
  const [duration, setDuration] = useState(2);
  const todayStr = '2026-05-23';
  const [startDate, setStartDate] = useState(todayStr);

  const [endDate, setEndDate] = useState(getFutureDate(todayStr, 2));

  const handleStartDateChange = (newStart) => {
    setStartDate(newStart);
    const start = new Date(newStart);
    const end = new Date(endDate);
    if (!isNaN(start.getTime())) {
      if (start >= end) {
        const nextEnd = getFutureDate(newStart, duration);
        setEndDate(nextEnd);
      } else {
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        setDuration(Math.min(7, Math.max(1, diffDays)));
      }
    }
  };

  const handleEndDateChange = (newEnd) => {
    setEndDate(newEnd);
    const start = new Date(startDate);
    const end = new Date(newEnd);
    if (!isNaN(start.getTime()) && !isNaN(end.getTime())) {
      if (end <= start) {
        const adjustedEnd = getFutureDate(startDate, 1);
        setEndDate(adjustedEnd);
        setDuration(1);
      } else {
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        setDuration(Math.min(7, Math.max(1, diffDays)));
      }
    }
  };

  const handleDurationChange = (newDuration) => {
    setDuration(newDuration);
    setEndDate(getFutureDate(startDate, newDuration));
  };

  const [transportType, setTransportType] = useState('4-Seater Car');
  const [foodPreference, setFoodPreference] = useState('Veg Indian');
  const [hotelTier, setHotelTier] = useState('3-Star Hotel');

  // Dashboard Options Data
  const [stays, setStays] = useState([]);
  const [dining, setDining] = useState([]);
  const [transit, setTransit] = useState([]);
  
  // Custom Selections
  const [selectedStay, setSelectedStay] = useState(null);
  const [selectedDining, setSelectedDining] = useState(null);
  const [selectedTransit, setSelectedTransit] = useState(null);

  // Loading/API state
  const [isGenerating, setIsGenerating] = useState(false);
  const [apiSuccess, setApiSuccess] = useState(false);

  // Time stamp
  const [currentTime, setCurrentTime] = useState('2026-05-20 19:10:24');

  // --- BUSINESS LOGIC: BACKEND INTEGRATION & CLIENT FALLBACK ---
  const generateCustomPlan = async () => {
    setIsGenerating(true);
    
    const requestPayload = {
      hub,
      budget,
      duration,
      transportType,
      foodPreference,
      hotelTier
    };

    try {
      // Attempt to hit our Node/Express backend
      const response = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestPayload)
      });

      if (response.ok) {
        const json = await response.json();
        const { data } = json;
        setStays(data.stays);
        setDining(data.dining);
        setTransit(data.transit);

        // Pre-select the smart recommended combo returned from the backend
        if (data.recommended) {
          setSelectedStay(data.recommended.stay);
          setSelectedDining(data.recommended.dining);
          setSelectedTransit(data.recommended.transit);
        } else {
          // If no full combo recommended, fallback to first elements
          setSelectedStay(data.stays[0] || null);
          setSelectedDining(data.dining[0] || null);
          setSelectedTransit(data.transit[0] || null);
        }
        setApiSuccess(true);
      } else {
        throw new Error('Backend offline');
      }
    } catch (err) {
      console.log('Using robust client-side processor fallback directly...', err);
      // Perform matching locally inside the browser
      // Filter & Sort Hotels
      const matchedStays = HOTELS_DATA.filter(h => h.hub === hub)
        .sort((a, b) => b.rating - a.rating)
        .map(item => ({
          ...item,
          totalCost: item.price * duration,
          days: duration,
          fitsInBudget: (item.price * duration) <= budget
        }));

      // Filter & Sort Dining
      const matchedDining = DINING_DATA.filter(d => d.hub === hub)
        .sort((a, b) => b.rating - a.rating)
        .map(item => ({
          ...item,
          totalCost: item.price * duration,
          days: duration,
          fitsInBudget: (item.price * duration) <= budget
        }));

      // Filter & Sort Transit
      const matchedTransit = TRANSIT_DATA.filter(t => t.hub === hub)
        .sort((a, b) => b.rating - a.rating)
        .map(item => ({
          ...item,
          totalCost: item.price * duration,
          days: duration,
          fitsInBudget: (item.price * duration) <= budget
        }));

      setStays(matchedStays);
      setDining(matchedDining);
      setTransit(matchedTransit);

      // Select high-rating options matching preferences directly as pre-selections
      const primaryStay = matchedStays.find(s => s.tier === hotelTier) || matchedStays[0];
      const primaryDining = matchedDining.find(d => d.preference === foodPreference) || matchedDining[0];
      const primaryTransit = matchedTransit.find(t => t.type === transportType) || matchedTransit[0];

      setSelectedStay(primaryStay || null);
      setSelectedDining(primaryDining || null);
      setSelectedTransit(primaryTransit || null);
      setApiSuccess(false);
    } finally {
      setTimeout(() => {
        setIsGenerating(false);
        setCurrentPage(2);
      }, 600);
    }
  };

  // --- CALCULATE EXPENDITURES ---
  const currentTotalCost = 
    (selectedStay ? selectedStay.totalCost : 0) +
    (selectedDining ? selectedDining.totalCost : 0) +
    (selectedTransit ? selectedTransit.totalCost : 0);

  const remainingBalance = budget - currentTotalCost;
  const percentUsed = budget > 0 ? Math.min(100, Math.max(0, (currentTotalCost / budget) * 100)) : (currentTotalCost > 0 ? 100 : 0);

  const hasSelectedAny = !!(selectedStay || selectedDining || selectedTransit);

  // Recharts Donut data for budget share breakdown (constant structure for seamless animation transitions)
  const displayData = hasSelectedAny 
    ? [
        { name: 'Lodging', value: selectedStay ? selectedStay.totalCost : 0, color: '#0d9488' },
        { name: 'Dining', value: selectedDining ? selectedDining.totalCost : 0, color: '#f97316' },
        { name: 'Transit', value: selectedTransit ? selectedTransit.totalCost : 0, color: '#0284c7' },
        { name: 'Unselected', value: 0, color: '#cbd5e1' }
      ]
    : [
        { name: 'Lodging', value: 0, color: '#0d9488' },
        { name: 'Dining', value: 0, color: '#f97316' },
        { name: 'Transit', value: 0, color: '#0284c7' },
        { name: 'Unselected', value: 100, color: '#cbd5e1' }
      ];

  // --- COMPUTE ACTIVE FILTERS LISTINGS ---
  const filteredStays = stays.filter(item => {
    return (
      item.rating >= stayRatingFilter &&
      item.price <= stayMaxPriceFilter &&
      (stayTierFilter === 'All' || item.tier === stayTierFilter)
    );
  });

  const filteredDining = dining.filter(item => {
    return (
      item.rating >= diningRatingFilter &&
      item.price <= diningMaxPriceFilter &&
      (diningPreferenceFilter === 'All' || item.preference === diningPreferenceFilter)
    );
  });

  const filteredTransit = transit.filter(item => {
    return (
      item.rating >= transitRatingFilter &&
      item.price <= transitMaxPriceFilter &&
      (transitTypeFilter === 'All' || item.type === transitTypeFilter)
    );
  });

  // --- DYNAMIC SELECTION HELPERS ---
  const getCoordinatesForMap = () => {
    switch(hub) {
      case 'New Delhi Railway Station': return { label: 'NDLS Terminus Area', x: 50, y: 40 };
      case 'Mumbai Railway Station': return { label: 'CST Terminal Area', x: 35, y: 70 };
      case 'Kolkata Airport': return { label: 'Rajarhat Bypass Zone', x: 80, y: 55 };
      case 'Bangalore Airport': return { label: 'Devanahalli Airport Zone', x: 45, y: 80 };
      case 'IIT Patna': return { label: 'Bihta Campus Zone', x: 62, y: 50 };
      default: return { label: 'Hub Center', x: 50, y: 50 };
    }
  };

  const getNeighborhoodZones = () => {
    switch (hub) {
      case 'New Delhi Railway Station':
        return [
          { name: 'Connaught Place Zone', x: 25, y: 25, color: 'bg-emerald-500 shadow-emerald-500/50' },
          { name: 'Karol Bagh Market', x: 74, y: 72, color: 'bg-teal-500 shadow-teal-500/50' },
          { name: 'India Gate Enclave', x: 84, y: 22, color: 'bg-indigo-500 shadow-indigo-500/50' }
        ];
      case 'Mumbai Railway Station':
        return [
          { name: 'Marine Drive Marine Zone', x: 18, y: 28, color: 'bg-emerald-500 shadow-emerald-500/50' },
          { name: 'Colaba Causeway Bazaar', x: 72, y: 76, color: 'bg-teal-500 shadow-teal-500/50' },
          { name: 'Gateway Enclave Point', x: 88, y: 20, color: 'bg-indigo-500 shadow-indigo-500/50' }
        ];
      case 'Kolkata Airport':
        return [
          { name: 'Salt Lake Sector V Tech', x: 22, y: 32, color: 'bg-emerald-500 shadow-emerald-500/50' },
          { name: 'New Town Business Zone', x: 66, y: 78, color: 'bg-teal-500 shadow-teal-500/50' },
          { name: 'Dum Dum Enclave', x: 84, y: 18, color: 'bg-indigo-500 shadow-indigo-500/50' }
        ];
      case 'Bangalore Airport':
        return [
          { name: 'Hebbal Tech Hub', x: 20, y: 24, color: 'bg-emerald-500 shadow-emerald-500/50' },
          { name: 'Yelahanka Township Center', x: 70, y: 74, color: 'bg-teal-500 shadow-teal-500/50' },
          { name: 'Nandi Hills Base Zone', x: 86, y: 24, color: 'bg-indigo-500 shadow-indigo-500/50' }
        ];
      case 'IIT Patna':
        return [
          { name: 'Bihta Academic Blocks', x: 24, y: 30, color: 'bg-emerald-500 shadow-emerald-500/50' },
          { name: 'Amhara Gramin Station', x: 72, y: 72, color: 'bg-teal-500 shadow-teal-500/50' },
          { name: 'Danapur-Bihta Expressway', x: 85, y: 28, color: 'bg-indigo-500 shadow-indigo-500/50' }
        ];
      default:
        return [
          { name: 'Outer Ring Zone', x: 20, y: 30, color: 'bg-emerald-500 shadow-emerald-500/50' },
          { name: 'South Transit Point', x: 70, y: 75, color: 'bg-teal-500 shadow-teal-500/50' },
          { name: 'Downtown Enclave Circle', x: 85, y: 25, color: 'bg-indigo-500 shadow-indigo-500/50' }
        ];
    }
  };

  return (
    <div className={`min-h-screen ${currentPage === 2 ? 'lg:h-screen lg:overflow-hidden' : ''} bg-gradient-to-tr from-slate-50 via-sky-50/30 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex flex-col font-sans text-slate-800 dark:text-slate-100 antialiased selection:bg-teal-100 dark:selection:bg-teal-900 selection:text-teal-900 dark:selection:text-teal-100 animate-fade-in`}>
      
      {/* --- RECONSTRUCTED VIBRANT BRAND HEADER --- */}
      <header className="relative overflow-hidden bg-gradient-to-r from-sky-500 via-indigo-500 via-purple-600 to-teal-500 text-white h-16 flex items-center justify-between px-4 sm:px-6 shadow-lg z-40 shrink-0 border-b border-white/10 animate-gradient-x">
        
        {/* Active glowing visual bottom overlay */}
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-teal-300 via-white to-pink-300 opacity-40"></div>
        
        <div className="flex items-center gap-3 relative z-10">
          <div className="bg-white/15 hover:bg-white/25 p-2 text-white rounded-xl shadow-md transform hover:scale-110 hover:rotate-12 transition-all cursor-pointer border border-white/10" onClick={() => setCurrentPage(1)}>
            <Compass className="h-5 w-5 animate-spin-slow text-white" />
          </div>
          <div>
            <h1 className="text-sm sm:text-lg font-black tracking-tight flex items-center gap-1.5 leading-none bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-100 to-teal-100">
              GeoBuddy
            </h1>
            <p className="text-[8px] sm:text-[9px] text-teal-200 font-bold hidden sm:block tracking-wider">All-in-One Localized Itinerary Engine</p>
          </div>
        </div>

        {/* Current Info & State */}
        <div className="flex items-center gap-2 sm:gap-4 text-xs relative z-10">
          <div className="hidden lg:flex flex-col items-end">
            <span className="text-[9px] font-mono tracking-wider text-teal-300 flex items-center gap-1 bg-teal-950/45 px-2 py-0.5 rounded-md border border-teal-500/10">
              <ShieldCheck className="h-3 w-3 text-teal-400" />
              Secure Rates Verified
            </span>
          </div>

          <div className="h-8 w-px bg-white/10 hidden lg:block"></div>

          {/* Global Currency Conversion Toggle */}
          <div className="flex flex-col">
            <span className="text-[8px] uppercase font-black tracking-widest text-[#a5b4fc] text-center leading-none mb-0.5">Currency</span>
            <select 
              value={selectedCurrency}
              onChange={(e) => setSelectedCurrency(e.target.value)}
              className="bg-white/10 dark:bg-slate-900/60 border border-white/10 dark:border-slate-800 rounded-lg px-2 py-1 text-xs font-bold focus:ring-1 focus:ring-teal-400 outline-none transition-all cursor-pointer text-white"
            >
              <option value="INR" className="bg-slate-950 text-white font-sans">INR (₹)</option>
              <option value="USD" className="bg-slate-950 text-white font-sans">USD ($)</option>
              <option value="EUR" className="bg-slate-950 text-white font-sans">EUR (€)</option>
              <option value="GBP" className="bg-slate-950 text-white font-sans">GBP (£)</option>
              <option value="JPY" className="bg-slate-950 text-white font-sans">JPY (¥)</option>
            </select>
          </div>

          <div className="h-8 w-px bg-white/10"></div>

          {/* Location hub change quick switch (Page 2 / 3 helper) */}
          {currentPage > 1 && (
            <>
              <div className="flex flex-col">
                <span className="text-[8px] uppercase font-black tracking-widest text-[#2dd4bf] leading-none mb-0.5">Location</span>
                <select 
                  value={hub} 
                  onChange={(e) => {
                    setHub(e.target.value);
                    // Auto recalculate with fallback
                    setTimeout(() => generateCustomPlan(), 105);
                  }}
                  className="bg-white/10 dark:bg-slate-900/60 border border-white/10 dark:border-slate-800 rounded-lg px-2 py-1 text-xs font-bold text-teal-300 focus:ring-1 focus:ring-teal-400 outline-none transition-all cursor-pointer font-sans"
                >
                  <option value="IIT Patna" className="bg-slate-950 text-white font-sans animate-fade-in">IIT Patna</option>
                  <option value="Bangalore Airport" className="bg-slate-950 text-white font-sans animate-fade-in">Bangalore Airport</option>
                  <option value="Kolkata Airport" className="bg-slate-950 text-white font-sans animate-fade-in">Kolkata Airport</option>
                  <option value="Mumbai Railway Station" className="bg-slate-950 text-white font-sans animate-fade-in">Mumbai Railway Station</option>
                  <option value="New Delhi Railway Station" className="bg-slate-950 text-white font-sans">New Delhi Railway Station</option>
                  <option value="Your Current Location" className="bg-slate-950 text-white font-sans">Live Location</option>
                </select>
              </div>
              <div className="h-8 w-px bg-white/10"></div>
            </>
          )}

          {/* Theme Switcher Toggle */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="bg-white/10 dark:bg-slate-900/60 border border-white/10 dark:border-slate-800 p-1.5 sm:p-2 hover:bg-white/15 dark:hover:bg-slate-850 text-white rounded-lg transition-all shadow-md group outline-none select-none cursor-pointer"
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDarkMode ? (
              <Sun className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-300 transition-transform duration-300 group-hover:rotate-45" />
            ) : (
              <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-violet-300 transition-transform duration-300 group-hover:-rotate-12" />
            )}
          </button>

          <div className="h-8 w-px bg-white/10"></div>

          {/* Optional Gmail Integration Login Options */}
          {user ? (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="flex items-center gap-1 sm:gap-1.5 bg-emerald-500/15 border border-emerald-500/25 px-2 py-1 rounded-lg">
                <div id="user-avatar" className="h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-gradient-to-r from-emerald-400 to-indigo-500 flex items-center justify-center text-[8px] sm:text-[9px] font-black uppercase text-white shadow ring-1 ring-white/10">
                  {user.name.charAt(0)}
                </div>
                <span className="text-[10px] sm:text-xs font-bold text-emerald-300 max-w-[55px] sm:max-w-[75px] truncate hidden xs:inline">
                  {user.name.split(' ')[0]}
                </span>
              </div>
              <button
                id="sign-out-btn"
                onClick={() => {
                  setUser(null);
                  localStorage.removeItem('user');
                }}
                className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-300 p-1.5 sm:p-2 rounded-lg transition-colors cursor-pointer outline-none"
                title="Sign Out from Google"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              id="google-login-btn"
              onClick={() => {
                setLoginName('Aranya Raha');
                setLoginEmail('aranyaraha@gmail.com');
                setShowLoginModal(true);
              }}
              className="flex items-center gap-1.5 bg-gradient-to-r from-indigo-500 via-teal-500 to-emerald-500 hover:brightness-110 text-white font-extrabold rounded-lg px-2.5 sm:px-3 py-1.5 text-xs transition-all shadow-md cursor-pointer border border-white/5 relative group shrink-0"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span className="hidden xs:inline">Sign In</span>
            </button>
          )}

          <div className="h-8 w-px bg-white/10 hidden sm:block"></div>

          <button 
            onClick={() => {
              // Direct preset loader to show features
              setHub('Kolkata Airport');
              setBudget(15000);
              setDuration(3);
              setEndDate(getFutureDate(startDate, 3));
              setHotelTier('3-Star Hotel');
              setFoodPreference('Non-Veg');
              setTransportType('Hatchback');
              setCurrentPage(1);
            }}
            className="bg-white/10 hover:bg-white/20 text-white text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-1.5 rounded-lg border border-white/10 transition-colors hidden sm:block select-none cursor-pointer"
          >
            Plan Buddy
          </button>
        </div>
      </header>

      {/* --- CORE WRAPPER --- */}
      <div className="flex-1 flex flex-col min-h-0 relative">

        {/* ================= PAGE 1: LANDING & CONTROLS ================= */}
        {currentPage === 1 && (
          <div className="flex-1 overflow-y-auto px-4 py-8 md:py-12 bg-gradient-to-br from-rose-50/30 via-amber-50/30 via-emerald-50/20 via-sky-50/30 via-indigo-50/30 to-purple-50/25 relative animate-fade-in">
            
            {/* Ambient colorful light travel glows in background */}
            <div className="absolute top-10 left-10 w-72 h-72 bg-rose-200/20 rounded-full filter blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-200/25 rounded-full filter blur-3xl pointer-events-none"></div>
            <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-emerald-200/20 rounded-full filter blur-3xl pointer-events-none"></div>
            <div className="absolute top-20 right-1/4 w-80 h-80 bg-indigo-200/20 rounded-full filter blur-3xl pointer-events-none"></div>

            <div className="max-w-5xl mx-auto relative z-10 space-y-8">
              
              {/* BRAND LOGO INTRO: Centered, larger, colorful & stylish as per request */}
              <div className="text-center flex flex-col items-center justify-center space-y-3">
                <div className="bg-gradient-to-tr from-sky-500 via-orange-500 to-teal-500 p-3.5 rounded-3xl shadow-xl transform hover:rotate-12 transition-transform cursor-pointer">
                  <Compass className="h-10 w-10 text-white animate-spin-slow-once" />
                </div>
                <h1 id="main-brand-title" className="text-5xl md:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-sky-700 via-orange-600 to-teal-600 drop-shadow-sm select-none hover:scale-105 transition-transform duration-300 cursor-default">
                  GeoBuddy
                </h1>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-gradient-to-r from-sky-100 to-indigo-100 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-sky-800 shadow-sm border border-sky-200/50">
                  <Sparkles className="h-3 w-3 text-orange-500" />
                  Your Ultimate Personalized Escape Planner
                </div>
              </div>

              {/* TWO LINE DESCRIPTION */}
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-850 tracking-tight leading-tight">
                  Tailored Travel Budgets, Sorted In <span className="text-orange-500 relative inline-block">Seconds.<span className="absolute left-0 bottom-1 w-full h-1 bg-orange-300 rounded"></span></span>
                </h2>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed font-semibold">
                  GeoBuddy is an all-in-one travel companion that assists in transportation, food, and lodging.<br />
                  Set your parameters below to instantly generate a perfectly coordinated premium local itinerary.
                </p>
              </div>

              {/* BEAUTIFUL TRAVEL IMAGERY ROW (Mixture of good photos in a light theme) */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto py-2">
                <div className="relative group overflow-hidden rounded-2xl aspect-[4/3] bg-sky-200 border border-white shadow-md transition-all hover:scale-[1.02] hover:shadow-lg">
                  <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80" alt="Scenic Stay" referrerPolicy="no-referrer" className="w-full h-full object-cover brightness-[0.95]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-slate-900/10 to-transparent flex flex-col justify-end p-3">
                    <span className="text-[10px] uppercase font-black tracking-widest text-teal-300">Cozy Lodging</span>
                    <h4 className="text-xs font-bold text-white leading-none">Curated Stays</h4>
                  </div>
                </div>
                <div className="relative group overflow-hidden rounded-2xl aspect-[4/3] bg-sky-200 border border-white shadow-md transition-all hover:scale-[1.02] hover:shadow-lg">
                  <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80" alt="Local Dishes" referrerPolicy="no-referrer" className="w-full h-full object-cover brightness-[0.95]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-slate-900/10 to-transparent flex flex-col justify-end p-3">
                    <span className="text-[10px] uppercase font-black tracking-widest text-orange-300">Tasty Food</span>
                    <h4 className="text-xs font-bold text-white leading-none">Gourmet Dining</h4>
                  </div>
                </div>
                <div className="relative group overflow-hidden rounded-2xl aspect-[4/3] bg-sky-200 border border-white shadow-md transition-all hover:scale-[1.02] hover:shadow-lg">
                  <img src="https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=400&q=80" alt="Cruising Road" referrerPolicy="no-referrer" className="w-full h-full object-cover brightness-[0.95]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-slate-900/10 to-transparent flex flex-col justify-end p-3">
                    <span className="text-[10px] uppercase font-black tracking-widest text-sky-300">Agile Transit</span>
                    <h4 className="text-xs font-bold text-white leading-none">Seamless Travel</h4>
                  </div>
                </div>
                <div className="relative group overflow-hidden rounded-2xl aspect-[4/3] bg-sky-200 border border-white shadow-md transition-all hover:scale-[1.02] hover:shadow-lg">
                  <img src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=400&q=80" alt="Scenic Landmarks" referrerPolicy="no-referrer" className="w-full h-full object-cover brightness-[0.95]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-slate-900/10 to-transparent flex flex-col justify-end p-3">
                    <span className="text-[10px] uppercase font-black tracking-widest text-indigo-300">Popular Hubs</span>
                    <h4 className="text-xs font-bold text-white leading-none">Top Attractions</h4>
                  </div>
                </div>
              </div>

              {/* MAIN FORM PANEL */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 shadow-xl border border-sky-100/80 dark:border-slate-800/85 custom-shadow transition-all hover:shadow-2xl">
                
                {/* Title inside Panel */}
                <div className="flex items-center gap-3 pb-6 mb-6 border-b border-sky-100 dark:border-slate-800">
                  <div className="bg-sky-100 dark:bg-sky-950/40 p-2.5 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-sky-600 dark:text-sky-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-sky-950 dark:text-sky-200">Select Your Travel Preferences</h3>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500">Guaranteed real-time rate validation</p>
                  </div>
                </div>

                <div className="space-y-6">

                  {/* ROW 1: Hub & Budget */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Location Hub */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label id="destination-hub-label" className="block text-xs uppercase font-extrabold text-sky-800 tracking-wider">
                          📍 Destination Hub Center
                        </label>
                        <button
                          type="button"
                          onClick={fetchLiveLocation}
                          disabled={isLocating}
                          className="text-[11px] font-black tracking-wide text-sky-700 hover:text-sky-900 bg-sky-100 hover:bg-sky-200 px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 shadow-sm disabled:opacity-50"
                        >
                          <Navigation className={`h-3 w-3 text-orange-500 ${isLocating ? 'animate-bounce' : ''}`} />
                          {isLocating ? 'Locating...' : 'Use Live Location'}
                        </button>
                      </div>
                      
                      <div className="relative">
                        <select 
                          value={hub} 
                          onChange={(e) => {
                            setHub(e.target.value);
                            if (e.target.value !== "Your Current Location") {
                              setLocationCoords(null);
                            }
                          }}
                          className="w-full bg-slate-50 border border-sky-200/80 rounded-2xl px-4 py-3.5 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer appearance-none shadow-sm"
                        >
                          <option value="IIT Patna" className="text-slate-800 font-medium">IIT Patna</option>
                          <option value="Bangalore Airport" className="text-slate-800 font-medium">Bangalore Airport</option>
                          <option value="Kolkata Airport" className="text-slate-800 font-medium">Kolkata Airport</option>
                          <option value="Mumbai Railway Station" className="text-slate-800 font-medium">Mumbai Railway Station</option>
                          <option value="New Delhi Railway Station" className="text-slate-800 font-medium">New Delhi Railway Station</option>
                          <option value="Your Current Location" className="text-slate-800 font-medium">Live Location</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-sky-700">
                          ▼
                        </div>
                      </div>

                      {locationError && (
                        <p className="text-[10px] text-red-600 font-bold mt-1.5 flex items-center gap-1 animate-pulse">
                          <AlertTriangle className="h-3 w-3" /> Info: Using fallback simulation coords. Geolocation needs https:// on VM deployments.
                        </p>
                      )}

                      {locationCoords && hub === "Your Current Location" && (
                        <div className="text-[10px] text-teal-800 bg-teal-50 border border-teal-200/80 rounded-xl px-3 py-2 mt-2 flex items-center gap-1.5 font-semibold">
                          <Check className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                          <span>Detected GPS Coordinates: <b className="font-mono text-[11px] bg-white px-1 py-0.5 rounded border border-teal-100">{locationCoords.lat.toFixed(6)}, {locationCoords.lng.toFixed(6)}</b> (Using live proxy recommendations!)</span>
                        </div>
                      )}
                      
                      {!locationCoords && hub === "Your Current Location" && (
                        <div className="text-[10px] text-orange-950 bg-orange-50 border border-orange-200/50 rounded-xl px-3 py-2 mt-2 flex items-center gap-1.5 font-semibold">
                          <Info className="h-3.5 w-3.5 text-orange-500 shrink-0 animate-pulse" />
                          <span>Simulation active. Tap <b>"Use Live Location"</b> or enter budget to verify.</span>
                        </div>
                      )}
                      
                      {hub !== "Your Current Location" && (
                        <p className="text-[10px] text-slate-400 mt-1.5">Your trip coordinates will be mapped relative to this transportation terminal.</p>
                      )}
                    </div>

                    {/* Total Budget */}
                    <div>
                      <label id="total-budget-label" className="block text-xs uppercase font-extrabold text-sky-800 tracking-wider mb-2 flex justify-between items-center">
                        <span>💵 Total Travel Budget (INR)</span>
                        {selectedCurrency !== 'INR' && (
                          <span className="text-teal-600 font-extrabold font-mono text-[11px] bg-teal-50 border border-teal-200/50 rounded px-1.5 py-0.5">≈ {formatPrice(budget)}</span>
                        )}
                      </label>
                      <div className="flex items-center bg-slate-50 border border-sky-200/80 rounded-2xl px-4 py-3 shadow-sm focus-within:ring-2 focus-within:ring-teal-500">
                        <span className="text-lg font-bold text-sky-700 mr-2">₹</span>
                        <input 
                          type="number" 
                          min="0" 
                          max="100000" 
                          value={budget === 0 ? '' : budget} 
                          onChange={(e) => {
                            const val = e.target.value;
                            setBudget(val === '' ? 0 : Number(val));
                          }}
                          placeholder="0"
                          className="w-full bg-transparent border-none text-lg font-extrabold text-slate-800 focus:outline-none outline-none" 
                        />
                      </div>
                      {/* Budget Shortcut Preset Buttons */}
                      <div className="flex flex-wrap gap-2 mt-2">
                        {[5000, 10000, 15000, 25000].map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setBudget(preset)}
                            className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                              budget === preset 
                                ? 'bg-orange-500 text-white shadow-sm' 
                                : 'bg-orange-50 hover:bg-orange-100 text-orange-700'
                            }`}
                          >
                            {formatPrice(preset)}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* ROW 2: Duration, Transport, Food, Hotel */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-2">
                    
                    {/* Duration & Dates Selection */}
                    <div className="bg-slate-50/70 p-4 border border-slate-100 rounded-2xl sm:col-span-2 lg:col-span-2 flex flex-col justify-between">
                      <div>
                        <span className="block text-xs font-bold text-sky-900 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-sky-600" />
                          Travel Dates & Duration
                        </span>
                        
                        <div className="grid grid-cols-2 gap-3 mb-3">
                          {/* Start Date input */}
                          <div>
                            <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Start Date</label>
                            <input 
                              type="date"
                              min={todayStr}
                              value={startDate}
                              onChange={(e) => handleStartDateChange(e.target.value)}
                              className="w-full bg-white border border-slate-200 rounded-xl p-2 text-xs font-bold text-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-500 cursor-pointer shadow-sm"
                            />
                          </div>
                          {/* End Date input */}
                          <div>
                            <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">End Date</label>
                            <input 
                              type="date"
                              min={startDate}
                              value={endDate}
                              onChange={(e) => handleEndDateChange(e.target.value)}
                              className="w-full bg-white border border-slate-200 rounded-xl p-2 text-xs font-bold text-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-500 cursor-pointer shadow-sm"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 border-t border-slate-200/50 pt-2.5">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-[10px] text-slate-400 font-semibold">Or adjust Slider</span>
                          <span className="text-xs font-black text-sky-800 bg-sky-100/65 px-2.5 py-0.5 rounded-full">{duration} {duration === 1 ? 'Day' : 'Days'} Stay</span>
                        </div>
                        <input 
                          type="range"
                          min="1"
                          max="7"
                          value={duration}
                          onChange={(e) => handleDurationChange(Number(e.target.value))}
                          className="w-full accent-teal-600 cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Transport Type */}
                    <div className="bg-slate-50/70 p-4 border border-slate-100 rounded-2xl">
                      <span className="block text-xs font-bold text-sky-900 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                        <Car className="h-3.5 w-3.5 text-orange-500" />
                        Transit Class
                      </span>
                      <select
                        value={transportType}
                        onChange={(e) => setTransportType(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl p-2 text-xs font-bold text-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-500 cursor-pointer"
                      >
                        <option value="4-Seater Car">🚗 4-Seater Sedan</option>
                        <option value="Bike">🏍️ Sport / Cruising Bike</option>
                        <option value="Hatchback">🚕 Economy Hatchback</option>
                        <option value="SUV">🚙 Premium SUV</option>
                      </select>
                    </div>

                    {/* Food Preference */}
                    <div className="bg-slate-50/70 p-4 border border-slate-100 rounded-2xl">
                      <span className="block text-xs font-bold text-sky-900 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                        <Utensils className="h-3.5 w-3.5 text-teal-600" />
                        Food Habit
                      </span>
                      <select
                        value={foodPreference}
                        onChange={(e) => setFoodPreference(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl p-2 text-xs font-bold text-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-500 cursor-pointer"
                      >
                        <option value="Veg Indian">🥦 Pure Veg Indian</option>
                        <option value="Non-Veg">🍗 Classic Non-Veg</option>
                        <option value="Continental">🥐 Continental / Cafes</option>
                        <option value="Chinese">🍜 Stir-fried Chinese</option>
                      </select>
                    </div>

                    {/* Hotel Tier */}
                    <div className="bg-slate-50/70 p-4 border border-slate-100 rounded-2xl">
                      <span className="block text-xs font-bold text-sky-900 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                        <Hotel className="h-3.5 w-3.5 text-indigo-600" />
                        Stay Tier
                      </span>
                      <select
                        value={hotelTier}
                        onChange={(e) => setHotelTier(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl p-2 text-xs font-bold text-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-500 cursor-pointer"
                      >
                        <option value="Budget Hostel">🎒 Budget Backpacking</option>
                        <option value="3-Star Hotel">⭐️⭐️⭐️ Comfy Hotels</option>
                        <option value="5-Star Luxury">👑 Luxury 5-Star Suites</option>
                      </select>
                    </div>
                  </div>

                  {/* ACTION SUBMIT BUTTON */}
                  <div className="pt-4">
                    <button
                      type="button"
                      disabled={isGenerating}
                      onClick={generateCustomPlan}
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-base py-4 rounded-2xl shadow-lg hover:shadow-xl hover:shadow-orange-200 transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isGenerating ? (
                        <>
                          <span className="animate-spin text-xl inline-block mr-2">🔄</span> Filtering Optimal Local Choices...
                        </>
                      ) : (
                        <>
                          <span>GENERATE MY CUSTOM PLAN</span>
                          <ArrowRight className="h-5 w-5" />
                        </>
                      )}
                    </button>
                    <p className="text-center text-[10px] text-slate-400 mt-2.5">
                      Checks live data ranges corresponding to ratings, feedback and driver accessibility indexes.
                    </p>
                  </div>

                </div>
              </div>

            </div>
          </div>
        )}

        {/* ================= PAGE 2: DASHBOARD FILTER COLUMN LAYOUT ================= */}
        {currentPage === 2 && (
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden bg-gradient-to-br from-slate-100 via-sky-50/40 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 lg:h-[calc(100vh-4rem)] relative">
            
            {/* Soft decorative vibrant pastel background blooms in light theme */}
            <div className="absolute top-1/4 right-20 w-80 h-80 bg-rose-200/20 dark:bg-rose-950/5 rounded-full filter blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-yellow-200/20 dark:bg-indigo-950/5 rounded-full filter blur-3xl pointer-events-none"></div>
            <div className="absolute top-[10%] left-1/3 w-80 h-80 bg-teal-200/20 dark:bg-teal-950/5 rounded-full filter blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-purple-200/20 dark:bg-purple-950/5 rounded-full filter blur-3xl pointer-events-none"></div>
            
            {/* Upper Work Area: Sidebar and Scrollable Content Columns */}
            <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden relative z-10">
              
              {/* SIDE PANEL: Plan Parameters & Visual Simulated GPS Map */}
              <aside className="w-full lg:w-80 bg-white dark:bg-slate-900 border-b lg:border-b-0 lg:border-r border-sky-100/85 dark:border-slate-800/80 p-5 flex flex-col gap-4 shrink-0 overflow-y-auto">
              
              {/* Trip spec indicators */}
              <div className="space-y-3 shrink-0">
                <span className="text-[10px] font-extrabold text-sky-600 dark:text-sky-450 uppercase tracking-widest block font-sans">Active Itinerary Parameters</span>
                
                <div className="p-3 bg-sky-50/70 dark:bg-slate-950 rounded-xl border border-sky-100/60 dark:border-slate-800/80">
                  <span className="text-[9px] text-sky-800 dark:text-sky-400 block uppercase font-extrabold tracking-wider">Primary Location Hub</span>
                  <span className="text-xs font-black text-sky-950 dark:text-teal-355 flex items-center gap-1.5 mt-0.5">
                    <MapPin className="h-4 w-4 text-orange-500 shrink-0" />
                    {hub}
                  </span>
                </div>

                {/* Tags breakdown list */}
                <div className="flex flex-wrap gap-1.5 font-sans">
                  <span className="bg-teal-50 dark:bg-teal-950/35 text-teal-855 dark:text-teal-300 text-[10px] font-bold px-2.5 py-1 rounded-md border border-teal-100 dark:border-teal-900">
                    ⏱️ {duration} Days
                  </span>
                  <span className="bg-orange-50 dark:bg-orange-950/35 text-orange-855 dark:text-orange-300 text-[10px] font-bold px-2.5 py-1 rounded-md border border-orange-100 dark:border-orange-900">
                    🚗 {transportType}
                  </span>
                  <span className="bg-sky-50 dark:bg-sky-950/35 text-sky-855 dark:text-sky-305 text-[10px] font-bold px-2.5 py-1 rounded-md border border-sky-100 dark:border-sky-900">
                    🍛 {foodPreference}
                  </span>
                  <span className="bg-indigo-50 dark:bg-indigo-950/35 text-indigo-855 dark:text-indigo-305 text-[10px] font-bold px-2.5 py-1 rounded-md border border-indigo-100 dark:border-indigo-900">
                    🏨 {hotelTier}
                  </span>
                </div>
              </div>

              {/* SIMULATED MAP WIDGET FOR GREAT VISUAL APPEAL */}
              <div className="bg-slate-50 dark:bg-slate-950 rounded-2xl p-3.5 border border-sky-100/60 dark:border-slate-800/80">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <Navigation className="h-3 w-3 text-sky-500" />
                    Interactive Local Grid
                  </span>
                  <span className="text-[9px] bg-sky-200 dark:bg-sky-950/60 text-sky-905 dark:text-sky-300 font-extrabold px-1.5 py-0.5 rounded">GPS Active</span>
                </div>

                {/* Vector Map Canvas */}
                <div className="bg-sky-100/60 h-28 rounded-xl relative overflow-hidden border border-sky-200/40 shadow-inner flex items-center justify-center">
                  
                  {/* Map Grid Gridlines */}
                  <div className="absolute inset-0 grid grid-cols-6 grid-rows-3 opacity-20">
                    {Array.from({ length: 18 }).map((_, i) => (
                      <div key={i} className="border-r border-b border-sky-900"></div>
                    ))}
                  </div>

                  {/* Simulated Roads/Water paths */}
                  <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
                    <path d="M 0,50 Q 80,20 150,70 T 300,30" fill="none" stroke="#0284c7" strokeWidth="4" />
                    <path d="M 60,0 L 220,150" fill="none" stroke="#0d9488" strokeWidth="2" />
                    <circle cx="150" cy="60" r="40" fill="#bae6fd" opacity="0.4" />
                  </svg>

                  {/* Chosen location marker anchor node */}
                  <div className="absolute flex flex-col items-center z-10 animate-float cursor-pointer group" style={{ left: `${getCoordinatesForMap().x}%`, top: `${getCoordinatesForMap().y}%` }}>
                    <div className="relative">
                      <div className="absolute -inset-1 rounded-full bg-orange-500 animate-ping opacity-60"></div>
                      <MapPin className="h-5 w-5 text-orange-600 drop-shadow filter animate-pulse" />
                    </div>
                    <span className="bg-slate-900/90 text-[8px] font-bold text-white px-1.5 py-0.5 rounded shadow mt-1 whitespace-nowrap">
                      {getCoordinatesForMap().label}
                    </span>

                    {/* Primary destination Node Tooltip */}
                    <div className="absolute bottom-full mb-2 hidden group-hover:flex flex-col items-center z-50 pointer-events-none">
                      <div className="bg-orange-600 text-[10px] font-black text-white px-2.5 py-1 rounded-md shadow-lg whitespace-nowrap border border-white/15 flex items-center gap-1.5 animate-fade-in shadow-orange-500/10">
                        <MapPin className="h-3 w-3 text-white fill-white/20" />
                        <span>Hub: {hub}</span>
                      </div>
                      <div className="w-1.5 h-1.5 bg-orange-600 rotate-45 transform -mt-0.5"></div>
                    </div>
                  </div>

                  {/* Minor surrounding points with dynamic context and tooltip hovers */}
                  {getNeighborhoodZones().map((zone, idx) => (
                    <div 
                      key={idx} 
                      className="absolute group cursor-pointer z-10" 
                      style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                    >
                      {/* Interactive ring pulsing on hover */}
                      <div className="relative">
                        <div className={`h-2.5 w-2.5 rounded-full ${zone.color} border border-white dark:border-slate-900 group-hover:scale-130 transition-all duration-300 shadow-md`}></div>
                        <div className="absolute -inset-1 rounded-full bg-teal-400/20 group-hover:animate-ping opacity-0 group-hover:opacity-100 duration-300"></div>
                      </div>
                      
                      {/* Rich Hover Tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:flex flex-col items-center z-50 pointer-events-none">
                        <div className="bg-slate-900/95 dark:bg-slate-800 text-[9px] font-extrabold text-white dark:text-slate-100 px-2.5 py-1 rounded-md shadow-xl whitespace-nowrap border border-white/10 dark:border-slate-700/80 flex items-center gap-1.5 animate-fade-in shadow-slate-950/25">
                          <Compass className="h-3 w-3 text-teal-400 animate-spin-slow" />
                          <span>{zone.name}</span>
                        </div>
                        <div className="w-1.5 h-1.5 bg-slate-900/95 dark:bg-slate-800 rotate-45 transform -mt-0.5"></div>
                      </div>
                    </div>
                  ))}
                  
                  <span className="absolute bottom-1 right-2 text-[8px] font-mono text-slate-400">Scale 1:500m</span>
                </div>
              </div>

              {/* SMART BUDGET TRACKER & EXHAUSTION MARGIN */}
              <div className="mt-auto">
                <div className="bg-gradient-to-br from-slate-50 to-orange-50/20 dark:from-slate-900 dark:to-orange-950/5 p-4 rounded-2xl border border-sky-100/55 dark:border-slate-800/80 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-extrabold text-slate-500 dark:text-slate-450 uppercase tracking-wider">Dynamic Balance Matrix</span>
                    <span className="text-[10px] font-extrabold text-orange-600 bg-orange-100/60 dark:bg-orange-950/60 px-2 py-0.5 rounded">
                      {percentUsed.toFixed(0)}% Utilized
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Selected Stays & Costs:</span>
                      <span className="text-sm font-extrabold text-slate-900 dark:text-white">{formatPrice(currentTotalCost)}</span>
                    </div>

                    <div className="flex justify-between items-baseline">
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Remaining Limits:</span>
                      <span className={`text-sm font-black ${remainingBalance >= 0 ? 'text-teal-600 dark:text-teal-400' : 'text-red-500'}`}>
                        {remainingBalance >= 0 ? formatPrice(remainingBalance) : "Overspent!"}
                      </span>
                    </div>

                    {/* Dynamic Bar */}
                    <div className="w-full bg-slate-200 dark:bg-slate-850 h-2.5 rounded-full overflow-hidden mt-2 relative">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${
                          percentUsed > 100 
                            ? 'bg-red-500' 
                            : percentUsed > 85 
                              ? 'bg-orange-500' 
                              : 'bg-teal-500'
                        }`}
                        style={{ width: `${percentUsed}%` }}
                      ></div>
                    </div>

                    {remainingBalance < 0 ? (
                      <div className="bg-red-50 dark:bg-red-950/30 p-2.5 rounded-xl border border-red-100 dark:border-red-900 text-[9px] text-red-700 dark:text-red-300 font-bold leading-normal flex gap-1.5 mt-1.5">
                        <AlertTriangle className="h-3.5 w-3.5 text-red-500 shrink-0" />
                        <span>Warning: Your current selections exceed the input allocation size. Try selecting budget options.</span>
                      </div>
                    ) : (
                      <p className="text-[10px] text-teal-700 dark:text-teal-400 font-medium italic mt-1 text-center">
                        ✓ Choices perfectly tailored within set limits
                      </p>
                    )}
                  </div>
                </div>

                <button 
                  onClick={() => setCurrentPage(1)} 
                  className="w-full mt-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-705 dark:text-slate-300 font-bold text-xs py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer animate-fade-in"
                >
                  <RotateCcw className="h-3 w-3" />
                  Modify Travel Specs
                </button>

                <button 
                  onClick={() => setShowShareModal(true)} 
                  className="w-full mt-2 bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white font-black text-xs py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-teal-100/55"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  Share This Itinerary
                </button>
              </div>
            </aside>

            {/* THREE INTERACTIVE DATA LISTING COLUMNS (Ensuring infinite vertical visibility + Zero card-squashing bugs) */}
            <main className="flex-1 p-4 md:p-6 grid grid-cols-1 md:grid-cols-3 gap-6 overflow-y-auto lg:overflow-hidden min-h-0">
              
              {/* STAYS COLUMN */}
              <div className="flex flex-col gap-3 h-full max-h-[80vh] lg:max-h-none overflow-hidden pb-4 bg-teal-500/5 dark:bg-teal-950/10 hover:bg-teal-500/10 dark:hover:bg-teal-950/20 border border-teal-500/10 dark:border-teal-900/40 p-3 rounded-2xl transition-all">
                <div className="flex justify-between items-center px-1 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />
                    <h2 className="font-extrabold text-sky-950 dark:text-sky-100 text-xs uppercase tracking-wider">Available Stays</h2>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button 
                      onClick={() => setShowStayFilters(!showStayFilters)}
                      className={`text-[9px] font-bold px-2 py-1 rounded transition-all flex items-center gap-1 shadow-sm border ${
                        showStayFilters || stayRatingFilter > 0 || stayMaxPriceFilter < 15000 || stayTierFilter !== 'All'
                          ? 'bg-teal-500 border-teal-600 text-white' 
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      Filter { (stayRatingFilter > 0 || stayMaxPriceFilter < 15000 || stayTierFilter !== 'All') ? '•' : '' }
                    </button>
                    <span className="text-[9px] font-bold text-slate-400 bg-white px-2 py-0.5 rounded shadow-sm border border-slate-100">
                      {filteredStays.length} active
                    </span>
                  </div>
                </div>

                {/* Stays Filters Tray */}
                {showStayFilters && (
                  <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl space-y-2.5 text-xs shrink-0 animate-fade-in mx-1">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="font-semibold text-slate-500 text-[10px] uppercase tracking-wider">Max Price per Day</span>
                        <span className="font-bold text-teal-800 text-[11px] font-mono">{formatPrice(stayMaxPriceFilter)}</span>
                      </div>
                      <input 
                        type="range" 
                        min="500" 
                        max="15000" 
                        step="500"
                        value={stayMaxPriceFilter}
                        onChange={(e) => setStayMaxPriceFilter(Number(e.target.value))}
                        className="w-full accent-teal-600 cursor-pointer"
                      />
                    </div>
                    
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <span className="block font-semibold text-slate-500 text-[10px] mb-1">Min Rating</span>
                        <select 
                          value={stayRatingFilter} 
                          onChange={(e) => setStayRatingFilter(Number(e.target.value))}
                          className="w-full bg-white border border-slate-200 rounded px-1.5 py-1 text-[11px] font-semibold text-slate-700 outline-none"
                        >
                          <option value="0">All Ratings</option>
                          <option value="4">★ 4.0+</option>
                          <option value="4.3">★ 4.3+</option>
                          <option value="4.5">★ 4.5+</option>
                          <option value="4.8">★ 4.8+</option>
                        </select>
                      </div>

                      <div className="flex-1">
                        <span className="block font-semibold text-slate-500 text-[10px] mb-1">Tier</span>
                        <select 
                          value={stayTierFilter} 
                          onChange={(e) => setStayTierFilter(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded px-1.5 py-1 text-[11px] font-semibold text-slate-700 outline-none"
                        >
                          <option value="All">All Tiers</option>
                          <option value="5-Star Luxury">5-Star Luxury</option>
                          <option value="3-Star Hotel">3-Star Hotel</option>
                          <option value="Budget Hostel">Budget Hostel</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Stays List view (Fixed height squishing bug with proper overflow scrollbars & shrink-0 list items) */}
                <div className="flex-1 overflow-y-auto space-y-4 pr-1 pb-4 scrollbar-hide">
                  {filteredStays.length === 0 ? (
                    <div className="p-6 bg-slate-50 border border-dashed border-slate-200 rounded-2xl text-center space-y-2 mt-4 mx-1">
                      <p className="text-xs text-slate-500 font-semibold">No stays match your filters.</p>
                      <button 
                        onClick={() => {
                          setStayRatingFilter(0);
                          setStayMaxPriceFilter(15000);
                          setStayTierFilter('All');
                        }}
                        className="bg-teal-50 hover:bg-teal-100 text-teal-850 text-[10px] font-black px-3 py-1.5 rounded-lg border border-teal-200 transition-colors"
                      >
                        Reset Filters
                      </button>
                    </div>
                  ) : (
                    filteredStays.map((item, idx) => {
                    const isSelected = selectedStay?.name === item.name;
                    return (
                      <div 
                        key={idx}
                        onClick={() => setSelectedStay(item)}
                        className={`p-4 rounded-2xl bg-white dark:bg-slate-900 border cursor-pointer transition-all duration-300 shrink-0 min-h-[170px] flex flex-col justify-between hover:scale-[1.03] hover:shadow-[0_12px_24px_-10px_rgba(20,110,120,0.18)] dark:hover:shadow-[0_12px_24px_-10px_rgba(20,110,120,0.35)] active:scale-[0.98] ${
                          isSelected 
                            ? 'border-teal-500 dark:border-teal-400 ring-4 ring-teal-500/10 dark:ring-teal-400/15 bg-teal-50/15 dark:bg-teal-950/15 shadow-md shadow-teal-500/5' 
                            : 'border-slate-100 dark:border-slate-800/85 hover:border-teal-450 dark:hover:border-teal-500/55'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex justify-between items-start gap-1 pb-1">
                            <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-xs leading-snug">{item.name}</h3>
                            {isSelected ? (
                              <span className="text-[8px] font-black text-teal-700 dark:text-teal-200 bg-teal-100 dark:bg-teal-900/60 px-1.5 py-0.5 rounded shrink-0">SELECTED</span>
                            ) : (
                              <span className="text-[8px] font-bold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-950 px-1.5 py-0.5 rounded shrink-0">{item.tier}</span>
                            )}
                          </div>

                          {/* Stay Metadata */}
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-slate-400 dark:text-slate-500 shrink-0" />
                            <span className="truncate">{item.address}</span>
                          </p>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                            <Phone className="h-3 w-3 text-slate-400 dark:text-slate-500 shrink-0" />
                            <span>{item.contact}</span>
                          </p>
                        </div>

                        {/* Ratings & Price Tag */}
                        <div className="pt-2.5 border-t border-slate-50 dark:border-slate-800/60 flex justify-between items-center text-xs mt-3">
                          <div className="flex items-center gap-1 bg-sky-50 dark:bg-slate-800 px-1.5 py-0.5 rounded text-[10px] font-extrabold text-sky-800 dark:text-sky-300">
                            <Star className="h-3 w-3 text-orange-500 fill-orange-500 shrink-0" />
                            <span>{item.rating}</span>
                            <span className="text-slate-450 dark:text-slate-550 font-normal">({item.reviews})</span>
                          </div>
                          
                          <div className="text-right">
                            <span className="text-xs font-black text-teal-600 dark:text-teal-400 block pb-0.5">
                              {formatPrice(item.price)} <span className="text-[10px] text-slate-400 dark:text-slate-500 font-normal">/day</span>
                            </span>
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-bold">Total: {formatPrice(item.totalCost)}</span>
                          </div>
                        </div>
                      </div>
                    );
                  }))}
                </div>
              </div>


              {/* DINING COLUMN */}
              <div className="flex flex-col gap-3 h-full max-h-[80vh] lg:max-h-none overflow-hidden pb-4 bg-rose-500/5 dark:bg-rose-950/10 hover:bg-rose-500/10 dark:hover:bg-rose-950/20 border border-rose-500/10 dark:border-rose-900/40 p-3 rounded-2xl transition-all">
                <div className="flex justify-between items-center px-1 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
                    <h2 className="font-extrabold text-sky-950 dark:text-sky-100 text-xs uppercase tracking-wider font-bold">Dining Spots Nearby</h2>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button 
                      onClick={() => setShowDiningFilters(!showDiningFilters)}
                      className={`text-[9px] font-bold px-2 py-1 rounded transition-all flex items-center gap-1 shadow-sm border ${
                        showDiningFilters || diningRatingFilter > 0 || diningMaxPriceFilter < 2000 || diningPreferenceFilter !== 'All'
                          ? 'bg-orange-500 border-orange-600 text-white' 
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      Filter { (diningRatingFilter > 0 || diningMaxPriceFilter < 2000 || diningPreferenceFilter !== 'All') ? '•' : '' }
                    </button>
                    <span className="text-[9px] font-bold text-slate-400 bg-white px-2 py-0.5 rounded shadow-sm border border-slate-100">
                      {filteredDining.length} active
                    </span>
                  </div>
                </div>

                {/* Dining Filters Tray */}
                {showDiningFilters && (
                  <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl space-y-2.5 text-xs shrink-0 animate-fade-in mx-1">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="font-semibold text-slate-500 text-[10px] uppercase tracking-wider">Max Price per Day</span>
                        <span className="font-bold text-orange-850 text-[11px] font-mono">{formatPrice(diningMaxPriceFilter)}</span>
                      </div>
                      <input 
                        type="range" 
                        min="100" 
                        max="2000" 
                        step="100"
                        value={diningMaxPriceFilter}
                        onChange={(e) => setDiningMaxPriceFilter(Number(e.target.value))}
                        className="w-full accent-orange-500 cursor-pointer"
                      />
                    </div>
                    
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <span className="block font-semibold text-slate-500 text-[10px] mb-1">Min Rating</span>
                        <select 
                          value={diningRatingFilter} 
                          onChange={(e) => setDiningRatingFilter(Number(e.target.value))}
                          className="w-full bg-white border border-slate-200 rounded px-1.5 py-1 text-[11px] font-semibold text-slate-700 outline-none"
                        >
                          <option value="0">All Ratings</option>
                          <option value="4">★ 4.0+</option>
                          <option value="4.3">★ 4.3+</option>
                          <option value="4.5">★ 4.5+</option>
                          <option value="4.7">★ 4.7+</option>
                        </select>
                      </div>

                      <div className="flex-1">
                        <span className="block font-semibold text-slate-500 text-[10px] mb-1">Type</span>
                        <select 
                          value={diningPreferenceFilter} 
                          onChange={(e) => setDiningPreferenceFilter(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded px-1.5 py-1 text-[11px] font-semibold text-slate-700 outline-none"
                        >
                          <option value="All">All Cuisine</option>
                          <option value="Veg Indian">Veg Indian</option>
                          <option value="Non-Veg">Non-Veg</option>
                          <option value="Continental">Continental</option>
                          <option value="Chinese">Chinese</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Dining List View (Fixed height squishing bug with proper overflow scrollbars & shrink-0 list items) */}
                <div className="flex-1 overflow-y-auto space-y-4 pr-1 pb-4 scrollbar-hide">
                  {filteredDining.length === 0 ? (
                    <div className="p-6 bg-slate-50 border border-dashed border-slate-200 rounded-2xl text-center space-y-2 mt-4 mx-1">
                      <p className="text-xs text-slate-500 font-semibold">No dining spots match your filters.</p>
                      <button 
                        onClick={() => {
                          setDiningRatingFilter(0);
                          setDiningMaxPriceFilter(2000);
                          setDiningPreferenceFilter('All');
                        }}
                        className="bg-orange-50 hover:bg-orange-100 text-orange-850 text-[10px] font-black px-3 py-1.5 rounded-lg border border-orange-200 transition-colors"
                      >
                        Reset Filters
                      </button>
                    </div>
                  ) : (
                    filteredDining.map((item, idx) => {
                    const isSelected = selectedDining?.name === item.name;
                    return (
                      <div 
                        key={idx}
                        onClick={() => setSelectedDining(item)}
                        className={`p-4 rounded-2xl bg-white dark:bg-slate-900 border cursor-pointer transition-all duration-300 shrink-0 min-h-[170px] flex flex-col justify-between hover:scale-[1.03] hover:shadow-[0_12px_24px_-10px_rgba(249,115,22,0.18)] dark:hover:shadow-[0_12px_24px_-10px_rgba(249,115,22,0.35)] active:scale-[0.98] ${
                          isSelected 
                            ? 'border-orange-500 dark:border-orange-455 ring-4 ring-orange-500/10 dark:ring-orange-455/15 bg-orange-50/15 dark:bg-orange-950/15 shadow-md shadow-orange-500/5' 
                            : 'border-slate-100 dark:border-slate-800/85 hover:border-orange-455 dark:hover:border-orange-500/55'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex justify-between items-start gap-1 pb-1">
                            <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-xs leading-snug">{item.name}</h3>
                            {isSelected ? (
                              <span className="text-[8px] font-black text-orange-700 dark:text-orange-200 bg-orange-100 dark:bg-orange-900/60 px-1.5 py-0.5 rounded shrink-0">SELECTED</span>
                            ) : (
                              <span className="text-[8px] font-bold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/40 px-1.5 py-0.5 rounded shrink-0 uppercase tracking-wide">{item.preference}</span>
                            )}
                          </div>

                          {/* Dining Metadata */}
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-slate-400 dark:text-slate-500 shrink-0" />
                            <span className="truncate">{item.address}</span>
                          </p>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                            <Phone className="h-3 w-3 text-slate-400 dark:text-slate-500 shrink-0" />
                            <span>{item.contact}</span>
                          </p>
                        </div>

                        {/* Ratings & Price */}
                        <div className="pt-2.5 border-t border-slate-50 dark:border-slate-800/60 flex justify-between items-center text-xs mt-3">
                          <div className="flex items-center gap-1 bg-sky-50 dark:bg-slate-800 px-1.5 py-0.5 rounded text-[10px] font-extrabold text-sky-800 dark:text-sky-300">
                            <Star className="h-3 w-3 text-orange-500 fill-orange-500 shrink-0" />
                            <span>{item.rating}</span>
                            <span className="text-slate-450 dark:text-slate-550 font-normal">({item.reviews})</span>
                          </div>

                          <div className="text-right">
                            <span className="text-xs font-black text-orange-500 dark:text-orange-400 block pb-0.5">
                              {formatPrice(item.price)} <span className="text-[9px] text-slate-400 dark:text-slate-500 font-normal">est/day</span>
                            </span>
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-bold">Total: {formatPrice(item.totalCost)}</span>
                          </div>
                        </div>
                      </div>
                    );
                  }))}
                </div>
              </div>


              {/* TRANSIT COLUMN */}
              <div className="flex flex-col gap-3 h-full max-h-[80vh] lg:max-h-none overflow-hidden pb-4 bg-sky-500/5 dark:bg-sky-950/10 hover:bg-sky-500/10 dark:hover:bg-sky-950/20 border border-sky-500/10 dark:border-sky-900/40 p-3 rounded-2xl transition-all">
                <div className="flex justify-between items-center px-1 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-sky-500 animate-pulse" />
                    <h2 className="font-extrabold text-sky-950 dark:text-sky-100 text-xs uppercase tracking-wider font-bold">Local Transit Options</h2>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button 
                      onClick={() => setShowTransitFilters(!showTransitFilters)}
                      className={`text-[9px] font-bold px-2 py-1 rounded transition-all flex items-center gap-1 shadow-sm border ${
                        showTransitFilters || transitRatingFilter > 0 || transitMaxPriceFilter < 3000 || transitTypeFilter !== 'All'
                          ? 'bg-sky-500 border-sky-600 text-white' 
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      Filter { (transitRatingFilter > 0 || transitMaxPriceFilter < 3000 || transitTypeFilter !== 'All') ? '•' : '' }
                    </button>
                    <span className="text-[9px] font-bold text-slate-400 bg-white px-2 py-0.5 rounded shadow-sm border border-slate-100">
                      {filteredTransit.length} active
                    </span>
                  </div>
                </div>

                {/* Transit Filters Tray */}
                {showTransitFilters && (
                  <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl space-y-2.5 text-xs shrink-0 animate-fade-in mx-1">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="font-semibold text-slate-500 text-[10px] uppercase tracking-wider">Max Price per Day</span>
                        <span className="font-bold text-sky-800 text-[11px] font-mono">{formatPrice(transitMaxPriceFilter)}</span>
                      </div>
                      <input 
                        type="range" 
                        min="200" 
                        max="3000" 
                        step="100"
                        value={transitMaxPriceFilter}
                        onChange={(e) => setTransitMaxPriceFilter(Number(e.target.value))}
                        className="w-full accent-sky-600 cursor-pointer"
                      />
                    </div>
                    
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <span className="block font-semibold text-slate-500 text-[10px] mb-1">Min Rating</span>
                        <select 
                          value={transitRatingFilter} 
                          onChange={(e) => setTransitRatingFilter(Number(e.target.value))}
                          className="w-full bg-white border border-slate-200 rounded px-1.5 py-1 text-[11px] font-semibold text-slate-700 outline-none"
                        >
                          <option value="0">All Ratings</option>
                          <option value="4">★ 4.0+</option>
                          <option value="4.3">★ 4.3+</option>
                          <option value="4.5">★ 4.5+</option>
                        </select>
                      </div>

                      <div className="flex-1">
                        <span className="block font-semibold text-slate-500 text-[10px] mb-1">Vehicle</span>
                        <select 
                          value={transitTypeFilter} 
                          onChange={(e) => setTransitTypeFilter(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded px-1.5 py-1 text-[11px] font-semibold text-slate-700 outline-none"
                        >
                          <option value="All">All Vehicles</option>
                          <option value="4-Seater Car">4-Seater Car</option>
                          <option value="Bike">Bike</option>
                          <option value="Hatchback">Hatchback</option>
                          <option value="SUV">SUV</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Transit List View (Fixed height squishing bug with proper overflow scrollbars & shrink-0 list items) */}
                <div className="flex-1 overflow-y-auto space-y-4 pr-1 pb-4 scrollbar-hide">
                  {filteredTransit.length === 0 ? (
                    <div className="p-6 bg-slate-50 border border-dashed border-slate-200 rounded-2xl text-center space-y-2 mt-4 mx-1">
                      <p className="text-xs text-slate-500 font-semibold">No transit options match your filters.</p>
                      <button 
                        onClick={() => {
                          setTransitRatingFilter(0);
                          setTransitMaxPriceFilter(3000);
                          setTransitTypeFilter('All');
                        }}
                        className="bg-sky-50 hover:bg-sky-100 text-sky-850 text-[10px] font-black px-3 py-1.5 rounded-lg border border-sky-200 transition-colors"
                      >
                        Reset Filters
                      </button>
                    </div>
                  ) : (
                    filteredTransit.map((item, idx) => {
                    const isSelected = selectedTransit?.name === item.name;
                    return (
                      <div 
                        key={idx}
                        onClick={() => setSelectedTransit(item)}
                        className={`p-4 rounded-2xl bg-white dark:bg-slate-900 border cursor-pointer transition-all duration-300 shrink-0 min-h-[170px] flex flex-col justify-between hover:scale-[1.03] hover:shadow-[0_12px_24px_-10px_rgba(14,165,233,0.18)] dark:hover:shadow-[0_12px_24px_-10px_rgba(14,165,233,0.35)] active:scale-[0.98] ${
                          isSelected 
                            ? 'border-sky-500 dark:border-sky-450 ring-4 ring-sky-500/10 dark:ring-sky-450/15 bg-sky-50/15 dark:bg-sky-950/15 shadow-md shadow-sky-500/5' 
                            : 'border-slate-100 dark:border-slate-800/85 hover:border-sky-450 dark:hover:border-sky-500/55'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex justify-between items-start gap-1 pb-1">
                            <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-xs leading-snug">{item.name}</h3>
                            {isSelected ? (
                              <span className="text-[8px] font-black text-sky-700 dark:text-sky-200 bg-sky-100 dark:bg-sky-900/60 px-1.5 py-0.5 rounded shrink-0">SELECTED</span>
                            ) : (
                              <span className="text-[8px] font-bold text-slate-550 dark:text-slate-400 bg-slate-100 dark:bg-slate-950 px-1.5 py-0.5 rounded shrink-0">{item.type}</span>
                            )}
                          </div>

                          {/* Transit Metadata (Driver) */}
                          <p className="text-[10px] text-slate-600 dark:text-slate-400 flex items-center gap-1">
                            <Users className="h-3 w-3 text-sky-650 dark:text-sky-400 shrink-0" />
                            <span>Driver: {item.driver}</span>
                          </p>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                            <Phone className="h-3 w-3 text-slate-400 dark:text-slate-500 shrink-0" />
                            <span>{item.contact}</span>
                          </p>
                        </div>

                        {/* Ratings & Cost */}
                        <div className="pt-2.5 border-t border-slate-50 dark:border-slate-800/60 flex justify-between items-center text-xs mt-3">
                          <div className="flex items-center gap-1 bg-sky-50 dark:bg-slate-800 px-1.5 py-0.5 rounded text-[10px] font-extrabold text-sky-800 dark:text-sky-300">
                            <Star className="h-3 w-3 text-orange-500 fill-orange-500 shrink-0" />
                            <span>{item.rating}</span>
                            <span className="text-slate-450 dark:text-slate-550 font-normal">({item.reviews})</span>
                          </div>

                          <div className="text-right">
                            <span className="text-xs font-black text-sky-600 dark:text-sky-400 block pb-0.5">
                              {formatPrice(item.price)} <span className="text-[9px] text-slate-400 dark:text-slate-500 font-normal">/day</span>
                            </span>
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-bold">Total: {formatPrice(item.totalCost)}</span>
                          </div>
                        </div>
                      </div>
                    );
                  }))}
                </div>
              </div>

            </main>
          </div>

          {/* --- STICKY SELECTION FOOTER TRACKER --- */}
            <footer className="bg-white border-t border-sky-100 px-6 py-3 flex flex-col md:flex-row items-center justify-between shadow-2xl shrink-0 z-30 gap-4 min-h-[5.5rem] md:h-24">
              <div className="flex flex-wrap items-center gap-4 md:gap-8 overflow-hidden justify-center md:justify-start w-full md:w-auto">
                <div className="hidden sm:flex flex-col">
                  <span className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Selection Summary</span>
                  <div className="flex gap-3 text-xs mt-0.5 font-bold text-sky-950">
                    <span className={selectedStay ? 'text-teal-600' : 'text-slate-400'}>Stays: {selectedStay ? '✓' : '✗'}</span>
                    <span className="text-slate-300">|</span>
                    <span className={selectedDining ? 'text-orange-600' : 'text-slate-400'}>Dining: {selectedDining ? '✓' : '✗'}</span>
                    <span className="text-slate-300">|</span>
                    <span className={selectedTransit ? 'text-sky-600' : 'text-slate-400'}>Transit: {selectedTransit ? '✓' : '✗'}</span>
                  </div>
                </div>

                <div className="h-10 w-px bg-slate-200 hidden sm:block"></div>

                {/* Donut Chart Component */}
                <div className="flex items-center gap-3">
                  <PieChart width={52} height={52}>
                    <Pie
                      data={displayData}
                      cx={26}
                      cy={26}
                      innerRadius={14}
                      outerRadius={21}
                      paddingAngle={2}
                      dataKey="value"
                      isAnimationActive={true}
                      animationDuration={500}
                      animationEasing="ease-out"
                    >
                      {displayData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip 
                      formatter={(value, name) => [formatPrice(hasSelectedAny ? value : 0), name]}
                      contentStyle={{ fontSize: '9px', padding: '3px 6px', borderRadius: '6px' }}
                    />
                  </PieChart>
                  
                  <div className="flex flex-col text-[10px] space-y-0.5 font-bold">
                    <span className="text-[8px] text-slate-400 uppercase tracking-widest leading-none">Budget Share</span>
                    <div className="flex items-center gap-1.5 leading-none">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0d9488] inline-block"></span>
                      <span className="text-slate-500">Lodging</span>
                    </div>
                    <div className="flex items-center gap-1.5 leading-none">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#f97316] inline-block"></span>
                      <span className="text-slate-500">Dining</span>
                    </div>
                    <div className="flex items-center gap-1.5 leading-none">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0284c7] inline-block"></span>
                      <span className="text-slate-500">Transit</span>
                    </div>
                  </div>
                </div>

                <div className="h-10 w-px bg-slate-200 hidden md:block"></div>

                <div className="flex flex-col">
                  <span className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Calculated Cost</span>
                  <div className="text-xl md:text-2xl font-black text-sky-950 flex items-baseline gap-1.5 leading-none mt-0.5 font-mono">
                    {formatPrice(currentTotalCost)}
                    {remainingBalance >= 0 ? (
                      <span className="text-xs text-teal-600 font-sans font-bold">(-{formatPrice(remainingBalance)} left)</span>
                    ) : (
                      <span className="text-xs text-red-500 font-sans font-bold">({formatPrice(Math.abs(remainingBalance))} over!)</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentPage(1)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center cursor-pointer"
                >
                  Back
                </button>
                
                <button
                  type="button"
                  disabled={!selectedStay || !selectedDining || !selectedTransit || remainingBalance < 0}
                  onClick={() => setCurrentPage(3)}
                  className="bg-orange-500 hover:bg-orange-600 disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none text-white font-black py-3 px-6 md:px-10 rounded-xl shadow-lg shadow-orange-200 transition-all active:scale-95 flex items-center gap-2 cursor-pointer text-xs md:text-sm"
                >
                  <span>PROCEED TO FINAL BOOKING</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </footer>

          </div>
        )}

        {/* ================= PAGE 3: ORDER CHECKOUT & CONCLUDING ALERT ================= */}
        {currentPage === 3 && (
          <div className="flex-1 overflow-y-auto px-4 py-8 bg-sky-50/30 dark:bg-indigo-950/15 text-slate-800 dark:text-slate-100">
            <div className="max-w-2xl mx-auto space-y-6">
              
              {/* --- VIBRANT GREEN SUCCESS BANNER --- */}
              <div className="bg-emerald-50 dark:bg-emerald-950/20 border-2 border-emerald-500 dark:border-emerald-650 rounded-3xl p-5 md:p-6 shadow-md flex items-start gap-4 animate-fade-in">
                <div className="bg-emerald-500 p-2.5 rounded-2xl text-white shadow-sm shrink-0">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-black text-emerald-950 dark:text-emerald-100">Success: Allocation Reservation Realized!</h3>
                  <p className="text-sm text-emerald-800 dark:text-emerald-300 font-semibold mt-1">
                    All Travel Itinerary Items Successfully Booked near {hub}!
                  </p>
                  <p className="text-xs text-emerald-600 dark:text-emerald-405 mt-2">
                    Verified ticketing transactions completed. Total PNR allocation records have been synchronized successfully.
                  </p>
                  
                  {/* Specific Gmail notice constraint requested by the user */}
                  <div className="mt-4 p-3.5 bg-white/70 dark:bg-emerald-950/40 rounded-xl border border-emerald-500/15 flex items-start gap-2.5 shadow-sm">
                    <span className="text-base">📧</span>
                    <p className="text-xs text-emerald-950 dark:text-emerald-200 font-bold leading-relaxed">
                      Your travel confirmation has been successfully logged! A dynamic digital ticket and interactive boarding pass have been dispatched to your verified Google mail address at <span className="underline decoration-teal-500 font-extrabold text-indigo-600 dark:text-teal-400">{user ? user.email : "aranyaraha@gmail.com"}</span>.
                    </p>
                  </div>
                </div>
              </div>

              {/* --- TICKET COMPONENT (STYLIZED PRINTABLE VIRTUAL BOARDING PASS) --- */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl overflow-hidden border border-slate-100 dark:border-slate-800 custom-shadow printing-shadow">
                
                {/* Boarding Pass Header */}
                <div className="bg-sky-700 dark:bg-slate-950 text-white p-6 relative">
                  
                  {/* Outer punch hole circle look decoration */}
                  <div className="absolute -left-3 bottom-0 translate-y-1/2 w-6 h-6 bg-sky-50 dark:bg-slate-950 rounded-full z-10"></div>
                  <div className="absolute -right-3 bottom-0 translate-y-1/2 w-6 h-6 bg-sky-50 dark:bg-slate-950 rounded-full z-10"></div>
 
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-sky-200 dark:text-teal-300 uppercase bg-sky-800 dark:bg-slate-900 px-2 py-0.5 rounded">
                        OFFICIAL TRAVEL TICKET
                      </span>
                      <h4 className="text-2xl font-black tracking-tight mt-1.5 font-bold">GeoBuddy Boarding Pass</h4>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-sky-200 dark:text-indigo-300 block font-mono">PNR ENVELOPE</span>
                      <span className="text-sm font-extrabold tracking-widest text-teal-300 dark:text-indigo-400 font-mono">G-BUDDY-{hub.split(' ')[0].toUpperCase()}-2026</span>
                    </div>
                  </div>
 
                  <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-sky-600/50 dark:border-slate-800 text-xs">
                    <div>
                      <span className="text-sky-300 dark:text-slate-400 block uppercase text-[9px] font-bold tracking-wider">Presenting Candidate</span>
                      <span id="boarding-pass-candidate" className="font-extrabold text-sm text-white">{user ? user.name : "Guest Traveller"}</span>
                    </div>
                    <div>
                      <span className="text-sky-300 dark:text-slate-400 block uppercase text-[9px] font-bold tracking-wider">Terminal Anchor Hub</span>
                      <span className="font-extrabold text-sm text-white">{hub}</span>
                    </div>
                  </div>
                </div>

                {/* Ticket Body details */}
                <div className="p-6 space-y-6 relative bg-gradient-to-b from-white to-sky-50/10">

                  {/* Accommodation Details */}
                  <div className="space-y-4">
                    <h5 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
                      <Hotel className="h-3.5 w-3.5 text-sky-600" />
                      Accommodation Details
                    </h5>
                    
                    {/* Stay slip */}
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] font-extrabold text-teal-700 bg-teal-50 px-2 py-0.5 rounded block w-fit mb-1.5">{selectedStay?.tier}</span>
                          <span className="font-bold text-slate-800 text-sm block">{selectedStay?.name}</span>
                          <p className="text-[10px] text-slate-500 mt-1 flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-slate-400 shrink-0" />
                            <span>{selectedStay?.address}</span>
                          </p>
                          <p className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-1">
                            <Phone className="h-3 w-3 text-slate-400 shrink-0" />
                            <span>{selectedStay?.contact}</span>
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs font-black text-slate-800 block">{formatPrice(selectedStay?.price)} /day</span>
                          <span className="text-[10px] text-slate-400 font-bold block">For {duration} Days</span>
                          <span className="text-xs font-bold text-teal-600 block mt-1">{formatPrice(selectedStay?.totalCost)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Dining Spot */}
                    <h5 className="text-xs font-black text-slate-400 uppercase tracking-widest pt-2 flex items-center gap-1">
                      <Utensils className="h-3.5 w-3.5 text-orange-500" />
                      Local Dining Choice
                    </h5>
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] font-semibold text-orange-700 bg-orange-55 px-2 py-0.5 rounded block w-fit mb-1.5 uppercase">{selectedDining?.preference}</span>
                          <span className="font-bold text-slate-800 text-sm block">{selectedDining?.name}</span>
                          <p className="text-[10px] text-slate-500 mt-1 flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-slate-400 shrink-0" />
                            <span>{selectedDining?.address}</span>
                          </p>
                          <p className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-1">
                            <Phone className="h-3 w-3 text-slate-400 shrink-0" />
                            <span>{selectedDining?.contact}</span>
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs font-black text-slate-800 block">{formatPrice(selectedDining?.price)} /day</span>
                          <span className="text-[10px] text-slate-400 font-bold block">For {duration} Days</span>
                          <span className="text-xs font-bold text-orange-600 block mt-1">{formatPrice(selectedDining?.totalCost)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Transit Slip */}
                    <h5 className="text-xs font-black text-slate-400 uppercase tracking-widest pt-2 flex items-center gap-1">
                      <Car className="h-3.5 w-3.5 text-sky-500" />
                      Transport Carrier Vehicle
                    </h5>
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded block w-fit mb-1.5 uppercase">{selectedTransit?.type}</span>
                          <span className="font-bold text-slate-800 text-sm block">{selectedTransit?.name}</span>
                          <p className="text-[10px] text-slate-600 mt-1 flex items-center gap-1">
                            <Users className="h-3 w-3 text-sky-600 shrink-0" />
                            <span>Driver Assignee: {selectedTransit?.driver}</span>
                          </p>
                          <p className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-1">
                            <Phone className="h-3 w-3 text-slate-400 shrink-0" />
                            <span>{selectedTransit?.contact}</span>
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs font-black text-slate-800 block">{formatPrice(selectedTransit?.price)} /day</span>
                          <span className="text-[10px] text-slate-400 font-bold block">For {duration} Days</span>
                          <span className="text-xs font-bold text-sky-600 block mt-1">{formatPrice(selectedTransit?.totalCost)}</span>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Summary Total Ledger */}
                  <div className="pt-6 border-t border-dashed border-slate-200">
                    <div className="flex justify-between items-center bg-sky-50/50 p-4 rounded-2xl border border-sky-100 text-slate-800">
                      <div>
                        <span className="text-xs text-slate-500 block">Cumulative Package Price (incl. GST)</span>
                        <span className="text-xl font-black text-sky-950 font-sans mt-0.5">{formatPrice(currentTotalCost)}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-slate-500 block">Transaction Statement</span>
                        <span className="text-xs bg-emerald-100 text-emerald-800 font-extrabold px-3 py-1 rounded-full inline-block mt-1">Paid In Full</span>
                      </div>
                    </div>
                  </div>

                  {/* Security watermark footer inside ticket */}
                  <div className="text-center pt-2">
                    <p className="text-[8px] text-slate-400 font-mono uppercase tracking-widest">
                      SYSTEM SECURED BY SSL &mdash; GENERATED AT {currentTime} UTC
                    </p>
                  </div>

                </div>
              </div>

              {/* ACTION BUTTON TO CREATE A NEW SEARCH */}
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-2 select-none">
                <button
                  onClick={() => {
                    setSelectedStay(null);
                    setSelectedDining(null);
                    setSelectedTransit(null);
                    setCurrentPage(1);
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 bg-sky-700 hover:bg-sky-800 text-white font-extrabold rounded-2xl text-xs transition-all flex items-center justify-center gap-1.5 shadow cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  Plan Another Journey
                </button>
                <button
                  onClick={() => {
                    window.print();
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 bg-slate-800 hover:bg-slate-900 text-white font-extrabold rounded-2xl text-xs transition-all flex items-center justify-center gap-1.5 shadow cursor-pointer"
                >
                  <Printer className="h-4 w-4" />
                  Print Travel Summary
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowShareModal(true);
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white font-extrabold rounded-2xl text-xs transition-all flex items-center justify-center gap-1.5 shadow cursor-pointer shadow-indigo-100"
                >
                  <Share2 className="h-4 w-4" />
                  Share This Ticket
                </button>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* ================= SHARE ITINERARY MODAL ================= */}
      {showShareModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-[100] animate-fade-in select-none">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-100 overflow-hidden transform scale-100 transition-all">
            {/* Header */}
            <div className="bg-sky-700 text-white p-5 flex justify-between items-center text-xs md:text-sm">
              <div className="flex items-center gap-2">
                <Compass className="h-5 w-5 text-white" />
                <h3 className="font-extrabold text-sm uppercase tracking-wide">Share Coordinated Itinerary</h3>
              </div>
              <button 
                onClick={() => setShowShareModal(false)}
                className="text-white/70 hover:text-white bg-white/10 hover:bg-white/20 h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold font-mono transition-all cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-5 text-xs text-slate-850">
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                Copy this unique URL to save or share your customized GeoBuddy itinerary! Anyone with this link can view your exact choices instantly with correct local coordinates, prices, and hotel ratings.
              </p>

              {/* Copy URL Input Group */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-extrabold uppercase text-sky-850 block">Unique Itinerary Link</span>
                <div className="flex bg-slate-50 border border-slate-200 rounded-xl overflow-hidden shadow-inner focus-within:ring-2 focus-within:ring-teal-500">
                  <input 
                    type="text" 
                    readOnly 
                    value={getShareUrl()} 
                    className="w-full bg-transparent px-3 text-xs font-mono text-slate-700 select-all focus:outline-none"
                    onClick={(e) => e.target.select()}
                  />
                  <button 
                    onClick={handleCopyLink}
                    className="bg-indigo-600 hover:bg-slate-900 text-white text-xs font-black px-4 py-3 shrink-0 flex items-center gap-1 transition-all cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-green-300 animate-bounce" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-white" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Social Sharing Nodes */}
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <span className="text-[10px] font-extrabold uppercase text-slate-400 block tracking-wider">Spread the Joy on Social Channels</span>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  
                  {/* WhatsApp */}
                  <a 
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent("Check out my custom travel itinerary generated by GeoBuddy! " + getShareUrl())}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-1 p-2.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 text-emerald-800 rounded-xl transition-colors font-bold text-center"
                  >
                    <span className="text-lg">🟢</span>
                    <span className="text-[10px]">WhatsApp</span>
                  </a>

                  {/* Twitter / X */}
                  <a 
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(getShareUrl())}&text=${encodeURIComponent("Check out my custom travel plan on GeoBuddy!")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-1 p-2.5 bg-sky-50 hover:bg-sky-100 border border-sky-100 text-sky-850 rounded-xl transition-colors font-bold text-center"
                  >
                    <span className="text-lg">🐦</span>
                    <span className="text-[10px]">Twitter / X</span>
                  </a>

                  {/* Email */}
                  <a 
                    href={`mailto:?subject=${encodeURIComponent("My Custom Coordinated Holiday Itinerary - GeoBuddy")}&body=${encodeURIComponent("Hi! Check out my custom holiday itinerary below:\n\n" + getShareUrl())}`}
                    className="flex flex-col items-center gap-1 p-2.5 bg-rose-50 hover:bg-rose-100 border border-rose-100 text-rose-800 rounded-xl transition-colors font-bold text-center"
                  >
                    <span className="text-lg">✉️</span>
                    <span className="text-[10px]">Send Email</span>
                  </a>

                </div>
              </div>

            </div>

            {/* Footer */}
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex justify-end">
              <button 
                onClick={() => setShowShareModal(false)}
                className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold px-4 py-2 rounded-xl text-xs transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {/* ================= MODERN GOOGLE SIGN-IN MODAL ================= */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 z-[101] animate-fade-in select-none">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-sm w-full shadow-2xl border border-slate-150 dark:border-slate-800 overflow-hidden transform scale-100 transition-all p-6 relative">
            
            {/* Corner Close */}
            <button 
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold transition-all cursor-pointer"
            >
              ✕
            </button>

            {/* Google Identity Brand G symbol mock */}
            <div className="flex flex-col items-center text-center space-y-4 pt-2">
              <div className="w-12 h-12 rounded-full border border-slate-100 dark:border-slate-800 shadow-md flex items-center justify-center bg-white dark:bg-slate-950 p-2 text-2xl font-black">
                <span className="bg-gradient-to-r from-blue-500 via-red-500 via-yellow-500 to-green-500 bg-clip-text text-transparent">G</span>
              </div>
              
              <div>
                <h3 className="text-md font-black text-slate-900 dark:text-white">Sign in with Google</h3>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 tracking-wide uppercase font-bold mt-1">Authorized SSO Token Validation</p>
              </div>
            </div>

            {/* Login fields or Quick Selection */}
            <div className="mt-6 space-y-4">
              <div className="space-y-1">
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">Your Display Name</label>
                <input 
                  type="text"
                  placeholder="e.g. Aranya Raha"
                  value={loginName}
                  onChange={(e) => setLoginName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">Gmail Account Address</label>
                <input 
                  type="email"
                  placeholder="address@gmail.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              {/* Secure statement */}
              <p className="text-[9px] text-slate-400 dark:text-slate-500 leading-normal font-medium text-center bg-slate-50 dark:bg-slate-950/40 p-2.5 rounded-xl border border-dashed border-slate-200 dark:border-slate-800/80">
                🔒 GeoBuddy leverages secure simulated local state tokens and never transmits browser logins to any external tracking elements.
              </p>

              {/* Login Button with loading state */}
              <button
                type="button"
                disabled={isLoggingIn}
                onClick={() => {
                  setIsLoggingIn(true);
                  // Simulate OAuth handshake
                  setTimeout(() => {
                    setUser({
                      name: loginName || 'Guest Traveller',
                      email: loginEmail || 'aranyaraha@gmail.com'
                    });
                    setIsLoggingIn(false);
                    setShowLoginModal(false);
                  }, 950);
                }}
                className="w-full py-3 px-4 bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-900 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer relative overflow-hidden min-h-[40px]"
              >
                {isLoggingIn ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-300 border-t-transparent rounded-full animate-spin"></div>
                    <span className="font-mono text-[10px] tracking-wide">Validating Token Handshake...</span>
                  </>
                ) : (
                  <>
                    <span className="bg-gradient-to-r from-blue-400 to-emerald-500 text-transparent bg-clip-text">★</span>
                    <span>Complete One-Click Authentication</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
