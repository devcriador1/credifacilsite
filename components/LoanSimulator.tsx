import React, { useState, useEffect, useMemo } from 'react';
import { PaymentFrequency, LoanSimulation } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Calculator, DollarSign, Calendar, CreditCard } from 'lucide-react';

const LoanSimulator: React.FC = () => {
  const [amount, setAmount] = useState<number>(1000);
  const [frequency, setFrequency] = useState<PaymentFrequency>(PaymentFrequency.MONTHLY);
  const [installments, setInstallments] = useState<number>(1);

  const simulation: LoanSimulation = useMemo(() => {
    let rate = 0;
    let totalToPay = 0;
    let calculatedInstallments = installments;

    // Logic based on requested percentages:
    // Daily: 20% rate per day (based on "calculated 20$ per day")
    // Weekly: ~30% total over period (7.5% per week)
    // Monthly: 30% fixed for 30 days (Single payment)
    // Credit Card: 18% Flat Rate

    switch (frequency) {
      case PaymentFrequency.DAILY:
        rate = 0.20; // 20% per day
        totalToPay = amount * (1 + (rate * installments));
        break;
      case PaymentFrequency.WEEKLY:
        rate = 0.075; // 7.5% per week
        totalToPay = amount * (1 + (rate * installments));
        break;
      case PaymentFrequency.MONTHLY:
        rate = 0.30; // 30% flat for the month
        calculatedInstallments = 1; // Force 1 installment
        totalToPay = amount * (1 + rate);
        break;
      case PaymentFrequency.MONTHLY_CREDIT:
        rate = 0.18; // 18% Flat Rate
        totalToPay = amount * (1 + rate);
        break;
      default:
        rate = 0;
        totalToPay = amount;
    }

    const installmentValue = totalToPay / calculatedInstallments;

    return {
      amount,
      installments: calculatedInstallments,
      frequency,
      interestRate: rate,
      totalToPay,
      installmentValue
    };
  }, [amount, installments, frequency]);

  useEffect(() => {
    // Reset installments to standard values when switching frequency
    if (frequency === PaymentFrequency.DAILY) setInstallments(20);
    if (frequency === PaymentFrequency.WEEKLY) setInstallments(4);
    if (frequency === PaymentFrequency.MONTHLY) setInstallments(1); // Single payment
    if (frequency === PaymentFrequency.MONTHLY_CREDIT) setInstallments(12);
  }, [frequency]);

  const chartData = [
    { name: 'Valor Recebido', value: amount, color: '#D4AF37' }, // Gold-500
    { name: 'Total a Pagar', value: simulation.totalToPay, color: '#061a2d' }, // Navy-800
  ];

  const getMaxInstallments = () => {
    switch (frequency) {
      case PaymentFrequency.DAILY: return 60;
      case PaymentFrequency.WEEKLY: return 12;
      case PaymentFrequency.MONTHLY: return 1; // Fixed 1
      case PaymentFrequency.MONTHLY_CREDIT: return 12;
      default: return 12;
    }
  };

  const getMinInstallments = () => {
    // Allow selection starting from 1 for all modalities (except fixed monthly which is locked to 1 anyway)
    return 1;
  };

  const getDisplayRate = () => {
    switch (frequency) {
      case PaymentFrequency.DAILY: return "20% ao dia";
      case PaymentFrequency.WEEKLY: return "7.5% p/ semana (aprox. 30%/mês)";
      case PaymentFrequency.MONTHLY: return "30% (pagamento único em 30 dias)";
      case PaymentFrequency.MONTHLY_CREDIT: return "18% taxa única";
      default: return "";
    }
  };

  const isInstallmentFixed = frequency === PaymentFrequency.MONTHLY;

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-12 border border-gray-100 relative overflow-hidden" id="simulator">
      {/* Decorative accent top */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-navy-900 via-gold-500 to-navy-900"></div>

      <div className="flex items-center gap-4 mb-10">
        <div className="bg-navy-900 p-3 rounded-xl shadow-lg">
           <Calculator className="text-gold-500 w-8 h-8" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-navy-900">Simule seu Empréstimo</h2>
          <p className="text-gray-500 text-sm">Ajuste os valores e veja as condições na hora</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Controls */}
        <div className="space-y-10">
          
          {/* Frequency Toggle */}
          <div>
            <label className="block text-sm font-bold text-navy-800 mb-3 uppercase tracking-wide">Modalidade de Pagamento</label>
            <div className="flex flex-wrap bg-navy-50 p-1.5 rounded-xl border border-navy-100 gap-1">
              {Object.values(PaymentFrequency).map((freq) => (
                <button
                  key={freq}
                  onClick={() => setFrequency(freq)}
                  className={`flex-1 min-w-[80px] py-3 px-2 text-sm font-bold rounded-lg transition-all duration-300 whitespace-nowrap ${
                    frequency === freq 
                      ? 'bg-white text-navy-900 shadow-md ring-1 ring-gold-500/20' 
                      : 'text-gray-400 hover:text-navy-700'
                  }`}
                >
                  {freq}
                </button>
              ))}
            </div>
             <p className="text-xs text-gold-600 mt-2 font-medium text-right">{getDisplayRate()}</p>
          </div>

          {/* Amount Slider */}
          <div>
            <label className="block text-sm font-bold text-navy-800 mb-4 flex justify-between items-end">
              <span className="uppercase tracking-wide">Valor do Empréstimo</span>
              <span className="text-gold-600 text-2xl font-bold">R$ {amount.toLocaleString('pt-BR')}</span>
            </label>
            <input
              type="range"
              min="100"
              max="10000"
              step="50"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full h-3 bg-navy-100 rounded-lg appearance-none cursor-pointer accent-gold-500 hover:accent-gold-400 transition-all"
            />
            <div className="flex justify-between text-xs font-medium text-gray-400 mt-2">
              <span>R$ 100</span>
              <span>R$ 10.000</span>
            </div>
          </div>

          {/* Installments Slider */}
          <div className={isInstallmentFixed ? 'opacity-50 pointer-events-none grayscale' : ''}>
            <label className="block text-sm font-bold text-navy-800 mb-4 flex justify-between items-end">
              <span className="uppercase tracking-wide">
                {frequency === PaymentFrequency.MONTHLY ? 'Prazo' : 'Número de Parcelas'}
              </span>
              <span className="text-gold-600 text-2xl font-bold">
                 {frequency === PaymentFrequency.MONTHLY ? '30 Dias' : `${installments}x`}
              </span>
            </label>
            <input
              type="range"
              min={getMinInstallments()}
              max={getMaxInstallments()}
              step="1"
              value={installments}
              disabled={isInstallmentFixed}
              onChange={(e) => setInstallments(Number(e.target.value))}
              className="w-full h-3 bg-navy-100 rounded-lg appearance-none cursor-pointer accent-gold-500 hover:accent-gold-400 transition-all disabled:cursor-not-allowed"
            />
             <div className="flex justify-between text-xs font-medium text-gray-400 mt-2">
              {frequency === PaymentFrequency.MONTHLY ? (
                <span>Pagamento Único</span>
              ) : (
                <>
                  <span>{getMinInstallments()}x</span>
                  <span>{getMaxInstallments()}x</span>
                </>
              )}
            </div>
          </div>

        </div>

        {/* Results & Chart */}
        <div className="bg-navy-900 rounded-2xl p-8 flex flex-col justify-between text-white shadow-2xl relative overflow-hidden">
          {/* Subtle bg decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-bl-full"></div>

          <div className="space-y-5 mb-8 relative z-10">
            <div className="flex items-center justify-between p-4 bg-navy-800/50 rounded-xl border border-navy-700 backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <div className="bg-gold-500/20 p-2.5 rounded-full">
                   {frequency === PaymentFrequency.MONTHLY_CREDIT ? (
                     <CreditCard className="w-6 h-6 text-gold-400" />
                   ) : (
                     <Calendar className="w-6 h-6 text-gold-400" />
                   )}
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">
                    {frequency === PaymentFrequency.MONTHLY 
                      ? 'Pagamento Único (30 dias)'
                      : frequency === PaymentFrequency.MONTHLY_CREDIT 
                        ? 'Parcela (Cartão)' 
                        : `Parcela (${frequency})`
                    }
                  </p>
                  <p className="text-2xl font-bold text-white">
                    R$ {simulation.installmentValue.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-navy-800/50 rounded-xl border border-navy-700 backdrop-blur-sm">
               <div className="flex items-center gap-4">
                <div className="bg-gold-500/20 p-2.5 rounded-full">
                   <DollarSign className="w-6 h-6 text-gold-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">Total Final Estimado</p>
                  <p className="text-2xl font-bold text-gold-400">
                    R$ {simulation.totalToPay.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-48 w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" barSize={24}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={110} tick={{fontSize: 12, fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  formatter={(value: number) => [`R$ ${value.toLocaleString('pt-BR')}`, 'Valor']}
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    borderRadius: '8px', 
                    border: '1px solid #334155', 
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
                    color: '#fff'
                  }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <p className="text-[10px] text-gray-500 mt-6 text-center">
            *Simulação indicativa. Sujeito a análise de crédito e aprovação. Taxas podem variar.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoanSimulator;