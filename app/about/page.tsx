import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Target, Eye, Users, Award, Shield, TrendingUp } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Shield,
      title: 'Trust & Transparency',
      description: 'We believe in complete transparency with our investors, providing detailed reporting and clear communication.',
    },
    {
      icon: Users,
      title: 'Accessibility',
      description: 'Making real estate investing accessible to everyone, regardless of their financial background.',
    },
    {
      icon: TrendingUp,
      title: 'Performance',
      description: 'Committed to delivering consistent, market-leading returns through strategic property investments.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Maintaining the highest standards in property selection, management, and investor relations.',
    },
  ];

  const team = [
    { name: 'Sarah Johnson', role: 'CEO & Founder', initials: 'SJ' },
    { name: 'Michael Chen', role: 'Chief Investment Officer', initials: 'MC' },
    { name: 'Emily Rodriguez', role: 'Head of Operations', initials: 'ER' },
    { name: 'David Kim', role: 'Chief Technology Officer', initials: 'DK' },
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-24 lg:pt-32 pb-16 lg:pb-24 bg-gradient-to-br from-brand-lightBlue to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold text-brand-text mb-6">
              About recvcpc
            </h1>
            <p className="text-xl text-brand-darkGray">
              We're on a mission to democratize real estate investing and help everyone build wealth.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-brand-blue rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-brand-text">Our Mission</h2>
              </div>
              <p className="text-lg text-brand-darkGray leading-relaxed mb-6">
                At recvcpc, we believe that everyone deserves the opportunity to build wealth through real estate investing. 
                Our mission is to break down the traditional barriers that have kept everyday investors out of the real estate market.
              </p>
              <p className="text-lg text-brand-darkGray leading-relaxed">
                We've created a platform that makes it easy, affordable, and transparent to invest in a diversified portfolio 
                of professionally managed real estate properties. With as little as $10, anyone can start their journey to 
                financial freedom.
              </p>
            </div>
            <div className="bg-brand-lightBlue rounded-2xl p-8 lg:p-12">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-brand-blue rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-brand-text mb-1">350,000+</div>
                    <div className="text-brand-darkGray">Active Investors</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-brand-green rounded-lg flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-brand-text mb-1">$7B+</div>
                    <div className="text-brand-darkGray">Assets Under Management</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-brand-text mb-1">10+ Years</div>
                    <div className="text-brand-darkGray">Industry Experience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 bg-gradient-to-br from-brand-blue to-brand-darkBlue rounded-2xl p-8 lg:p-12 text-white">
              <Eye className="w-12 h-12 mb-6" />
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-lg leading-relaxed opacity-90">
                We envision a world where real estate investing is accessible to everyone, not just the wealthy. 
                A world where technology and innovation make it possible for anyone to build a diversified real estate 
                portfolio and achieve their financial goals. We're building the future of real estate investing, 
                one investor at a time.
              </p>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold text-brand-text mb-6">Our Values</h2>
              <div className="space-y-6">
                {values.map((value, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-brand-lightBlue rounded-lg flex items-center justify-center flex-shrink-0">
                      <value.icon className="w-6 h-6 text-brand-blue" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-brand-text mb-2">{value.title}</h3>
                      <p className="text-brand-darkGray">{value.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              Our Leadership Team
            </h2>
            <p className="text-xl text-brand-darkGray max-w-3xl mx-auto">
              Led by experienced professionals with decades of combined experience in real estate and finance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 text-center shadow-card hover:shadow-card-hover transition-all">
                <div className="w-24 h-24 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-2xl">{member.initials}</span>
                </div>
                <h3 className="text-xl font-bold text-brand-text mb-2">{member.name}</h3>
                <p className="text-brand-darkGray">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-brand-blue text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Join Our Growing Community
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Be part of the real estate investing revolution. Start building your wealth today.
          </p>
          <a
            href="/signup"
            className="inline-block px-8 py-4 bg-white text-brand-blue font-semibold rounded-lg hover:bg-gray-100 transition-colors text-lg shadow-lg"
          >
            Get Started
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
