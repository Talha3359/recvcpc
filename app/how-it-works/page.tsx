import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StepCard from '@/components/StepCard';
import { UserPlus, Search, DollarSign, TrendingUp, Shield, FileText } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: 'Create Your Account',
      description: 'Sign up in minutes with just your email. No complicated paperwork or minimum balance requirements.',
      iconName: 'UserPlus',
    },
    {
      number: 2,
      title: 'Choose Your Portfolio',
      description: 'Select from our expertly curated real estate portfolios based on your investment goals and risk tolerance.',
      iconName: 'Search',
    },
    {
      number: 3,
      title: 'Start Investing',
      description: 'Invest as little as $10 and watch your money work for you in diversified real estate properties.',
      iconName: 'DollarSign',
    },
    {
      number: 4,
      title: 'Earn Returns',
      description: 'Receive quarterly dividends and benefit from property appreciation as your portfolio grows over time.',
      iconName: 'TrendingUp',
    },
  ];

  const benefits = [
    {
      iconName: 'Shield',
      title: 'SEC Regulated',
      description: 'We are a fully registered and regulated investment platform, ensuring your investments are protected.',
    },
    {
      iconName: 'DollarSign',
      title: 'Low Minimums',
      description: 'Start investing with as little as $10. No need for large capital to get started.',
    },
    {
      iconName: 'TrendingUp',
      title: 'Consistent Returns',
      description: 'Historical average returns of 9.5% annually through diversified real estate investments.',
    },
    {
      iconName: 'FileText',
      title: 'Transparent Reporting',
      description: 'Access detailed reports and track your portfolio performance in real-time through our platform.',
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-24 lg:pt-32 pb-16 lg:pb-24 bg-gradient-to-br from-brand-lightBlue to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold text-brand-text mb-6">
              How It Works
            </h1>
            <p className="text-xl text-brand-darkGray">
              Start building wealth through real estate in four simple steps. No prior experience needed.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <StepCard key={step.number} {...step} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              Why Invest With Us
            </h2>
            <p className="text-xl text-brand-darkGray max-w-3xl mx-auto">
              We provide a secure, transparent, and accessible platform for real estate investing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const iconMap: { [key: string]: any } = { Shield, DollarSign, TrendingUp, FileText };
              const Icon = iconMap[benefit.iconName];
              return (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all">
                  <div className="w-14 h-14 bg-brand-lightBlue rounded-xl flex items-center justify-center mb-6">
                    {Icon && <Icon className="w-7 h-7 text-brand-blue" />}
                  </div>
                  <h3 className="text-xl font-bold text-brand-text mb-3">{benefit.title}</h3>
                  <p className="text-brand-darkGray">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-blue rounded-2xl p-8 lg:p-12 text-white text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of investors building wealth through real estate.
            </p>
            <a
              href="/signup"
              className="inline-block px-8 py-4 bg-white text-brand-blue font-semibold rounded-lg hover:bg-gray-100 transition-colors text-lg shadow-lg"
            >
              Create Your Account
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
