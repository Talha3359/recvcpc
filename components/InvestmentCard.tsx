'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building2, TrendingUp, Shield } from 'lucide-react';
import Button from './Button';

interface InvestmentCardProps {
  title: string;
  description: string;
  iconName: string;
  returns: string;
  minInvestment: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  iconColor: string;
  index: number;
}

export default function InvestmentCard({
  title,
  description,
  iconName,
  returns,
  minInvestment,
  riskLevel,
  iconColor,
  index,
}: InvestmentCardProps) {
  const riskColors = {
    Low: 'text-brand-green bg-brand-green/10',
    Medium: 'text-yellow-600 bg-yellow-600/10',
    High: 'text-red-600 bg-red-600/10',
  };

  const iconMap: { [key: string]: any } = {
    TrendingUp,
    Building2,
    Shield,
  };

  const Icon = iconMap[iconName];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 p-8 border border-gray-100"
    >
      <div className={`w-14 h-14 ${iconColor} rounded-xl flex items-center justify-center mb-6`}>
        {Icon && <Icon className="w-7 h-7 text-white" />}
      </div>

      <h3 className="text-2xl font-bold text-brand-text mb-3">{title}</h3>
      <p className="text-brand-darkGray mb-6 leading-relaxed">{description}</p>

      <div className="space-y-4 mb-6">
        <div className="flex justify-between items-center pb-3 border-b border-gray-100">
          <span className="text-brand-darkGray">Avg. Annual Returns</span>
          <span className="font-semibold text-brand-green text-lg">{returns}</span>
        </div>
        <div className="flex justify-between items-center pb-3 border-b border-gray-100">
          <span className="text-brand-darkGray">Minimum Investment</span>
          <span className="font-semibold text-brand-text">{minInvestment}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-brand-darkGray">Risk Level</span>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${riskColors[riskLevel]}`}>
            {riskLevel}
          </span>
        </div>
      </div>

      <Link href={`/invest?portfolio=${encodeURIComponent(title)}`}>
        <Button variant="primary" fullWidth>
          Invest Now
        </Button>
      </Link>
    </motion.div>
  );
}
