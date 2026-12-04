import React from 'react';
import {
  FileText,
  Users,
  Zap,
  CheckCircle2,
  Plus,
} from 'lucide-react';

type ApplicationStatus = 'Interviewing' | 'New' | 'Reviewing' | 'Rejected';

interface StatItem {
  id: string;
  label: string;
  value: string;
  icon: React.ReactNode;
}

interface Application {
  id: string;
  candidateName: string;
  avatar: string;
  role: string;
  dateApplied: string;
  experience: string;
  status: ApplicationStatus;
}

const STATS: StatItem[] = [
  {
    id: 'total-posts',
    label: 'Total Job Posts',
    value: '48',
    icon: <FileText className="w-4 h-4 text-zinc-400" />,
  },
  {
    id: 'total-applicants',
    label: 'Total Applicants',
    value: '1,284',
    icon: <Users className="w-4 h-4 text-zinc-400" />,
  },
  {
    id: 'active-jobs',
    label: 'Active Jobs',
    value: '18',
    icon: <Zap className="w-4 h-4 text-zinc-400" />,
  },
  {
    id: 'jobs-closed',
    label: 'Jobs Closed',
    value: '32',
    icon: <CheckCircle2 className="w-4 h-4 text-zinc-400" />,
  },
];

const RECENT_APPLICATIONS: Application[] = [
  {
    id: '1',
    candidateName: 'Julianne Moore',
    avatar: 'https://pravatar.cc',
    role: 'Senior Product Designer',
    dateApplied: 'Oct 24, 2023',
    experience: '6 years',
    status: 'Interviewing',
  },
  {
    id: '2',
    candidateName: 'Robert Downey',
    avatar: 'https://pravatar.cc',
    role: 'Backend Engineer',
    dateApplied: 'Oct 23, 2023',
    experience: '4 years',
    status: 'New',
  },
  {
    id: '3',
    candidateName: 'Emma Stone',
    avatar: 'https://pravatar.cc',
    role: 'Marketing Lead',
    dateApplied: 'Oct 22, 2023',
    experience: '8 years',
    status: 'Reviewing',
  },
  {
    id: '4',
    candidateName: 'Chris Pratt',
    avatar: 'https://pravatar.cc',
    role: 'Product Manager',
    dateApplied: 'Oct 21, 2023',
    experience: '5 years',
    status: 'Rejected',
  },
];

const STATUS_STYLES: Record<ApplicationStatus, string> = {
  Interviewing: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/20',
  New: 'bg-sky-500/15 text-sky-400 border-sky-500/20',
  Reviewing: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  Rejected: 'bg-rose-500/15 text-rose-400 border-rose-500/20',
};

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#0c0c0e] text-zinc-100 p-4 sm:p-6 lg:p-8 relative font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-6">
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
            Welcome back, Alex Sterling
          </h1>
        </header>

        {/* KPI Cards Grid (1 col on mobile, 2 on tablet, 4 on desktop) */}
        <section
          aria-label="Key Metrics"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {STATS.map((stat) => (
            <div
              key={stat.id}
              className="bg-[#141417] border border-zinc-800/80 rounded-xl p-5 flex flex-col justify-between hover:border-zinc-700/80 transition-colors"
            >
              <div className="w-9 h-9 rounded-lg bg-[#1d1d22] border border-zinc-800 flex items-center justify-center mb-5">
                {stat.icon}
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-400 mb-1">
                  {stat.label}
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {stat.value}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* Recent Applications Section */}
        <section aria-labelledby="recent-applications-heading">
          <div className="flex items-center justify-between mb-4">
            <h2
              id="recent-applications-heading"
              className="text-base sm:text-lg font-semibold text-white"
            >
              Recent Applications
            </h2>
            <button
              type="button"
              className="text-xs sm:text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              View all
            </button>
          </div>

          {/* Desktop & Tablet Table View */}
          <div className="hidden md:block bg-[#141417] border border-zinc-800/80 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#19191d] border-b border-zinc-800/80 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    <th className="py-3.5 pl-24 pr-4">Candidate Name</th>
                    <th className="py-3.5 px-4">Role</th>
                    <th className="py-3.5 px-4">Date Applied</th>
                    <th className="py-3.5 px-4">Experience</th>
                    <th className="py-3.5 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60 text-sm">
                  {RECENT_APPLICATIONS.map((app) => (
                    <tr
                      key={app.id}
                      className="hover:bg-zinc-800/30 transition-colors"
                    >
                      <td className="py-4 pl-24 pr-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <img
                            src={app.avatar}
                            alt={app.candidateName}
                            className="w-8 h-8 rounded-full object-cover bg-zinc-800"
                          />
                          <span className="font-medium text-zinc-100">
                            {app.candidateName}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap text-zinc-300">
                        {app.role}
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap text-zinc-400">
                        {app.dateApplied}
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap text-zinc-300">
                        {app.experience}
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border ${
                            STATUS_STYLES[app.status]
                          }`}
                        >
                          {app.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Stacked Card View */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {RECENT_APPLICATIONS.map((app) => (
              <div
                key={app.id}
                className="bg-[#141417] border border-zinc-800/80 rounded-xl p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <img
                      src={app.avatar}
                      alt={app.candidateName}
                      className="w-9 h-9 rounded-full object-cover bg-zinc-800"
                    />
                    <div>
                      <p className="font-medium text-sm text-zinc-100">
                        {app.candidateName}
                      </p>
                      <p className="text-xs text-zinc-400">{app.role}</p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border ${
                      STATUS_STYLES[app.status]
                    }`}
                  >
                    {app.status}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-zinc-800/60 text-xs text-zinc-400">
                  <span>Applied: {app.dateApplied}</span>
                  <span>Exp: {app.experience}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Floating Action Button */}
      <button
        type="button"
        aria-label="Create new job post"
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-white text-zinc-950 shadow-lg hover:bg-zinc-200 active:scale-95 transition-all flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-white/50"
      >
        <Plus className="w-5 h-5 stroke-[2.5]" />
      </button>
    </div>
  );
}
