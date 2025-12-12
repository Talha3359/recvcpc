'use client';

import { motion } from 'framer-motion';
import { UserPlus, Search, DollarSign, TrendingUp, Shield, FileText } from 'lucide-react';

interface StepCardProps {
  number: number;
  title: string;
  description: string;
  iconName: string;
  index: number;
}

export default function StepCard({ number, title, description, iconName, index }: StepCardProps) {
  const iconMap: { [key: string]: any } = {
    UserPlus,
    Search,
    DollarSign,
    TrendingUp,
    Shield,
    FileText,
  };

  const Icon = iconMap[iconName];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative"
    >
      <div className="bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 p-8 h-full">
        <div className="flex items-start space-x-4 mb-4">
          <div className="flex-shrink-0 w-12 h-12 bg-brand-blue text-white rounded-full flex items-center justify-center font-bold text-lg">
            {number}
          </div>
          <div className="flex-shrink-0 w-12 h-12 bg-brand-lightBlue rounded-xl flex items-center justify-center">
            {Icon && <Icon className="w-6 h-6 text-brand-blue" />}
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-brand-text mb-3">{title}</h3>
        <p className="text-brand-darkGray leading-relaxed">{description}</p>
      </div>
      
      {index < 3 && (
        <div className="hidden lg:block absolute top-1/2 -right-8 w-16 h-0.5 bg-gradient-to-r from-brand-blue to-transparent"></div>
      )}
    </motion.div>
  );
}
