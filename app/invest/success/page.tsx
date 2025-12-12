'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle, Home, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/Button';

export default function InvestmentSuccess() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate verification delay
    setTimeout(() => setLoading(false), 1000);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brand-lightBlue via-white to-brand-lightBlue flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-brand-blue mx-auto mb-4"></div>
          <p className="text-brand-darkGray">Verifying your investment...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-lightBlue via-white to-brand-lightBlue flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full"
      >
        <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6"
          >
            <CheckCircle className="w-12 h-12 text-green-600" />
          </motion.div>

          <h1 className="text-3xl lg:text-4xl font-bold text-brand-text mb-4">
            Investment Successful!
          </h1>
          
          <p className="text-lg text-brand-darkGray mb-8">
            Congratulations! Your investment has been processed successfully. You'll receive a confirmation email shortly with all the details.
          </p>

          <div className="bg-brand-lightBlue rounded-xl p-6 mb-8">
            <div className="flex items-start space-x-3">
              <TrendingUp className="w-6 h-6 text-brand-blue flex-shrink-0 mt-1" />
              <div className="text-left">
                <h3 className="font-semibold text-brand-text mb-2">What's Next?</h3>
                <ul className="space-y-2 text-sm text-brand-darkGray">
                  <li>• Check your email for investment confirmation</li>
                  <li>• Track your portfolio performance in the dashboard</li>
                  <li>• Receive quarterly dividend updates</li>
                  <li>• Access detailed investment reports</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <Button variant="primary" size="lg">
                View Dashboard
              </Button>
            </Link>
            <Link href="/">
              <Button variant="secondary" size="lg">
                <Home className="w-5 h-5 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>

          {sessionId && (
            <p className="text-xs text-brand-darkGray mt-6">
              Transaction ID: {sessionId.slice(0, 20)}...
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
