import React, { useState } from 'react';
import { PROJECT_DATA } from '../constants';
import { Component } from '../types';
import { Filter, Factory, ShoppingCart, Info, FileText, Eye, X, Layers } from 'lucide-react';

const Catalog: React.FC = () => {
  const [filterStrategy, setFilterStrategy] = useState<'all' | 'Fabrico' | 'Compra'>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [selectedComponent, setSelectedComponent] = useState<Component | null>(null);

  // Pre-calculate totalCost for all components based on qty * cost (or estimate)
  const allComponents = PROJECT_DATA.components.map(c => ({
    ...c,
    totalCost: c.cost ? c.cost * c.qty : (c.costEstimateExternal || 0)
  }));

  // Extract unique categories from data
  const categories = ['all', ...Array.from(new Set(allComponents.map(c => c.category)))];

  // Combined Filtering Logic
  const filteredComponents = allComponents.filter(c => {
    const matchStrategy = filterStrategy === 'all' 
        ? true 
        : c.strategy.includes(filterStrategy === 'Fabrico' ? 'Fabrico' : 'Compra');
    
    const matchCategory = filterCategory === 'all'
        ? true
        : c.category === filterCategory;

    return matchStrategy && matchCategory;
  });

  const handlePrint = (comp: Component) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const totalCost = comp.totalCost || 0;

    // Helper to generate specs rows dynamically based on the component specs
    const specsRows = comp.specs.map(spec => {
       const parts = spec.includes(':') ? spec.split(':') : ['Nota', spec];
       const label = parts[0];
       const value = parts.slice(1).join(':').trim() || '';
       return `
        <tr>
            <td>${label}</td>
            <td><strong>${value}</strong></td>
            <td>-</td>
        </tr>
       `;
    }).join('');

    const htmlContent = `
<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ficha Técnica - ${comp.name}</title>
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; margin: 0; padding: 40px; color: #333; background: #f2f2f2; display: flex; justify-content: center; }
    .page-container { background: white; width: 210mm; padding: 20mm; box-shadow: 0 4px 15px rgba(0,0,0,0.15); box-sizing: border-box; }
    h1 { font-size: 24px; color: #111; border-bottom: 3px solid #0056b3; padding-bottom: 10px; margin-bottom: 5px; }
    .subtitle { font-size: 14px; color: #666; font-style: italic; margin-bottom: 25px; }
    h2 { font-size: 18px; color: #0056b3; border-left: 5px solid #0056b3; padding-left: 10px; background: #f9f9f9; margin-top: 30px; }
    h3 { font-size: 15px; font-weight: 600; border-bottom: 1px solid #eee; margin-top: 20px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 25px; }
    th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
    th { background: #0056b3; color: white; width: 35%; }
    .footer { margin-top: 50px; padding-top: 15px; border-top: 2px solid #333; font-size: 10px; display: flex; justify-content: space-between; }
    @media print { body { background: white; padding: 0; } .page-container { box-shadow: none; } }
  </style>
</head>
<body>
  <div class="page-container">
    <h1>${comp.name} <span style="font-weight:normal; font-size: 0.7em; float:right;">Ref: ${comp.ref}</span></h1>
    <div class="subtitle">Categoria: ${comp.category} | Estratégia: ${comp.strategy}</div>
    
    <h2>Especificações Técnicas</h2>
    <table>
      <tr><th>Designação</th><td><strong>${comp.name}</strong></td><td>-</td></tr>
      <tr><th>Referência</th><td>${comp.ref}</td><td>-</td></tr>
      <tr><th>Quantidade</th><td>${comp.qty} Un.</td><td>-</td></tr>
      <tr><th>Custo Unit.</th><td>${comp.cost ? comp.cost.toFixed(2) + ' €' : '-'}</td><td>-</td></tr>
      <tr><th>Total</th><td><strong>${totalCost.toFixed(2)} €</strong></td><td>-</td></tr>
      <tr><th>Criticidade</th><td>${comp.criticality}</td><td>-</td></tr>
      ${specsRows}
    </table>

    <h2>Descrição e Variantes</h2>
    <p>${comp.category} - ${comp.strategy}.</p>
    <p>${comp.variants ? `<strong>Variantes:</strong> ${comp.variants}` : ''}</p>

    <div style="display:flex; gap:20px;">
      <div style="flex:1"><h3>Instalação</h3><ul><li>${comp.install}</li></ul></div>
      <div style="flex:1"><h3>Notas</h3><ul><li>Projeto: HIREVPPS19</li></ul></div>
    </div>

    <div class="footer">
      <div><strong>GOTEC Industrial Solutions</strong></div>
      <div>Doc. Ref: TDS-${comp.ref}</div>
    </div>
  </div>
</body>
</html>
    `;
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  return (
    <div className="space-y-6 animate-fade-in relative">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-slate-800">Caderno de Fichas Técnicas</h2>
        <p className="text-slate-500 mt-2">
          Catálogo interativo de componentes. Utilize os filtros para distinguir entre itens de aquisição externa
          e itens para produção interna.
        </p>
      </div>

      {/* Filter Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pb-4 border-b border-slate-100">
        
        {/* Strategy Filter Buttons */}
        <div className="flex space-x-2">
            <button
            onClick={() => setFilterStrategy('all')}
            className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filterStrategy === 'all' 
                ? 'bg-gotec-blue text-white shadow-md' 
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
            >
            <Filter size={16} className="mr-2" /> Todos
            </button>
            <button
            onClick={() => setFilterStrategy('Fabrico')}
            className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filterStrategy === 'Fabrico' 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
            >
            <Factory size={16} className="mr-2" /> Fabrico Interno
            </button>
            <button
            onClick={() => setFilterStrategy('Compra')}
            className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filterStrategy === 'Compra' 
                ? 'bg-amber-600 text-white shadow-md' 
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
            >
            <ShoppingCart size={16} className="mr-2" /> Compras
            </button>
        </div>

        {/* Category Dropdown */}
        <div className="flex items-center gap-2 w-full md:w-auto">
            <label className="text-sm font-bold text-slate-500 flex items-center gap-2">
                <Layers size={16} /> Categoria:
            </label>
            <select 
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-gotec-primary focus:border-gotec-primary block p-2.5 outline-none shadow-sm min-w-[200px] cursor-pointer"
            >
                <option value="all">Todas as Categorias</option>
                {categories.filter(c => c !== 'all').map(c => (
                    <option key={c} value={c}>{c}</option>
                ))}
            </select>
        </div>
      </div>

      {/* Grid */}
      {filteredComponents.length === 0 ? (
          <div className="text-center py-20 bg-slate-50 rounded-xl border border-dashed border-slate-300">
              <p className="text-slate-500 font-medium">Nenhum componente encontrado para os filtros selecionados.</p>
          </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredComponents.map((comp) => {
                return (
            <div 
                key={comp.ref}
                className={`bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full border-t-4 ${
                comp.strategy.includes('Fabrico') ? 'border-t-indigo-500' : 'border-t-amber-500'
                }`}
            >
                {/* Image Placeholder */}
                <div className="h-40 w-full bg-slate-100 relative overflow-hidden rounded-t-lg group">
                    <img 
                        src={`https://picsum.photos/seed/${comp.ref}/400/200`} 
                        alt={comp.name}
                        className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute top-2 right-2">
                        <span className={`text-xs font-bold px-2 py-1 rounded shadow-sm ${
                            comp.strategy.includes('Fabrico') ? 'bg-indigo-50 text-indigo-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                            {comp.strategy}
                        </span>
                    </div>
                    
                    {/* Print Button Overlay */}
                    <button 
                    onClick={(e) => { e.stopPropagation(); handlePrint(comp); }}
                    className="absolute bottom-2 right-2 bg-white/90 hover:bg-white text-slate-700 p-2 rounded-full shadow-md backdrop-blur-sm transition-all transform hover:scale-105 z-10"
                    title="Gerar PDF Ficha Técnica"
                    >
                    <FileText size={18} className="text-gotec-blue" />
                    </button>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-mono bg-slate-100 text-slate-500 px-2 py-1 rounded">{comp.ref}</span>
                </div>
                <h3 className="font-bold text-lg text-slate-800 mb-1 leading-tight">{comp.name}</h3>
                <p className="text-sm text-slate-500 mb-4">{comp.category}</p>
                
                <div className="space-y-3 flex-1">
                    <div className="flex justify-between text-sm border-b border-slate-100 pb-2">
                    <span className="text-slate-500">Quantidade:</span>
                    <span className="font-medium text-slate-900">{comp.qty} Un.</span>
                    </div>
                    {comp.cost && (
                        <div className="flex justify-between text-sm border-b border-slate-100 pb-2">
                            <span className="text-slate-500">Custo Unitário:</span>
                            <span className="font-medium text-slate-900">{comp.cost.toLocaleString('pt-PT', {minimumFractionDigits: 2})} €</span>
                        </div>
                    )}
                    
                    {/* Total Cost Display */}
                    <div className="flex justify-between text-sm border-b border-slate-100 pb-2 bg-slate-50 px-2 -mx-2 rounded">
                        <span className="text-slate-600 font-semibold">Total:</span>
                        <span className="font-bold text-gotec-primary">{(comp.totalCost || 0).toLocaleString('pt-PT', {minimumFractionDigits: 2})} €</span>
                    </div>
                    
                    <div className="mt-4 bg-slate-50 p-3 rounded text-xs text-slate-600">
                    <p className="font-bold text-slate-400 uppercase mb-1 text-[10px]">Especificações (Resumo)</p>
                    <ul className="list-disc list-inside space-y-1">
                        {comp.specs.slice(0, 3).map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                    </div>
                    
                    {/* View Details Button */}
                    <button 
                        onClick={() => setSelectedComponent(comp)}
                        className="mt-4 w-full flex items-center justify-center gap-2 text-sm text-gotec-primary border border-slate-200 rounded-lg py-2 hover:bg-slate-50 transition-colors font-medium"
                    >
                        <Eye size={16} /> Ver Mais Detalhes
                    </button>
                </div>
                </div>

                <div className="bg-slate-50 p-4 border-t border-slate-100 text-xs text-slate-500 flex items-start justify-between">
                <div className="flex items-start">
                    <Info size={14} className="mr-2 mt-0.5 flex-shrink-0 text-slate-400" />
                    <span><strong>Instalação:</strong> {comp.install}</span>
                </div>
                </div>
            </div>
            );
            })}
        </div>
      )}

      {/* Component Details Modal */}
      {selectedComponent && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto relative flex flex-col">
             
             {/* Modal Header */}
             <div className="flex justify-between items-start p-6 border-b border-slate-100 sticky top-0 bg-white z-10">
                <div>
                  <h3 className="text-2xl font-bold text-slate-800">{selectedComponent.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600">{selectedComponent.ref}</span>
                    <span className="text-slate-300">|</span>
                    <span className="text-sm text-slate-500">{selectedComponent.category}</span>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedComponent(null)} 
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
             </div>

             {/* Modal Body */}
             <div className="p-6 space-y-8">
                {/* Main Stats Row */}
                <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-1/3 bg-slate-100 rounded-lg h-48 overflow-hidden shadow-inner">
                       <img 
                         src={`https://picsum.photos/seed/${selectedComponent.ref}/600/600`} 
                         className="w-full h-full object-cover" 
                         alt={selectedComponent.name}
                       />
                    </div>
                    <div className="flex-1 grid grid-cols-2 gap-4 h-full">
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                            <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Estratégia</span>
                            <span className={`text-lg font-bold ${selectedComponent.strategy.includes('Fabrico') ? 'text-indigo-600' : 'text-amber-600'}`}>
                                {selectedComponent.strategy}
                            </span>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                            <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Criticidade</span>
                            <span className="text-lg font-bold text-slate-800">{selectedComponent.criticality}</span>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                            <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Quantidade</span>
                            <span className="text-lg font-bold text-slate-800">{selectedComponent.qty} Un.</span>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                            <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Valor Total</span>
                            <span className="text-lg font-bold text-gotec-primary">
                               {(selectedComponent.totalCost || 0).toLocaleString('pt-PT')} €
                            </span>
                        </div>
                    </div>
                </div>

                {/* Specs Section */}
                <div>
                   <h4 className="flex items-center text-lg font-bold text-slate-800 mb-3 pb-2 border-b border-slate-100">
                       <FileText size={20} className="mr-2 text-gotec-accent"/> Especificações Técnicas Completas
                   </h4>
                   <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                       <ul className="grid md:grid-cols-2 gap-x-8 gap-y-3">
                          {selectedComponent.specs.map((spec, i) => (
                            <li key={i} className="flex items-start text-sm text-slate-700">
                                <span className="w-2 h-2 rounded-full bg-gotec-accent mt-1.5 mr-3 flex-shrink-0"></span>
                                {spec}
                            </li>
                          ))}
                       </ul>
                   </div>
                </div>

                {/* Variants Section */}
                {selectedComponent.variants && (
                    <div>
                        <h4 className="flex items-center text-lg font-bold text-slate-800 mb-3 pb-2 border-b border-slate-100">
                            <Factory size={20} className="mr-2 text-gotec-accent"/> Variantes & Modelos
                        </h4>
                        <div className="bg-indigo-50/50 p-5 rounded-xl border border-indigo-100 text-slate-700">
                            <p className="leading-relaxed">{selectedComponent.variants}</p>
                        </div>
                    </div>
                )}
                
                {/* Installation Section */}
                <div>
                     <h4 className="flex items-center text-lg font-bold text-slate-800 mb-3 pb-2 border-b border-slate-100">
                         <Info size={20} className="mr-2 text-gotec-accent"/> Detalhes de Instalação
                     </h4>
                     <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-lg border border-slate-100">
                        {selectedComponent.install}. Verifique os desenhos técnicos de montagem para tolerâncias de aperto.
                     </p>
                </div>
             </div>
             
             {/* Modal Footer */}
             <div className="p-6 border-t border-slate-100 bg-slate-50 rounded-b-xl flex justify-between items-center">
                 <div className="text-xs text-slate-400">
                    ID: {PROJECT_DATA.meta.id} | Componente Certificado
                 </div>
                 <div className="flex gap-3">
                     <button 
                       onClick={() => handlePrint(selectedComponent)}
                       className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm font-medium hover:bg-slate-50 hover:border-slate-400 transition-all text-slate-700 shadow-sm"
                     >
                        <FileText size={16} /> Imprimir Ficha
                     </button>
                     <button 
                       onClick={() => setSelectedComponent(null)}
                       className="px-6 py-2.5 bg-gotec-primary text-white rounded-lg text-sm font-bold hover:bg-slate-800 shadow-lg shadow-slate-300/50 transition-all"
                     >
                        Fechar
                     </button>
                 </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Catalog;