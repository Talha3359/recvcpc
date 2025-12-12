'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, Shield, CreditCard, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/Button';

export default function InvestPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const portfolio = searchParams.get('portfolio') || 'Growth eREIT';
  
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const portfolioInfo: { [key: string]: { description: string; minInvestment: number; returns: string } } = {
    'Growth eREIT': {
      description: 'Long-term appreciation through residential and commercial properties',
      minInvestment: 10,
      returns: '+12.4%',
    },
    'Income eREIT': {
      description: 'Steady income through diversified commercial properties',
      minInvestment: 10,
      returns: '+8.7%',
    },
    'Balanced eREIT': {
      description: 'Combination of growth and income strategies',
      minInvestment: 10,
      returns: '+10.2%',
    },
  };

  const info = portfolioInfo[portfolio] || portfolioInfo['Growth eREIT'];

  const handleInvest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const investmentAmount = parseFloat(amount);

    if (isNaN(investmentAmount) || investmentAmount < info.minInvestment) {
      setError(`Minimum investment is $${info.minInvestment}`);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: investmentAmount,
          portfolio: portfolio,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Payment failed');
      }

      // Redirect to Stripe Checkout
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred');
      setLoading(false);
    }
  };

  const quickAmounts = [10, 50, 100, 500, 1000, 5000];

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-lightBlue via-white to-brand-lightBlue pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center space-x-2 text-brand-blue hover:text-brand-darkBlue mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Home</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-blue rounded-2xl mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold text-brand-text mb-2">
                Invest in {portfolio}
              </h1>
              <p className="text-lg text-brand-darkGray max-w-2xl mx-auto">
                {info.description}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="bg-brand-lightBlue rounded-xl p-4 text-center">
                <DollarSign className="w-6 h-6 text-brand-blue mx-auto mb-2" />
                <p className="text-sm text-brand-darkGray mb-1">Minimum Investment</p>
                <p className="text-xl font-bold text-brand-text">${info.minInvestment}</p>
              </div>
              <div className="bg-green-50 rounded-xl p-4 text-center">
                <TrendingUp className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <p className="text-sm text-brand-darkGray mb-1">Expected Returns</p>
                <p className="text-xl font-bold text-green-600">{info.returns}</p>
              </div>
              <div className="bg-purple-50 rounded-xl p-4 text-center">
                <Shield className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                <p className="text-sm text-brand-darkGray mb-1">Security</p>
                <p className="text-xl font-bold text-purple-600">SEC Regulated</p>
              </div>
            </div>

            <form onSubmit={handleInvest} className="space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <div>
                <label htmlFor="amount" className="block text-sm font-semibold text-brand-text mb-2">
                  Investment Amount (USD)
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-brand-darkGray" />
                  <input
                    type="number"
                    id="amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    min={info.minInvestment}
                    step="0.01"
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all text-lg font-semibold"
                    placeholder={`Minimum $${info.minInvestment}`}
                    required
                  />
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-brand-text mb-3">Quick Select</p>
                <div className="grid grid-cols-3 gap-3">
                  {quickAmounts.map((quickAmount) => (
                    <button
                      key={quickAmount}
                      type="button"
                      onClick={() => setAmount(quickAmount.toString())}
                      className="px-4 py-3 border-2 border-gray-200 rounded-lg hover:border-brand-blue hover:bg-brand-lightBlue transition-all font-semibold text-brand-text"
                    >
                      ${quickAmount.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-brand-lightBlue rounded-xl p-6">
                <div className="flex items-start space-x-3 mb-4">
                  <CreditCard className="w-6 h-6 text-brand-blue flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-brand-text mb-1">Secure Payment with Stripe</h3>
                    <p className="text-sm text-brand-darkGray">
                      Your payment information is encrypted and secure. We use Stripe for processing payments.
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-sm text-brand-darkGray">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span>256-bit SSL encryption</span>
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                disabled={loading || !amount}
              >
                {loading ? 'Processing...' : `Invest $${amount || '0'} Now`}
              </Button>

              <p className="text-xs text-center text-brand-darkGray">
                By investing, you agree to our Terms of Service and acknowledge that investments carry risk.
                Past performance does not guarantee future results.
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
