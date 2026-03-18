import React, { useState } from 'react';
import { Calculator } from 'lucide-react';

export const CurrencyCalculatorSidebar = ({ exchangeRate, onRateChange, userRole }) => {
    const [cny, setCny] = useState('');
    const krw = cny ? Math.round(cny * exchangeRate) : 0;
    return (
        <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 mb-4 font-bold">
            <div className="flex items-center gap-2 mb-2 text-indigo-800 text-xs font-black uppercase"><Calculator className="w-3 h-3" /> <span>환율 계산기</span></div>
            <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px] text-indigo-600 font-black">
                    <span>적용 환율:</span>
                    {userRole === 'admin' ? 
                        <input type="number" value={exchangeRate} onChange={(e) => onRateChange(Number(e.target.value))} className="w-16 text-right rounded border px-1" /> : 
                        <span className="font-mono">{exchangeRate}</span>
                    }
                </div>
                <input type="number" placeholder="위안(CNY)" value={cny} onChange={(e) => setCny(e.target.value)} className="w-full text-sm p-2 rounded border border-indigo-200 outline-none font-black" />
                <div className="w-full text-sm p-2 rounded bg-white border border-indigo-200 text-right font-mono font-black">{krw.toLocaleString()} KRW</div>
            </div>
        </div>
    )
};
