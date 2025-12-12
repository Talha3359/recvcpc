'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChartCard from '@/components/ChartCard';
import { TrendingUp, DollarSign, Percent } from 'lucide-react';

export default function Performance() {
  const [activeTab, setActiveTab] = useState('all');

  const performanceData = {
    growth: [
      { name: 'Jan', value: 10000 },
      { name: 'Feb', value: 10500 },
      { name: 'Mar', value: 10800 },
      { name: 'Apr', value: 11200 },
      { name: 'May', value: 11600 },
      { name: 'Jun', value: 12100 },
      { name: 'Jul', value: 12400 },
    ],
    income: [
      { name: 'Jan', value: 10000 },
      { name: 'Feb', value: 10300 },
      { name: 'Mar', value: 10500 },
      { name: 'Apr', value: 10700 },
      { name: 'May', value: 10850 },
      { name: 'Jun', value: 11000 },
      { name: 'Jul', value: 11200 },
    ],
    balanced: [
      { name: 'Jan', value: 10000 },
      { name: 'Feb', value: 10400 },
      { name: 'Mar', value: 10650 },
      { name: 'Apr', value: 10950 },
      { name: 'May', value: 11250 },
      { name: 'Jun', value: 11550 },
      { name: 'Jul', value: 11850 },
    ],
  };

  const metrics = [
    {
      title: 'Total Portfolio Value',
      value: '$7.2B',
      change: '+15.3%',
      data: performanceData.balanced,
    },
    {
      title: 'Average Annual Return',
      value: '9.5%',
      change: '+2.1%',
      data: performanceData.growth,
    },
    {
      title: 'Total Dividends Paid',
      value: '$425M',
      change: '+18.7%',
      data: performanceData.income,
    },
  ];

  const portfolioStats = [
    { icon: TrendingUp, label: 'Growth eREIT', value: '+12.4%', subtext: 'YTD Return' },
    { icon: DollarSign, label: 'Income eREIT', value: '+8.7%', subtext: 'YTD Return' },
    { icon: Percent, label: 'Balanced eREIT', value: '+10.2%', subtext: 'YTD Return' },
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-24 lg:pt-32 pb-16 lg:pb-24 bg-gradient-to-br from-brand-lightBlue to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold text-brand-text mb-6">
              Performance
            </h1>
            <p className="text-xl text-brand-darkGray">
              Track our historical performance and see how our portfolios have delivered consistent returns.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 mb-12 justify-center">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'all'
                  ? 'bg-brand-blue text-white shadow-md'
                  : 'bg-gray-100 text-brand-darkGray hover:bg-gray-200'
              }`}
            >
              All Portfolios
            </button>
            <button
              onClick={() => setActiveTab('growth')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'growth'
                  ? 'bg-brand-blue text-white shadow-md'
                  : 'bg-gray-100 text-brand-darkGray hover:bg-gray-200'
              }`}
            >
              Growth eREIT
            </button>
            <button
              onClick={() => setActiveTab('income')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'income'
                  ? 'bg-brand-blue text-white shadow-md'
                  : 'bg-gray-100 text-brand-darkGray hover:bg-gray-200'
              }`}
            >
              Income eREIT
            </button>
            <button
              onClick={() => setActiveTab('balanced')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'balanced'
                  ? 'bg-brand-blue text-white shadow-md'
                  : 'bg-gray-100 text-brand-darkGray hover:bg-gray-200'
              }`}
            >
              Balanced eREIT
            </button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {metrics.map((metric, index) => (
              <ChartCard key={metric.title} {...metric} index={index} />
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {portfolioStats.map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-card p-8 text-center">
                <div className="w-16 h-16 bg-brand-lightBlue rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-brand-blue" />
                </div>
                <h3 className="text-lg font-semibold text-brand-darkGray mb-2">{stat.label}</h3>
                <div className="text-3xl font-bold text-brand-green mb-1">{stat.value}</div>
                <div className="text-sm text-brand-darkGray">{stat.subtext}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-brand-gray">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-brand-text mb-6">
            Past Performance Disclaimer
          </h2>
          <p className="text-brand-darkGray leading-relaxed">
            Past performance is not indicative of future results. All investments involve risk, including the loss of principal. 
            The performance data shown represents historical returns and should not be considered as a guarantee of future performance. 
            Real estate investments are subject to market volatility, economic conditions, and other factors that may affect returns.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
