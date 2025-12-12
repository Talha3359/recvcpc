import { redirect } from 'next/navigation';
import { getSession, clearSession } from '@/lib/auth';
import { TrendingUp, DollarSign, PieChart, ArrowUpRight, LogOut } from 'lucide-react';
import Link from 'next/link';

export default async function Dashboard() {
  const session = await getSession();

  if (!session) {
    redirect('/login');
  }

  const portfolioData = [
    {
      name: 'Growth eREIT',
      value: '$2,450',
      change: '+8.2%',
      color: 'bg-brand-blue',
    },
    {
      name: 'Income eREIT',
      value: '$1,820',
      change: '+6.5%',
      color: 'bg-brand-green',
    },
    {
      name: 'Balanced eREIT',
      value: '$3,120',
      change: '+10.1%',
      color: 'bg-purple-600',
    },
  ];

  const recentActivity = [
    { type: 'Dividend', amount: '+$45.20', date: '2 days ago', portfolio: 'Income eREIT' },
    { type: 'Investment', amount: '+$500', date: '1 week ago', portfolio: 'Growth eREIT' },
    { type: 'Dividend', amount: '+$32.15', date: '2 weeks ago', portfolio: 'Balanced eREIT' },
  ];

  return (
    <div className="min-h-screen bg-brand-gray">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">R</span>
              </div>
              <span className="text-2xl font-bold text-brand-blue">recvcpc</span>
            </Link>
            <div className="flex items-center space-x-4">
              <span className="text-brand-darkGray">
                {session.email as string}
              </span>
              <form action={async () => {
                'use server';
                await clearSession();
                redirect('/login');
              }}>
                <button
                  type="submit"
                  className="flex items-center space-x-2 px-4 py-2 text-brand-darkGray hover:text-brand-blue transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-brand-text mb-2">Dashboard</h1>
          <p className="text-brand-darkGray">Welcome back! Here's your portfolio overview.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-brand-lightBlue rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-brand-blue" />
              </div>
              <span className="text-brand-green font-semibold">+12.4%</span>
            </div>
            <h3 className="text-brand-darkGray text-sm mb-1">Total Portfolio Value</h3>
            <p className="text-3xl font-bold text-brand-text">$7,390</p>
          </div>

          <div className="bg-white rounded-2xl shadow-card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-brand-green" />
              </div>
              <span className="text-brand-green font-semibold">+$127.35</span>
            </div>
            <h3 className="text-brand-darkGray text-sm mb-1">Total Returns</h3>
            <p className="text-3xl font-bold text-brand-text">$890</p>
          </div>

          <div className="bg-white rounded-2xl shadow-card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <PieChart className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-brand-blue font-semibold">3 Active</span>
            </div>
            <h3 className="text-brand-darkGray text-sm mb-1">Portfolios</h3>
            <p className="text-3xl font-bold text-brand-text">3</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-card p-6">
            <h2 className="text-xl font-bold text-brand-text mb-6">Your Portfolios</h2>
            <div className="space-y-4">
              {portfolioData.map((portfolio, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-brand-gray rounded-xl hover:shadow-md transition-all">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 ${portfolio.color} rounded-lg flex items-center justify-center`}>
                      <DollarSign className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-brand-text">{portfolio.name}</h3>
                      <p className="text-sm text-brand-darkGray">Active Investment</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-brand-text">{portfolio.value}</p>
                    <p className="text-sm text-brand-green">{portfolio.change}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              href="/"
              className="mt-6 w-full flex items-center justify-center space-x-2 px-6 py-3 bg-brand-blue text-white font-semibold rounded-lg hover:bg-brand-darkBlue transition-colors"
            >
              <span>Add New Investment</span>
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-card p-6">
            <h2 className="text-xl font-bold text-brand-text mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-4 border-b border-gray-100 last:border-0">
                  <div>
                    <h3 className="font-semibold text-brand-text">{activity.type}</h3>
                    <p className="text-sm text-brand-darkGray">{activity.portfolio}</p>
                    <p className="text-xs text-brand-darkGray mt-1">{activity.date}</p>
                  </div>
                  <div className={`font-semibold ${activity.type === 'Dividend' ? 'text-brand-green' : 'text-brand-blue'}`}>
                    {activity.amount}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
