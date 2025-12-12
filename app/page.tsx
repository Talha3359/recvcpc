import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import InvestmentCard from '@/components/InvestmentCard';
import { Building2, TrendingUp, Shield, Users, CheckCircle, Star } from 'lucide-react';

export default function Home() {
  const investments = [
    {
      title: 'Growth eREIT',
      description: 'Focused on long-term appreciation through residential and commercial properties in high-growth markets.',
      iconName: 'TrendingUp',
      returns: '+12.4%',
      minInvestment: '$10',
      riskLevel: 'Medium' as const,
      iconColor: 'bg-brand-blue',
    },
    {
      title: 'Income eREIT',
      description: 'Generate steady income through diversified portfolio of income-producing commercial properties.',
      iconName: 'Building2',
      returns: '+8.7%',
      minInvestment: '$10',
      riskLevel: 'Low' as const,
      iconColor: 'bg-brand-green',
    },
    {
      title: 'Balanced eREIT',
      description: 'Combination of growth and income strategies for balanced risk-adjusted returns.',
      iconName: 'Shield',
      returns: '+10.2%',
      minInvestment: '$10',
      riskLevel: 'Medium' as const,
      iconColor: 'bg-purple-600',
    },
  ];

  const stats = [
    { icon: Users, value: '350,000+', label: 'Active Investors' },
    { icon: Building2, value: '$7B+', label: 'Assets Under Management' },
    { icon: TrendingUp, value: '9.5%', label: 'Average Annual Return' },
    { icon: Shield, value: '10+ Years', label: 'Track Record' },
  ];

  const features = [
    'Low minimum investment of just $10',
    'Diversified portfolio of real estate',
    'Professional property management',
    'Quarterly dividend distributions',
    'Easy online account management',
    'SEC-regulated investment platform',
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              Investment Portfolios
            </h2>
            <p className="text-xl text-brand-darkGray max-w-3xl mx-auto">
              Choose from our carefully curated real estate investment portfolios designed for different investment goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {investments.map((investment, index) => (
              <InvestmentCard key={investment.title} {...investment} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              Trusted by Investors Nationwide
            </h2>
            <p className="text-xl text-brand-darkGray max-w-3xl mx-auto">
              Join thousands of investors building wealth through real estate.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-brand-text mb-2">{stat.value}</div>
                <div className="text-brand-darkGray">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-brand-text mb-6">
                Why Choose recvcpc?
              </h2>
              <p className="text-lg text-brand-darkGray mb-8">
                We make real estate investing accessible, transparent, and profitable for everyone.
              </p>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-brand-green flex-shrink-0 mt-0.5" />
                    <span className="text-brand-darkGray">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-brand-lightBlue rounded-2xl p-8 lg:p-12">
              <div className="flex items-center space-x-2 mb-6">
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
              </div>
              <blockquote className="text-lg text-brand-text mb-6">
                "recvcpc has completely changed how I invest. The platform is easy to use, and I love seeing my portfolio grow month after month. Highly recommended!"
              </blockquote>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-brand-blue rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">JD</span>
                </div>
                <div>
                  <div className="font-semibold text-brand-text">John Doe</div>
                  <div className="text-sm text-brand-darkGray">Investor since 2020</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-brand-blue text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Start Building Wealth?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of investors and start your real estate investment journey today.
          </p>
          <a
            href="/signup"
            className="inline-block px-8 py-4 bg-white text-brand-blue font-semibold rounded-lg hover:bg-gray-100 transition-colors text-lg shadow-lg"
          >
            Get Started Now
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
