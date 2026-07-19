import React from 'react';

const StatusBadge = ({ status, className = '' }) => {
  const getStatusStyles = (status) => {
    const normalized = status?.toLowerCase() || 'pending';
    
    if (normalized.includes('approved') || normalized.includes('success') || normalized.includes('disbursed')) {
      return 'bg-green-50 text-green-700 border-green-100';
    }
    if (normalized.includes('rejected') || normalized.includes('failed') || normalized.includes('cancelled')) {
      return 'bg-red-50 text-red-700 border-red-100';
    }
    if (normalized.includes('pending') || normalized.includes('review') || normalized.includes('processing')) {
      return 'bg-orange-50 text-orange-700 border-orange-100';
    }
    return 'bg-slate-50 text-slate-700 border-slate-100';
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest border ${getStatusStyles(status)} ${className}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
