import React, { useState, useRef, useEffect } from 'react';
import {
  Calendar,
  UserSquare2,
  Contact2,
  Building2,
  Briefcase,
  Wallet,
  ChevronDown,
  Check,
  Download,
  ArrowUpRight,
  Search,
  X,
} from 'lucide-react';
import Image from 'next/image';

// ============================================================================
// TypeScript Interfaces & Types
// ============================================================================

type DateRangeOption = 'Last 7 Days' | 'Last 30 Days' | 'Last 90 Days' | 'Year to Date';

type TransactionStatus = 'Success' | 'Pending' | 'Failed';

interface MetricCardData {
  id: string;
  label: string;
  value: string;
  trend: string;
  trendType: 'positive' | 'neutral' | 'negative';
  icon: React.ReactNode;
}

interface TransactionItem {
  id: string;
  email: string;
  company: string;
  avatarUrl: string;
  initials: string;
  planType: string;
  transactionId: string;
  amount: string;
  date: string;
  status: TransactionStatus;
}

// ============================================================================
// Mock Dataset per Time Range (Defaults strictly to uploaded screenshot values)
// ============================================================================

const METRICS_BY_RANGE: Record<DateRangeOption, Omit<MetricCardData, 'icon'>[]> = {
  'Last 30 Days': [
    { id: 'users', label: 'Total Users', value: '124,892', trend: '↑12%', trendType: 'positive' },
    { id: 'recruiters', label: 'Total Recruiters', value: '12,405', trend: '↑8%', trendType: 'positive' },
    { id: 'companies', label: 'Total Companies', value: '4,281', trend: '~0%', trendType: 'neutral' },
    { id: 'jobs', label: 'Jobs Posted', value: '8,920', trend: '↑24%', trendType: 'positive' },
    { id: 'revenue', label: 'Platform Revenue', value: '$245,800', trend: '↑18.5%', trendType: 'positive' },
  ],
  'Last 7 Days': [
    { id: 'users', label: 'Total Users', value: '31,420', trend: '↑4.2%', trendType: 'positive' },
    { id: 'recruiters', label: 'Total Recruiters', value: '3,110', trend: '↑3.1%', trendType: 'positive' },
    { id: 'companies', label: 'Total Companies', value: '1,095', trend: '↑1.5%', trendType: 'positive' },
    { id: 'jobs', label: 'Jobs Posted', value: '2,340', trend: '↑9.4%', trendType: 'positive' },
    { id: 'revenue', label: 'Platform Revenue', value: '$64,250', trend: '↑6.8%', trendType: 'positive' },
  ],
  'Last 90 Days': [
    { id: 'users', label: 'Total Users', value: '368,510', trend: '↑28%', trendType: 'positive' },
    { id: 'recruiters', label: 'Total Recruiters', value: '35,980', trend: '↑19%', trendType: 'positive' },
    { id: 'companies', label: 'Total Companies', value: '12,640', trend: '↑5%', trendType: 'positive' },
    { id: 'jobs', label: 'Jobs Posted', value: '27,415', trend: '↑34%', trendType: 'positive' },
    { id: 'revenue', label: 'Platform Revenue', value: '$742,900', trend: '↑29.2%', trendType: 'positive' },
  ],
  'Year to Date': [
    { id: 'users', label: 'Total Users', value: '1,482,910', trend: '↑64%', trendType: 'positive' },
    { id: 'recruiters', label: 'Total Recruiters', value: '142,890', trend: '↑48%', trendType: 'positive' },
    { id: 'companies', label: 'Total Companies', value: '48,920', trend: '↑21%', trendType: 'positive' },
    { id: 'jobs', label: 'Jobs Posted', value: '112,400', trend: '↑72%', trendType: 'positive' },
    { id: 'revenue', label: 'Platform Revenue', value: '$2,914,500', trend: '↑54.7%', trendType: 'positive' },
  ],
};

