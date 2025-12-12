'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Shield, DollarSign } from 'lucide-react';
import Button from './Button';

export default function Hero() {
  return (
    <section className="relative pt-24 lg:pt-32 pb-16 lg:pb-24 overflow-hidden bg-gradient-to-br from-brand-lightBlue via-white to-white">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-brand-blue/10 text-brand-blue px-4 py-2 rounded-full mb-6">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-semibold">Trusted by 350,000+ investors</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-text mb-6 leading-tight">
              Build wealth through{' '}
              <span className="text-brand-blue">real estate investing</span>
            </h1>

            <p className="text-xl text-brand-darkGray mb-8 leading-relaxed">
              Invest in a diversified portfolio of real estate with as little as $10. 
              Start building your financial future today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/invest">
                <Button size="lg" className="group">
                  Invest Now
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/how-it-works">
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-brand-blue mb-1">$7B+</div>
                <div className="text-sm text-brand-darkGray">Assets Under Management</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-brand-blue mb-1">350K+</div>
                <div className="text-sm text-brand-darkGray">Active Investors</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-brand-blue mb-1">9.5%</div>
                <div className="text-sm text-brand-darkGray">Average Annual Return</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-72 h-72 bg-brand-blue/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-brand-green/20 rounded-full blur-3xl"></div>
              
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b">
                  <h3 className="text-xl font-bold text-brand-text">Your Portfolio</h3>
                  <span className="text-brand-green font-semibold">+12.4%</span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-brand-gray rounded-xl">
                    <div className="w-12 h-12 bg-brand-blue rounded-lg flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-brand-text">Growth eREIT</div>
                      <div className="text-sm text-brand-darkGray">Residential Properties</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-brand-text">$2,450</div>
                      <div className="text-sm text-brand-green">+8.2%</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 p-4 bg-brand-gray rounded-xl">
                    <div className="w-12 h-12 bg-brand-green rounded-lg flex items-center justify-center">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-brand-text">Income eREIT</div>
                      <div className="text-sm text-brand-darkGray">Commercial Properties</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-brand-text">$1,820</div>
                      <div className="text-sm text-brand-green">+6.5%</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 p-4 bg-brand-gray rounded-xl">
                    <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-brand-text">Balanced eREIT</div>
                      <div className="text-sm text-brand-darkGray">Mixed Portfolio</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-brand-text">$3,120</div>
                      <div className="text-sm text-brand-green">+10.1%</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <div className="flex justify-between items-center">
                    <span className="text-brand-darkGray">Total Value</span>
                    <span className="text-2xl font-bold text-brand-text">$7,390</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
