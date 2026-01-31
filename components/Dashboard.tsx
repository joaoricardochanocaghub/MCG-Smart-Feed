import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { PROJECT_DATA } from '../constants';
import { CheckCircle2, TrendingUp, Package, Activity, ShoppingCart } from 'lucide-react';

const COLORS = ['#4f46e5', '#d97706']; // Matches the source code colors (Indigo & Amber)

const Dashboard: React.FC = () => {
  const { meta, compliance } = PROJECT_DATA;

  // Data preparation based on source logic
  // Fabrico: Paletes (60) + Barras (60) = 120
  // Compra: Base 3ax (4) + Base 5ax (1) + Piramide (6) + Fastmill (120) + Pinos (240) = 371
  const quantityData = [
    { name: 'Fabrico Interno (Paletes+Barras)', value: 120 },
    { name: 'Compra (Bases+Pinos+Fastmill)', value: 371 },
  ];

  // Financial Data
  // Custo Externo: 65280 + 20280 = 85560
  // Custo Interno: ~25% = 21390
  const financialData = [
    {
      name: 'Paletes & Barras',
      Externo: 85560,
      Interno: 21390,
    }
  ];

  const totalInvest = 22500 + 6563 + 7077 + 23040 + 9840; // Sum of Compra items

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Intro Section */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800">Smart Feed System - Dashboard</h2>
        <p className="text-slate-500 mt-2 max-w-3xl">
          Monitorização do Projeto 85/2025 com base nos dados do orçamento MCG.
          Estratégia mista de aprovisionamento para maximizar o ROI.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-sm border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Estado</p>
              <p className="text-xl font-bold text-green-600 mt-1 uppercase">EXECUÇÃO</p>
            </div>
            <Activity className="text-green-200" size={24} />
          </div>
          <p className="text-xs text-slate-400 mt-1">Dados Reais Carregados</p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-sm border-l-4 border-gotec-blue">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Total Paletes</p>
              <p className="text-2xl font-bold text-slate-700 mt-1">{meta.totalPallets}</p>
            </div>
            <Package className="text-blue-200" size={24} />
          </div>
          <p className="text-xs text-slate-400 mt-1">Variantes: Universal, Gerardi, FM</p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-sm border-l-4 border-emerald-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Poupança Estimada</p>
              <p className="text-2xl font-bold text-emerald-600 mt-1">{meta.savingsAchieved.toLocaleString()} €</p>
            </div>
            <TrendingUp className="text-emerald-200" size={24} />
          </div>
          <p className="text-xs text-slate-400 mt-1">Via Fabrico Interno</p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-sm border-l-4 border-amber-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Investimento Compra</p>
              <p className="text-2xl font-bold text-amber-600 mt-1">{totalInvest.toLocaleString(undefined, { maximumFractionDigits: 0 })} €</p>
            </div>
            <ShoppingCart className="text-amber-200" size={24} />
          </div>
          <p className="text-xs text-slate-400 mt-1">Bases, Pinos e Fastmill</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quantity Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-700 mb-4 flex items-center">
            <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded mr-2 text-xs">QUANTIDADE</span>
            Volume de Peças (Unidades)
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={quantityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {quantityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Finance Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-700 mb-4 flex items-center">
            <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded mr-2 text-xs">FINANCEIRO</span>
            Custo Externo vs. Fabrico Interno
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={financialData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip 
                  formatter={(value: number) => [`${value.toLocaleString()} €`, undefined]}
                />
                <Legend />
                <Bar dataKey="Externo" name="Custo Externo (Orçamento)" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Interno" name="Custo Fabrico Interno (Est.)" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Compliance Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-100">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-bold text-slate-700">Conformidade Técnica (Smart Feed System)</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 text-slate-600 text-sm">
              <tr>
                <th className="px-6 py-4 text-left font-semibold">Requisito</th>
                <th className="px-6 py-4 text-left font-semibold">Valor Alvo</th>
                <th className="px-6 py-4 text-left font-semibold">Método</th>
                <th className="px-6 py-4 text-left font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {compliance.map((c, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-700 text-sm">{c.item}</td>
                  <td className="px-6 py-4 text-slate-600 text-sm">{c.target}</td>
                  <td className="px-6 py-4 text-slate-600 text-sm">{c.method}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      c.status === 'SUPERADO' ? 'bg-emerald-100 text-emerald-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;