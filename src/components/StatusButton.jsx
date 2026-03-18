import React from 'react';
import { Check, X, Minus } from 'lucide-react';

export const StatusButton = ({ status, onClick }) => {
    let bgClass = "bg-gray-100 text-gray-300";
    if (status === 'approved') bgClass = "bg-green-100 text-green-600 border-green-200";
    if (status === 'rejected') bgClass = "bg-red-100 text-red-600 border-red-200";
    return (
        <button onClick={onClick} className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all hover:scale-110 ${bgClass}`}>
            {status === 'approved' ? <Check className="w-4 h-4" /> : status === 'rejected' ? <X className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
        </button>
    );
};
