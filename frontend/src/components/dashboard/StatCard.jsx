import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, color = 'blue', prefix = '', suffix = '', trend = null }) => {
  const colors = {
    blue: 'bg-blue-50 text-[#0B3D91] border-blue-100',
    green: 'bg-green-50 text-[#16A34A] border-green-100',
    orange: 'bg-orange-50 text-[#EA580C] border-orange-100',
    teal: 'bg-teal-50 text-teal-600 border-teal-100',
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    red: 'bg-red-50 text-red-600 border-red-100'
  };

  const iconColors = {
    blue: 'text-[#0B3D91]',
    green: 'text-[#16A34A]',
    orange: 'text-[#EA580C]',
    teal: 'text-teal-600',
    indigo: 'text-indigo-600',
    red: 'text-red-600'
  };

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-all h-full"
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 border ${colors[color]}`}>
        {Icon && <Icon className={`w-6 h-6 ${iconColors[color]}`} />}
      </div>
      <div>
        <div className="flex items-baseline gap-1">
          {prefix && <span className="text-xl font-bold text-slate-400">{prefix}</span>}
          <h4 className="text-2xl md:text-3xl font-black text-[#0F172A] tracking-tight">{value}</h4>
          {suffix && <span className="text-sm font-bold text-slate-400 ml-1 uppercase">{suffix}</span>}
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{title}</span>
          {trend && (
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${trend > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
              {trend > 0 ? '+' : ''}{trend}%
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
