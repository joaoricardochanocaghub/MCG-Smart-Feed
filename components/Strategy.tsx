import React from 'react';
import { Factory, ShoppingCart, Check } from 'lucide-react';

const Strategy: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
      {/* Intro */}
      <div>
        <h2 className="text-3xl font-bold text-slate-800">Análise de Decisão (Make vs Buy)</h2>
        <p className="text-slate-500 mt-2">
          Baseado nos custos do orçamento "Projeto MCG.xlsx". A decisão de fabrico interno das paletes
          e barras representa a maior fatia de poupança do projeto.
        </p>
      </div>

      {/* Strategy Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-indigo-50/50 p-6 rounded-xl border border-indigo-200">
          <h3 className="font-bold text-indigo-800 text-lg mb-4 flex items-center">
            <Factory className="mr-3" size={24} /> Fabrico Interno
          </h3>
          <ul className="space-y-4 text-slate-700">
            <li className="flex items-start">
              <Check className="text-indigo-500 mr-3 mt-1 flex-shrink-0" size={16} />
              <span>
                <strong>Paletes (60 un):</strong> Preço mercado 1.088€ vs Custo Interno ~250€. Simples furação 2D e retificação plana.
              </span>
            </li>
            <li className="flex items-start">
              <Check className="text-indigo-500 mr-3 mt-1 flex-shrink-0" size={16} />
              <span>
                <strong>Barra de Aperto (60 un):</strong> Preço mercado 338€ vs Custo Interno ~50€. Perfil simples em aço.
              </span>
            </li>
            <li className="flex items-start">
              <Check className="text-indigo-500 mr-3 mt-1 flex-shrink-0" size={16} />
              <span>
                <strong>Total Oportunidade:</strong> ~85.500€ de valor de mercado convertidos em horas internas.
              </span>
            </li>
          </ul>
        </div>

        <div className="bg-amber-50/50 p-6 rounded-xl border border-amber-200">
          <h3 className="font-bold text-amber-800 text-lg mb-4 flex items-center">
            <ShoppingCart className="mr-3" size={24} /> Compra Externa
          </h3>
          <ul className="space-y-4 text-slate-700">
            <li className="flex items-start">
              <Check className="text-amber-500 mr-3 mt-1 flex-shrink-0" size={16} />
              <span>
                <strong>Bases Zero Point:</strong> 4x 3-Eixos (22.500€) + 1x 5-Eixos (6.563€). Alta complexidade mecânica.
              </span>
            </li>
            <li className="flex items-start">
              <Check className="text-amber-500 mr-3 mt-1 flex-shrink-0" size={16} />
              <span>
                <strong>Fastmill (120 un):</strong> Kit M12 Supporter/Rivet (23.040€). Itens normalizados de catálogo.
              </span>
            </li>
            <li className="flex items-start">
              <Check className="text-amber-500 mr-3 mt-1 flex-shrink-0" size={16} />
              <span>
                <strong>Pinos Cónicos (240 un):</strong> 9.840€. Tratamento térmico crítico.
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Technical Detail (Paletes) */}
      <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-4 text-lg">Foco Técnico: Paletes 320x320</h3>
        <p className="text-slate-600 mb-6">A família de paletes foi desenhada para cobrir 4 cenários de fixação distintos, mantendo a mesma base construtiva para reduzir setups.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
            <div className="font-bold text-slate-700 text-lg">Universal</div>
            <div className="text-xs text-slate-500 uppercase tracking-wide font-semibold mt-1">15 Unidades</div>
          </div>
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
            <div className="font-bold text-slate-700 text-lg">Gerardi</div>
            <div className="text-xs text-slate-500 uppercase tracking-wide font-semibold mt-1">10 Unidades</div>
          </div>
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
            <div className="font-bold text-slate-700 text-lg">Pirâmide</div>
            <div className="text-xs text-slate-500 uppercase tracking-wide font-semibold mt-1">21 Unidades</div>
          </div>
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
            <div className="font-bold text-slate-700 text-lg">Fastmill</div>
            <div className="text-xs text-slate-500 uppercase tracking-wide font-semibold mt-1">10 Unidades</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Strategy;