const INITIAL_TRANSACTIONS: TransactionItem[] = [
  {
    id: '1',
    email: 'marcus.k@techcorp.io',
    company: 'TechCorp Inc.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    initials: 'MK',
    planType: 'Enterprise Monthly',
    transactionId: '#TXN-982341',
    amount: '$1,299.00',
    date: 'Oct 24, 2023, 14:20',
    status: 'Success',
  },
  {
    id: '2',
    email: 'sarah.l@creativestudio.com',
    company: 'Creative Studio',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
    initials: 'SL',
    planType: 'Professional Annual',
    transactionId: '#TXN-882193',
    amount: '$499.00',
    date: 'Oct 24, 2023, 11:05',
    status: 'Success',
  },
  {
    id: '3',
    email: 'j.doe@freelance.org',
    company: 'Independent',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80',
    initials: 'JD',
    planType: 'Starter Monthly',
    transactionId: '#TXN-774129',
    amount: '$49.00',
    date: 'Oct 23, 2023, 16:45',
    status: 'Pending',
  },
  {
    id: '4',
    email: 'admin@retailglobal.net',
    company: 'Retail Global',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    initials: 'RG',
    planType: 'Enterprise Monthly',
    transactionId: '#TXN-552914',
    amount: '$1,299.00',
    date: 'Oct 23, 2023, 09:12',
    status: 'Failed',
  },
];

const EXTRA_ACTIVITY_TRANSACTIONS: TransactionItem[] = [
  ...INITIAL_TRANSACTIONS,
  {
    id: '5',
    email: 'elena.rostova@finscale.ai',
    company: 'FinScale AI',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80',
    initials: 'ER',
    planType: 'Enterprise Annual',
    transactionId: '#TXN-449812',
    amount: '$12,990.00',
    date: 'Oct 22, 2023, 18:30',
    status: 'Success',
  },
  {
    id: '6',
    email: 'david.chen@nexustech.dev',
    company: 'Nexus Technologies',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&q=80',
    initials: 'DC',
    planType: 'Professional Monthly',
    transactionId: '#TXN-391045',
    amount: '$149.00',
    date: 'Oct 22, 2023, 13:15',
    status: 'Pending',
  },
];

// ============================================================================
// Helper Subcomponents
// ============================================================================

/**
 * Renders user avatar with automatic fallback to crisp initials if image fails to load
 */
const UserAvatar: React.FC<{ src: string; alt: string; initials: string }> = ({
  src,
  alt,
  initials,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#2E2E32] bg-[#242429]">
      {!imgError ? (
        <Image
          src={src}
          alt={alt}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-xs font-semibold text-zinc-300">
          {initials}
        </div>
      )}
    </div>
  );
};

/**
 * Status Indicator Badge with colored dot and matching text
 */
const StatusIndicator: React.FC<{ status: TransactionStatus }> = ({ status }) => {
  const config: Record<
    TransactionStatus,
    { dotClass: string; textClass: string }
  > = {
    Success: {
      dotClass: 'bg-[#22C55E]',
      textClass: 'text-[#22C55E]',
    },
    Pending: {
      dotClass: 'bg-[#F59E0B]',
      textClass: 'text-[#F59E0B]',
    },
    Failed: {
      dotClass: 'bg-[#EF4444]',
      textClass: 'text-[#EF4444]',
    },
  };

  const { dotClass, textClass } = config[status];

  return (
    <div className="inline-flex items-center gap-2">
      <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
      <span className={`text-xs font-medium ${textClass}`}>{status}</span>
    </div>
  );
};

// ============================================================================
// Main Dashboard Component
// ============================================================================

export default function App() {
  const [selectedRange, setSelectedRange] = useState<DateRangeOption>('Last 30 Days');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showAllActivity, setShowAllActivity] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'All' | TransactionStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close date dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Trigger brief toast notification
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  // Export CSV simulation
  const handleExportReport = () => {
    const currentMetrics = METRICS_BY_RANGE[selectedRange];
    const csvRows = [
      ['Metric', 'Value', 'Trend', 'Period'],
      ...currentMetrics.map((m) => [m.label, `"${m.value}"`, m.trend, selectedRange]),
      [],
      ['User/Recruiter', 'Company', 'Plan Type', 'Transaction ID', 'Amount', 'Date', 'Status'],
      ...INITIAL_TRANSACTIONS.map((t) => [
        t.email,
        `"${t.company}"`,
        `"${t.planType}"`,
        t.transactionId,
        `"${t.amount}"`,
        `"${t.date}"`,
        t.status,
      ]),
    ];

    try {
      const csvString = csvRows.map((e) => e.join(',')).join('\n');
      const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute(
        'download',
        `dashboard-report-${selectedRange.toLowerCase().replace(/\s+/g, '-')}.csv`
      );
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch {
      // Fallback silent catch if environment restricts file download
    }

    triggerToast(`Exported "${selectedRange}" performance report (CSV)`);
  };
 
  // Map icons to KPI metrics
  const iconMap: Record<string, React.ReactNode> = {
    users: <UserSquare2 className="h-[18px] w-[18px] text-zinc-300" strokeWidth={1.75} />,
    recruiters: <Contact2 className="h-[18px] w-[18px] text-zinc-300" strokeWidth={1.75} />,
    companies: <Building2 className="h-[18px] w-[18px] text-zinc-300" strokeWidth={1.75} />,
    jobs: <Briefcase className="h-[18px] w-[18px] text-zinc-300" strokeWidth={1.75} />,
    revenue: <Wallet className="h-[18px] w-[18px] text-zinc-300" strokeWidth={1.75} />,
  };

  const activeMetrics: MetricCardData[] = METRICS_BY_RANGE[selectedRange].map((item) => ({
    ...item,
    icon: iconMap[item.id],
  }));

  // Determine transactions shown based on expanded "View All Activity" toggle & filters
  const baseTransactions = showAllActivity ? EXTRA_ACTIVITY_TRANSACTIONS : INITIAL_TRANSACTIONS;
  const filteredTransactions = baseTransactions.filter((item) => {
    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
    const matchesSearch =
      !searchQuery.trim() ||
      item.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.transactionId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.planType.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const dateRanges: DateRangeOption[] = [
    'Last 7 Days',
    'Last 30 Days',
    'Last 90 Days',
    'Year to Date',
  ];

  return (
    <div className="min-h-screen w-full bg-[#121214] text-white antialiased selection:bg-white/15 selection:text-white">
      {/* Main Container */}
      <div className="mx-auto max-w-[1380px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
        {/* ================================================================
            1. Header Section
           ================================================================ */}
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-[22px] font-bold tracking-tight text-white sm:text-2xl">
              Dashboard Overview
            </h1>
            <p className="mt-1 text-[13px] text-[#8E8E93] sm:text-sm">
              Real-time platform performance and growth metrics.
            </p>
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Date Range Dropdown Button */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                aria-haspopup="listbox"
                className="inline-flex h-10 items-center gap-2.5 rounded-lg border border-[#2E2E32] bg-[#1E1E22] px-3.5 text-[13px] font-medium text-zinc-200 transition-colors hover:border-[#3E3E44] hover:bg-[#25252A] focus:outline-none focus:ring-2 focus:ring-zinc-600"
              >
                <Calendar className="h-4 w-4 text-zinc-300" strokeWidth={1.8} />
                <span>{selectedRange}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <div
                  role="listbox"
                  className="absolute left-0 z-30 mt-2 w-44 origin-top-left rounded-xl border border-[#2E2E32] bg-[#1A1A1E] p-1.5 shadow-2xl shadow-black/70 sm:left-auto sm:right-0 sm:origin-top-right"
                >
                  {dateRanges.map((range) => {
                    const isSelected = range === selectedRange;
                    return (
                      <button
                        key={range}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          setSelectedRange(range);
                          setDropdownOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                          isSelected
                            ? 'bg-[#27272D] text-white'
                            : 'text-zinc-400 hover:bg-[#222227] hover:text-zinc-200'
                        }`}
                      >
                        <span>{range}</span>
                        {isSelected && <Check className="h-3.5 w-3.5 text-[#22C55E]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Export Report Primary Button */}
            <button
              type="button"
              onClick={handleExportReport}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-white px-4 text-[13px] font-semibold text-[#121214] shadow-sm transition-all hover:bg-zinc-200 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-white/40"
            >
              <span>Export Report</span>
            </button>
          </div>
        </header>

        {/* ================================================================
            2. Top KPI Metrics Grid (5 cards in a row on xl desktop)
           ================================================================ */}
        <section
          aria-label="Key Performance Metrics"
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
          {activeMetrics.map((metric) => (
            <div
              key={metric.id}
              className="group flex flex-col justify-between rounded-xl border border-[#27272A] bg-[#18181B] p-5 transition-all duration-200 hover:border-[#36363B] hover:bg-[#1B1B1F]"
            >
              {/* Top Row: Icon Container + Trend Percentage */}
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#2E2E32] bg-[#222226] transition-colors group-hover:border-[#3A3A40]">
                  {metric.icon}
                </div>

                <span
                  className={`text-xs font-medium tracking-tight ${
                    metric.trendType === 'positive'
                      ? 'text-[#22C55E]'
                      : metric.trendType === 'negative'
                      ? 'text-[#EF4444]'
                      : 'text-[#8E8E93]'
                  }`}
                >
                  {metric.trend}
                </span>
              </div>

              {/* Bottom Section: Label + Large Bold Value */}
              <div className="mt-5">
                <p className="text-[13px] font-normal text-[#A1A1AA]">{metric.label}</p>
                <p className="mt-1.5 text-[26px] font-bold leading-none tracking-tight text-white sm:text-[28px]">
                  {metric.value}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* ================================================================
            3. Recent Subscription Transactions Table Section
           ================================================================ */}
        <section
          aria-label="Recent Subscription Transactions"
          className="mt-6 overflow-hidden rounded-xl border border-[#27272A] bg-[#18181B]"
        >
          {/* Card Header */}
          <div className="flex flex-col justify-between gap-3 px-6 py-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <h2 className="text-[17px] font-semibold tracking-tight text-white sm:text-lg">
                Recent Subscription Transactions
              </h2>
              {showAllActivity && (
                <span className="rounded-full border border-[#2E2E32] bg-[#222226] px-2.5 py-0.5 text-[11px] font-medium text-zinc-400">
                  {filteredTransactions.length} records
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowAllActivity((prev) => !prev);
                  if (showAllActivity) {
                    setStatusFilter('All');
                    setSearchQuery('');
                  }
                }}
                className="inline-flex items-center gap-1 text-[13px] font-medium text-[#A1A1AA] transition-colors hover:text-white"
              >
                <span>{showAllActivity ? 'Show Compact View' : 'View All Activity'}</span>
                {showAllActivity && <ArrowUpRight className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>

          {/* Expandable Filter Toolbar when "View All Activity" is toggled */}
          {showAllActivity && (
            <div className="flex flex-col justify-between gap-3 border-t border-[#242428] bg-[#151518] px-6 py-3.5 sm:flex-row sm:items-center">
              {/* Search Input */}
              <div className="relative w-full sm:max-w-xs">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search user, company, or TXN ID..."
                  className="h-8 w-full rounded-lg border border-[#2A2A2E] bg-[#1C1C20] pl-8 pr-7 text-xs text-white placeholder-zinc-500 focus:border-zinc-500 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Status Pills Filter */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(['All', 'Success', 'Pending', 'Failed'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                      statusFilter === status
                        ? 'bg-white text-[#121214]'
                        : 'border border-[#2A2A2E] bg-[#1E1E22] text-zinc-400 hover:text-white'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Desktop & Tablet Responsive Table View */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[820px] border-collapse text-left">
              <thead>
                <tr className="border-y border-[#26262A] bg-[#161619]">
                  <th className="py-3.5 pl-6 pr-4 text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                    USER/RECRUITER
                  </th>
                  <th className="px-4 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                    PLAN TYPE
                  </th>
                  <th className="px-4 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                    TRANSACTION ID
                  </th>
                  <th className="px-4 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                    AMOUNT
                  </th>
                  <th className="px-4 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                    DATE
                  </th>
                  <th className="py-3.5 pl-4 pr-6 text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                    STATUS
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#242428]">
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((tx) => (
                    <tr
                      key={tx.id}
                      className="transition-colors duration-150 hover:bg-[#1E1E22]/80"
                    >
                      {/* User / Recruiter */}
                      <td className="py-4 pl-6 pr-4">
                        <div className="flex items-center gap-3.5">
                          <UserAvatar
                            src={tx.avatarUrl}
                            alt={tx.email}
                            initials={tx.initials}
                          />
                          <div className="min-w-0">
                            <p className="truncate text-[13.5px] font-medium text-white">
                              {tx.email}
                            </p>
                            <p className="truncate text-xs text-[#8E8E93]">{tx.company}</p>
                          </div>
                        </div>
                      </td>

                      {/* Plan Type Pill */}
                      <td className="whitespace-nowrap px-4 py-4">
                        <span className="inline-flex items-center rounded-full border border-[#323238] bg-[#242429] px-3 py-1 text-xs font-medium text-zinc-300">
                          {tx.planType}
                        </span>
                      </td>

                      {/* Transaction ID */}
                      <td className="whitespace-nowrap px-4 py-4 font-mono text-xs text-[#8E8E93]">
                        {tx.transactionId}
                      </td>

                      {/* Amount */}
                      <td className="whitespace-nowrap px-4 py-4 text-[13.5px] font-medium text-white">
                        {tx.amount}
                      </td>

                      {/* Date */}
                      <td className="whitespace-nowrap px-4 py-4 text-[13px] text-[#8E8E93]">
                        {tx.date}
                      </td>

                      {/* Status */}
                      <td className="whitespace-nowrap py-4 pl-4 pr-6">
                        <StatusIndicator status={tx.status} />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-sm text-zinc-500">
                      No matching transactions found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Card Stack View (< 768px) for Effortless Readability */}
          <div className="divide-y divide-[#242428] border-t border-[#26262A] md:hidden">
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex flex-col gap-3.5 p-4 transition-colors hover:bg-[#1E1E22]/70"
                >
                  {/* Top Row: User Info + Status */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-3">
                      <UserAvatar
                        src={tx.avatarUrl}
                        alt={tx.email}
                        initials={tx.initials}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-white">{tx.email}</p>
                        <p className="truncate text-xs text-[#8E8E93]">{tx.company}</p>
                      </div>
                    </div>
                    <StatusIndicator status={tx.status} />
                  </div>

                  {/* Middle Row: Plan Pill + Amount */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-[#323238] bg-[#242429] px-3 py-1 text-xs font-medium text-zinc-300">
                      {tx.planType}
                    </span>
                    <span className="text-sm font-semibold text-white">{tx.amount}</span>
                  </div>

                  {/* Bottom Row: Transaction ID + Timestamp */}
                  <div className="flex items-center justify-between text-xs text-[#8E8E93]">
                    <span className="font-mono">{tx.transactionId}</span>
                    <span>{tx.date}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-sm text-zinc-500">
                No matching transactions found.
              </div>
            )}
          </div>
        </section>
      </div>

      {/* ================================================================
          Toast Feedback Notification
         ================================================================ */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-[#2E2E32] bg-[#1E1E22] px-4 py-3 text-xs font-medium text-white shadow-2xl shadow-black/80"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#22C55E]/20 text-[#22C55E]">
            <Download className="h-3 w-3" />
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}