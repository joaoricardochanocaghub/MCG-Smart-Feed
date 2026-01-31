import React, { useState } from 'react';
import { 
  Check, Settings, Factory, Ruler, 
  Layers, ScanBarcode, Anchor, Maximize, Wind, Cpu, ShieldCheck, Calculator, Wallet, RefreshCw, BarChart3, TrendingUp, TrendingDown, FileText, ArrowDown
} from 'lucide-react';
import { PROPOSAL_DATA } from './constants';
import TechnicalSheets from './components/TechnicalSheets';

type Tab = 'paletes' | 'bases' | 'fixacao' | 'limites' | 'investment' | 'fichas';
type BudgetSubTab = 'summary' | 'original' | 'sim1' | 'sim2';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('paletes');
  const [budgetSubTab, setBudgetSubTab] = useState<BudgetSubTab>('summary');
  const [showModal, setShowModal] = useState(false);
  
  // State for Editable Budget 1 (Deep copy init)
  const [editableBom, setEditableBom] = useState(PROPOSAL_DATA.bom.map(item => ({...item})));

  // State for Editable Budget 2 (Orçamento 3 - Deep copy init)
  const [editableBom2, setEditableBom2] = useState(PROPOSAL_DATA.bom.map(item => ({...item})));

  const totalInvestment = PROPOSAL_DATA.investment.reduce((acc, curr) => acc + curr.value, 0);
  
  // Totals Calculation
  const totalOrcamentoCalculado = editableBom.reduce((acc, item) => acc + (item.qty * item.unit), 0);
  const totalOrcamentoCalculado2 = editableBom2.reduce((acc, item) => acc + (item.qty * item.unit), 0);

  // Calculate Differences
  const diff1 = totalOrcamentoCalculado - totalInvestment;
  const diff2 = totalOrcamentoCalculado2 - totalInvestment;

  // Handler for Budget 1
  const handleBomChange = (index: number, field: 'qty' | 'unit', value: string) => {
    const numValue = parseFloat(value) || 0;
    const newBom = [...editableBom];
    
    if (field === 'qty') newBom[index].qty = numValue;
    if (field === 'unit') newBom[index].unit = numValue;
    
    // Auto-update line total for display consistency
    newBom[index].total = newBom[index].qty * newBom[index].unit;
    
    setEditableBom(newBom);
  };

  // Handler for Budget 2 (Orçamento 3)
  const handleBomChange2 = (index: number, field: 'qty' | 'unit', value: string) => {
    const numValue = parseFloat(value) || 0;
    const newBom = [...editableBom2];
    
    if (field === 'qty') newBom[index].qty = numValue;
    if (field === 'unit') newBom[index].unit = numValue;
    
    // Auto-update line total for display consistency
    newBom[index].total = newBom[index].qty * newBom[index].unit;
    
    setEditableBom2(newBom);
  };

  // Function to reset budgets to original GOTEC values
  const resetToOriginal = (budgetNum: 1 | 2) => {
    if(window.confirm("Pretende repor as quantidades e valores originais do Orçamento Go.Tec? Todas as alterações neste simulador serão perdidas.")) {
        const freshCopy = PROPOSAL_DATA.bom.map(item => ({...item}));
        if (budgetNum === 1) setEditableBom(freshCopy);
        else setEditableBom2(freshCopy);
    }
  };

  const handleOpenFichas = () => {
    setActiveTab('fichas');
    setTimeout(() => {
        document.getElementById('technical-details')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="font-sans text-slate-800 bg-gotec-base">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
                <div className="flex-shrink-0 flex items-center gap-2">
                    <span className="text-2xl font-bold text-gotec-primary tracking-tight">GOTEC</span>
                    <span className="hidden sm:block text-xs uppercase tracking-wider text-slate-400 border-l border-slate-300 pl-2 ml-2">Norma Técnica HIREVPPS19</span>
                </div>
                <div className="hidden lg:flex space-x-6">
                    <button onClick={() => setActiveTab('paletes')} className={`text-sm font-medium transition-colors ${activeTab === 'paletes' ? 'text-gotec-accent' : 'text-slate-600 hover:text-gotec-accent'}`}>Paletes</button>
                    <button onClick={() => setActiveTab('bases')} className={`text-sm font-medium transition-colors ${activeTab === 'bases' ? 'text-gotec-accent' : 'text-slate-600 hover:text-gotec-accent'}`}>Zero-Point</button>
                    <button onClick={() => setActiveTab('fixacao')} className={`text-sm font-medium transition-colors ${activeTab === 'fixacao' ? 'text-gotec-accent' : 'text-slate-600 hover:text-gotec-accent'}`}>Fixação</button>
                    <button onClick={() => setActiveTab('limites')} className={`text-sm font-medium transition-colors ${activeTab === 'limites' ? 'text-gotec-accent' : 'text-slate-600 hover:text-gotec-accent'}`}>Rastreio</button>
                    <button onClick={() => setActiveTab('investment')} className={`text-sm font-medium transition-colors ${activeTab === 'investment' ? 'text-gotec-accent' : 'text-slate-600 hover:text-gotec-accent'}`}>5. Orçamentos</button>
                </div>
                <div>
                    <button 
                      onClick={() => setShowModal(true)}
                      className="bg-gotec-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200/50"
                    >
                        Validar Norma
                    </button>
                </div>
            </div>
        </div>
      </nav>

      <main className="pt-20 pb-12">
        
        {/* Hero Section */}
        <section id="overview" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center max-w-5xl mx-auto animate-fade-in">
                <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide mb-6">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                    Projeto HIREVPPS19
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-gotec-primary tracking-tight mb-6 leading-tight">
                    Smart Feed Systems: <br/><span className="text-gotec-accent">Normas Técnicas de Paletes e Fixação</span>
                </h1>
                <p className="text-lg text-slate-500 mb-8 leading-relaxed max-w-3xl mx-auto">
                    Padronização modular e automação total. Uniformização das lógicas de aperto entre máquinas (CNC e CMM) utilizando tecnologia "Ponto-Zero".
                </p>

                {/* Call to Action for Fichas Técnicas */}
                <div className="flex justify-center mb-12">
                    <button 
                        onClick={handleOpenFichas}
                        className="group relative inline-flex items-center justify-center px-8 py-3 font-bold text-white transition-all duration-200 bg-gotec-accent font-lg rounded-full shadow-lg hover:bg-blue-600 hover:shadow-blue-500/30 hover:-translate-y-1 focus:outline-none ring-offset-2 focus:ring-2 ring-blue-400"
                    >
                        <FileText className="mr-2 h-5 w-5" />
                        <span>Consultar Fichas Técnicas</span>
                        <ArrowDown className="ml-2 h-4 w-4 animate-bounce mt-1" />
                    </button>
                </div>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-blue-300 transition-colors">
                        <div className="flex items-center gap-2 mb-2">
                            <Layers size={18} className="text-gotec-accent"/>
                            <div className="text-xs text-slate-400 uppercase font-bold">Standard</div>
                        </div>
                        <div className="font-bold text-gotec-primary text-lg">320x320 mm</div>
                        <div className="text-xs text-slate-500">Pitch 200mm</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-blue-300 transition-colors">
                        <div className="flex items-center gap-2 mb-2">
                            <Anchor size={18} className="text-gotec-accent"/>
                            <div className="text-xs text-slate-400 uppercase font-bold">Carga Max</div>
                        </div>
                        <div className="font-bold text-gotec-primary text-lg">300 Kg</div>
                        <div className="text-xs text-slate-500">Palete + Fixação + Peça</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-blue-300 transition-colors">
                        <div className="flex items-center gap-2 mb-2">
                            <ShieldCheck size={18} className="text-gotec-accent"/>
                            <div className="text-xs text-slate-400 uppercase font-bold">Precisão</div>
                        </div>
                        <div className="font-bold text-gotec-primary text-lg">&lt; 0.005 mm</div>
                        <div className="text-xs text-slate-500">Repetibilidade Zero-Point</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-blue-300 transition-colors">
                        <div className="flex items-center gap-2 mb-2">
                            <ScanBarcode size={18} className="text-gotec-accent"/>
                            <div className="text-xs text-slate-400 uppercase font-bold">Smart</div>
                        </div>
                        <div className="font-bold text-gotec-primary text-lg">RFID ID</div>
                        <div className="text-xs text-slate-500">Rastreio de JOB</div>
                    </div>
                </div>
            </div>
        </section>

        {/* Technical Content Area */}
        <section id="technical-details" className="bg-white py-8 border-y border-slate-200 min-h-[600px]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Tabs Header */}
                <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-200 overflow-x-auto">
                    <button onClick={() => setActiveTab('paletes')} className={`whitespace-nowrap px-6 py-3 text-sm font-medium border-b-2 focus:outline-none transition-colors ${activeTab === 'paletes' ? 'border-gotec-accent text-gotec-accent' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>1. Paletes de Transferência</button>
                    <button onClick={() => setActiveTab('bases')} className={`whitespace-nowrap px-6 py-3 text-sm font-medium border-b-2 focus:outline-none transition-colors ${activeTab === 'bases' ? 'border-gotec-accent text-gotec-accent' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>2. Sistemas Zero-Point</button>
                    <button onClick={() => setActiveTab('fixacao')} className={`whitespace-nowrap px-6 py-3 text-sm font-medium border-b-2 focus:outline-none transition-colors ${activeTab === 'fixacao' ? 'border-gotec-accent text-gotec-accent' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>3. Ligação e Aperto</button>
                    <button onClick={() => setActiveTab('limites')} className={`whitespace-nowrap px-6 py-3 text-sm font-medium border-b-2 focus:outline-none transition-colors ${activeTab === 'limites' ? 'border-gotec-accent text-gotec-accent' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>4. Rastreio & Limites</button>
                    <button onClick={() => setActiveTab('investment')} className={`whitespace-nowrap px-6 py-3 text-sm font-medium border-b-2 focus:outline-none transition-colors ${activeTab === 'investment' ? 'border-gotec-accent text-gotec-accent' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>5. Orçamentos & Comparativo</button>
                    <button onClick={() => setActiveTab('fichas')} className={`whitespace-nowrap px-6 py-3 text-sm font-medium border-b-2 focus:outline-none transition-colors ${activeTab === 'fichas' ? 'border-gotec-accent text-gotec-accent' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>6. Fichas Técnicas</button>
                </div>

                {/* TAB 1: PALETES */}
                {activeTab === 'paletes' && (
                    <div className="animate-fade-in grid md:grid-cols-2 gap-12">
                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-gotec-primary flex items-center">
                                <Layers className="mr-2 text-gotec-accent" /> Especificações da Palete
                            </h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                A palete é o elemento estrutural móvel onde as peças ou tornos são fixados. O sistema padronizado permite a troca rápida entre centros de maquinação.
                            </p>
                            
                            <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 space-y-4">
                                <div className="flex justify-between border-b border-slate-200 pb-2">
                                    <span className="text-sm font-medium text-slate-500">Dimensões</span>
                                    <span className="text-sm font-bold text-slate-800">320 x 320 mm</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-200 pb-2">
                                    <span className="text-sm font-medium text-slate-500">Espessura</span>
                                    <span className="text-sm font-bold text-slate-800">48 mm - 50 mm</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-200 pb-2">
                                    <span className="text-sm font-medium text-slate-500">Material</span>
                                    <span className="text-sm font-bold text-slate-800 text-right">Aço (C45/42CrMo4) ou<br/>Alumínio Aero (7075)</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-200 pb-2">
                                    <span className="text-sm font-medium text-slate-500">Acabamento</span>
                                    <span className="text-sm font-bold text-slate-800 text-right">Anodização dura / Oxidação negra</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-gotec-primary flex items-center">
                                <Ruler className="mr-2 text-gotec-accent" /> Interfaces e Tolerâncias
                            </h3>
                            <ul className="space-y-4">
                                <li className="bg-white border-l-4 border-gotec-accent p-4 shadow-sm rounded-r-lg">
                                    <h4 className="font-bold text-slate-800 text-sm">Interface Inferior</h4>
                                    <p className="text-xs text-slate-500 mt-1">
                                        Furação para 4 pinos de tração (spigots) com distância entre centros (Pitch) de <strong>200 mm ± 0,01 mm</strong>.
                                    </p>
                                </li>
                                <li className="bg-white border-l-4 border-gotec-accent p-4 shadow-sm rounded-r-lg">
                                    <h4 className="font-bold text-slate-800 text-sm">Interface Superior</h4>
                                    <p className="text-xs text-slate-500 mt-1">
                                        Superfície com grelha de furação multifunções (roscas M10/M12 + furos calibrados H7) ou rasgos em T.
                                    </p>
                                </li>
                                <li className="bg-white border-l-4 border-gotec-accent p-4 shadow-sm rounded-r-lg">
                                    <h4 className="font-bold text-slate-800 text-sm">Precisão de Superfície</h4>
                                    <p className="text-xs text-slate-500 mt-1">
                                        Superfície inferior retificada com rugosidade <strong>Ra &lt; 0,8</strong> e planicidade <strong>&lt; 0,01 mm</strong> para assento hermético.
                                    </p>
                                </li>
                                 <li className="bg-white border-l-4 border-blue-400 p-4 shadow-sm rounded-r-lg">
                                    <h4 className="font-bold text-slate-800 text-sm">Automação</h4>
                                    <p className="text-xs text-slate-500 mt-1">
                                        Furação preparada para montagem de Interface de Pega (Gripper Link) para o robot.
                                    </p>
                                </li>
                            </ul>
                        </div>
                    </div>
                )}

                {/* TAB 2: ZERO POINT */}
                {activeTab === 'bases' && (
                    <div className="animate-fade-in space-y-8">
                        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                             <h3 className="text-lg font-bold text-gotec-primary mb-2">Conceito Zero-Point</h3>
                             <p className="text-sm text-slate-700">
                                O sistema de fixação à mesa divide-se em duas categorias para otimizar custos sem perder compatibilidade.
                                Ambas as bases aceitam a mesma palete standard 320x320 com Pitch 200mm.
                             </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Type A */}
                            <div className="border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start mb-4">
                                    <h4 className="text-xl font-bold text-gotec-primary">Tipo A: Base Pneumática</h4>
                                    <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded font-bold">5 Eixos / Automação</span>
                                </div>
                                <ul className="space-y-3 text-sm text-slate-600">
                                    <li className="flex items-start"><Wind size={16} className="mr-2 mt-1 text-slate-400"/> <strong>Acionamento:</strong> Abertura pneumática (6-8 bar), fecho mecânico por molas.</li>
                                    <li className="flex items-start"><Anchor size={16} className="mr-2 mt-1 text-slate-400"/> <strong>Força:</strong> Retenção mínima > 40 kN.</li>
                                    <li className="flex items-start"><Check size={16} className="mr-2 mt-1 text-slate-400"/> <strong>Precisão:</strong> Repetibilidade &lt; 0,005 mm.</li>
                                </ul>
                                <div className="mt-6 bg-slate-50 p-3 rounded text-xs">
                                    <strong className="block mb-1 text-slate-700">Funcionalidades Inteligentes:</strong>
                                    <ul className="list-disc list-inside text-slate-500">
                                        <li>"Air Dock": Limpeza de aparas por sopro de ar.</li>
                                        <li>Seat Check: Sensores de validação de assentamento.</li>
                                    </ul>
                                </div>
                            </div>

                            {/* Type B */}
                            <div className="border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start mb-4">
                                    <h4 className="text-xl font-bold text-gotec-primary">Tipo B: Base Manual</h4>
                                    <span className="bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded font-bold">3 Eixos / Preparação</span>
                                </div>
                                <ul className="space-y-3 text-sm text-slate-600">
                                    <li className="flex items-start"><Factory size={16} className="mr-2 mt-1 text-slate-400"/> <strong>Compatibilidade:</strong> Total com paletes 320x320 / Pitch 200mm.</li>
                                    <li className="flex items-start"><Settings size={16} className="mr-2 mt-1 text-slate-400"/> <strong>Funcionamento:</strong> Estático / Manual.</li>
                                    <li className="flex items-start"><Wind size={16} className="mr-2 mt-1 text-slate-400"/> <strong>Desbloqueio:</strong> Pistola de ar externa.</li>
                                </ul>
                                <div className="mt-6 bg-amber-50 p-3 rounded text-xs border border-amber-100">
                                    <strong className="block mb-1 text-amber-800">Vantagem Económica:</strong>
                                    <p className="text-amber-700">
                                        Sem necessidade de tubagem de ar permanente na mesa. Otimizada para custo em máquinas sem automação robótica direta.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* TAB 3: FIXAÇÃO */}
                {activeTab === 'fixacao' && (
                    <div className="animate-fade-in grid md:grid-cols-2 gap-12">
                         <div>
                            <h3 className="text-lg font-bold text-gotec-primary mb-4 flex items-center">
                                <Anchor className="mr-2 text-gotec-accent"/> Pinos de Tração (Pull Studs)
                            </h3>
                            <p className="text-sm text-slate-600 mb-4">
                                Elementos montados sob a palete que conectam à base Zero-Point. Configuração obrigatória em <strong>Kit de 4</strong> para garantir isostatismo.
                            </p>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-white border border-slate-200 p-4 rounded-lg text-center">
                                    <div className="text-2xl font-bold text-gotec-accent">1x</div>
                                    <div className="text-sm font-bold text-slate-700">Pino "Zero"</div>
                                    <div className="text-xs text-slate-500">Referência XY</div>
                                </div>
                                <div className="bg-white border border-slate-200 p-4 rounded-lg text-center">
                                    <div className="text-2xl font-bold text-gotec-accent">1x</div>
                                    <div className="text-sm font-bold text-slate-700">Pino "Espada"</div>
                                    <div className="text-xs text-slate-500">Compensação Eixo</div>
                                </div>
                                <div className="bg-white border border-slate-200 p-4 rounded-lg text-center col-span-2">
                                    <div className="text-2xl font-bold text-gotec-accent">2x</div>
                                    <div className="text-sm font-bold text-slate-700">Pinos de Fixação</div>
                                    <div className="text-xs text-slate-500">Apenas Tração Z</div>
                                </div>
                            </div>
                            <div className="mt-4 text-center text-xs font-mono bg-slate-100 py-2 rounded">
                                Padrão MTS (Pitch 200mm)
                            </div>
                         </div>

                         <div className="space-y-6">
                            <h3 className="text-lg font-bold text-gotec-primary mb-2 flex items-center">
                                <Settings className="mr-2 text-gotec-accent"/> Sistemas de Aperto (Prensas)
                            </h3>
                            
                            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                                <h4 className="font-bold text-slate-800 text-sm mb-2">Prensas Auto-centrantes (5 Eixos)</h4>
                                <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside">
                                    <li>Projetadas para acessibilidade em 5 faces.</li>
                                    <li>Força de aperto superior a <strong>14 kN</strong>.</li>
                                    <li>Abertura mínima de <strong>120 mm</strong>.</li>
                                    <li>Base elevada para evitar colisão do fuso.</li>
                                </ul>
                            </div>

                            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                                <h4 className="font-bold text-slate-800 text-sm mb-2">Torres de Fixação (Tombstones)</h4>
                                <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside">
                                    <li>Estruturas verticais (pirâmides) para máquinas de 3/4 eixos.</li>
                                    <li>Permitem fixações múltiplas.</li>
                                    <li>Base compatível com Zero Point.</li>
                                </ul>
                            </div>
                         </div>
                    </div>
                )}

                {/* TAB 4: LIMITES & RASTREIO */}
                {activeTab === 'limites' && (
                    <div className="animate-fade-in space-y-8">
                         <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
                                <h3 className="text-lg font-bold text-gotec-primary mb-4 flex items-center">
                                    <ScanBarcode className="mr-2 text-gotec-accent" /> Rastreabilidade RFID
                                </h3>
                                <p className="text-sm text-slate-600 mb-4">
                                    Cada palete deve possuir um identificador RFID único para total controlo do fluxo produtivo.
                                </p>
                                <ul className="space-y-3">
                                    <li className="flex items-center text-sm p-2 bg-slate-50 rounded">
                                        <Cpu size={16} className="mr-3 text-blue-500"/>
                                        <span>Carregamento de informação do <strong>JOB</strong>.</span>
                                    </li>
                                    <li className="flex items-center text-sm p-2 bg-slate-50 rounded">
                                        <Check size={16} className="mr-3 text-blue-500"/>
                                        <span>Distinção de setups (Tipo A, B, C) conforme aperto.</span>
                                    </li>
                                    <li className="flex items-center text-sm p-2 bg-slate-50 rounded">
                                        <Layers size={16} className="mr-3 text-blue-500"/>
                                        <span>Rastreabilidade desde o início do processo.</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
                                <h3 className="text-lg font-bold text-gotec-primary mb-4 flex items-center">
                                    <Maximize className="mr-2 text-gotec-accent" /> Limites Dimensionais
                                </h3>
                                <p className="text-sm text-slate-600 mb-6">
                                    Para garantir a operabilidade e segurança no sistema automatizado.
                                </p>
                                
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                                        <span className="text-sm text-slate-500">Máx. Peça a Processar</span>
                                        <span className="text-lg font-bold text-gotec-primary">400 x 400 x 200 mm</span>
                                    </div>
                                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                                        <span className="text-sm text-slate-500">Máx. Conjunto Completo</span>
                                        <span className="text-lg font-bold text-gotec-primary">400 x 400 x 300 mm</span>
                                    </div>
                                    <p className="text-xs text-slate-400 mt-2 italic">
                                        *Conjunto = Palete + Sistema de Aperto + Peça.
                                    </p>
                                </div>
                            </div>
                         </div>
                    </div>
                )}

                {/* TAB 5: COMBINED INVESTMENT & BUDGETS */}
                {activeTab === 'investment' && (
                    <div className="animate-fade-in space-y-6">
                         
                         {/* Internal Sub-Nav */}
                         <div className="flex flex-col md:flex-row justify-between items-center bg-slate-100 p-1.5 rounded-lg mb-6 gap-2">
                             <div className="flex gap-2 w-full md:w-auto">
                                <button 
                                    onClick={() => setBudgetSubTab('summary')}
                                    className={`flex-1 md:flex-none px-4 py-2 text-sm font-medium rounded-md transition-all ${budgetSubTab === 'summary' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200'}`}
                                >
                                    <BarChart3 size={16} className="inline mr-2" />
                                    Resumo Comparativo
                                </button>
                                <button 
                                    onClick={() => setBudgetSubTab('original')}
                                    className={`flex-1 md:flex-none px-4 py-2 text-sm font-medium rounded-md transition-all ${budgetSubTab === 'original' ? 'bg-white text-gotec-primary shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200'}`}
                                >
                                    <FileText size={16} className="inline mr-2" />
                                    Original
                                </button>
                            </div>
                            <div className="flex gap-2 w-full md:w-auto">
                                <button 
                                    onClick={() => setBudgetSubTab('sim1')}
                                    className={`flex-1 md:flex-none px-4 py-2 text-sm font-medium rounded-md transition-all ${budgetSubTab === 'sim1' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:text-indigo-700 hover:bg-indigo-50'}`}
                                >
                                    <Calculator size={16} className="inline mr-2" />
                                    Simulador A
                                </button>
                                <button 
                                    onClick={() => setBudgetSubTab('sim2')}
                                    className={`flex-1 md:flex-none px-4 py-2 text-sm font-medium rounded-md transition-all ${budgetSubTab === 'sim2' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-500 hover:text-emerald-700 hover:bg-emerald-50'}`}
                                >
                                    <Wallet size={16} className="inline mr-2" />
                                    Simulador B
                                </button>
                            </div>
                         </div>

                         {/* View: SUMMARY COMPARISON */}
                         {budgetSubTab === 'summary' && (
                             <div className="animate-fade-in space-y-6">
                                {/* Comparison Cards */}
                                <div className="grid md:grid-cols-3 gap-6">
                                    {/* Original Card */}
                                    <div className="bg-slate-800 text-white p-6 rounded-xl shadow-md">
                                        <div className="text-slate-400 text-xs font-bold uppercase mb-2">Orçamento Base (Go.Tec)</div>
                                        <div className="text-3xl font-bold">{totalInvestment.toLocaleString('pt-PT', {minimumFractionDigits: 0})} €</div>
                                        <div className="mt-4 text-xs text-slate-400 bg-slate-700/50 p-2 rounded inline-block">
                                            Referência HIREVPPS19
                                        </div>
                                    </div>

                                    {/* Sim 1 Card */}
                                    <div className="bg-white border-2 border-indigo-100 p-6 rounded-xl shadow-sm relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-2 opacity-10">
                                            <Calculator size={64} className="text-indigo-600" />
                                        </div>
                                        <div className="text-indigo-600 text-xs font-bold uppercase mb-2">Simulador A (Orç. 2)</div>
                                        <div className="text-3xl font-bold text-indigo-900">{totalOrcamentoCalculado.toLocaleString('pt-PT', {minimumFractionDigits: 0})} €</div>
                                        <div className={`mt-4 flex items-center text-sm font-bold ${diff1 > 0 ? 'text-rose-500' : 'text-emerald-600'}`}>
                                            {diff1 > 0 ? <TrendingUp size={16} className="mr-1"/> : <TrendingDown size={16} className="mr-1"/>}
                                            {diff1 > 0 ? '+' : ''}{diff1.toLocaleString('pt-PT', {maximumFractionDigits: 0})} €
                                            <span className="text-slate-400 font-normal ml-1 text-xs">vs Original</span>
                                        </div>
                                    </div>

                                    {/* Sim 2 Card */}
                                    <div className="bg-white border-2 border-emerald-100 p-6 rounded-xl shadow-sm relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-2 opacity-10">
                                            <Wallet size={64} className="text-emerald-600" />
                                        </div>
                                        <div className="text-emerald-600 text-xs font-bold uppercase mb-2">Simulador B (Orç. 3)</div>
                                        <div className="text-3xl font-bold text-emerald-900">{totalOrcamentoCalculado2.toLocaleString('pt-PT', {minimumFractionDigits: 0})} €</div>
                                        <div className={`mt-4 flex items-center text-sm font-bold ${diff2 > 0 ? 'text-rose-500' : 'text-emerald-600'}`}>
                                            {diff2 > 0 ? <TrendingUp size={16} className="mr-1"/> : <TrendingDown size={16} className="mr-1"/>}
                                            {diff2 > 0 ? '+' : ''}{diff2.toLocaleString('pt-PT', {maximumFractionDigits: 0})} €
                                            <span className="text-slate-400 font-normal ml-1 text-xs">vs Original</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Macro Category Table (Original) */}
                                <div className="w-full mt-8">
                                     <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Detalle Financeiro (Base Original)</h3>
                                     <div className="overflow-x-auto rounded-xl border border-slate-200">
                                        <table className="w-full text-sm text-left">
                                            <thead className="bg-slate-50 text-xs uppercase text-slate-700">
                                                <tr>
                                                    <th className="px-6 py-3">Macro-Categoria</th>
                                                    <th className="px-6 py-3 text-right">Valor (€)</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100 bg-white">
                                                {PROPOSAL_DATA.investment.map((item, idx) => (
                                                  <tr key={idx}>
                                                    <td className="px-6 py-4 font-medium text-slate-700">{item.category}</td>
                                                    <td className="px-6 py-4 text-right">{item.value.toLocaleString('pt-PT', {minimumFractionDigits: 2})} €</td>
                                                  </tr>
                                                ))}
                                                <tr className="bg-slate-100 font-bold">
                                                    <td className="px-6 py-4">TOTAL</td>
                                                    <td className="px-6 py-4 text-right">
                                                      {totalInvestment.toLocaleString('pt-PT', {minimumFractionDigits: 2})} €
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                     </div>
                                 </div>
                             </div>
                         )}

                         {/* View: ORIGINAL BOM */}
                         {budgetSubTab === 'original' && (
                            <div className="animate-fade-in bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                                    <div>
                                        <h3 className="text-lg font-bold text-gotec-primary">Orçamento Go.Tec! (Original)</h3>
                                        <p className="text-sm text-slate-500">Listagem imutável conforme proposta oficial.</p>
                                    </div>
                                    <div className="text-xl font-bold text-slate-700">{totalInvestment.toLocaleString('pt-PT')} €</div>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left">
                                        <thead className="text-xs text-slate-700 uppercase bg-slate-100">
                                            <tr>
                                                <th className="px-6 py-3">Descrição</th>
                                                <th className="px-6 py-3 text-right">Qtd.</th>
                                                <th className="px-6 py-3 text-right">P. Unit (€)</th>
                                                <th className="px-6 py-3 text-right">Total (€)</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {PROPOSAL_DATA.bom.map((item, index, arr) => {
                                              const showHeader = index === 0 || item.group !== arr[index-1].group;
                                              return (
                                                <React.Fragment key={index}>
                                                  {showHeader && (
                                                    <tr className="bg-slate-50 font-bold text-xs border-y border-slate-200">
                                                      <td colSpan={4} className="px-6 py-2 text-slate-500">{item.group}</td>
                                                    </tr>
                                                  )}
                                                  <tr className={item.highlight ? 'bg-blue-50' : ''}>
                                                    <td className={`px-6 py-3 ${item.highlight ? 'font-medium text-blue-900' : ''}`}>{item.desc}</td>
                                                    <td className={`px-6 py-3 text-right ${item.highlight ? 'font-bold' : ''}`}>{item.qty}</td>
                                                    <td className="px-6 py-3 text-right">{item.unit.toLocaleString('pt-PT', {minimumFractionDigits: 2})}</td>
                                                    <td className={`px-6 py-3 text-right ${item.highlight ? 'font-bold' : ''}`}>{item.total.toLocaleString('pt-PT', {minimumFractionDigits: 2})}</td>
                                                  </tr>
                                                </React.Fragment>
                                              );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                         )}

                        {/* View: SIMULATOR 1 */}
                        {budgetSubTab === 'sim1' && (
                             <div className="animate-fade-in bg-white rounded-xl border border-indigo-200 overflow-hidden shadow-lg shadow-indigo-100/50">
                                <div className="p-6 border-b border-indigo-100 bg-indigo-50/30 flex flex-col md:flex-row justify-between items-center gap-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-indigo-900 flex items-center gap-2">
                                          <Calculator size={20} className="text-indigo-600"/> 
                                          Simulador A (Orçamento 2)
                                        </h3>
                                        <p className="text-sm text-indigo-600/80">Edite quantidades e preços para recalcular.</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <button 
                                            onClick={() => resetToOriginal(1)}
                                            className="flex items-center gap-2 text-xs bg-indigo-100 text-indigo-700 px-3 py-2 rounded-lg hover:bg-indigo-200 transition-colors font-medium border border-indigo-200"
                                        >
                                            <RefreshCw size={14} /> Repor Original
                                        </button>
                                        <div className="text-right bg-white px-4 py-2 rounded-lg border border-indigo-100 shadow-sm">
                                            <div className="text-xs text-slate-400 uppercase font-bold">Total Simulado</div>
                                            <div className="text-2xl font-bold text-indigo-600">{totalOrcamentoCalculado.toLocaleString('pt-PT', {minimumFractionDigits: 2})} €</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left">
                                        <thead className="text-xs text-indigo-900 uppercase bg-indigo-50/50 border-b border-indigo-100">
                                            <tr>
                                                <th className="px-6 py-3 w-[50%]">Descrição</th>
                                                <th className="px-6 py-3 text-right w-[15%]">Qtd.</th>
                                                <th className="px-6 py-3 text-right w-[15%]">P. Unit (€)</th>
                                                <th className="px-6 py-3 text-right w-[20%]">Total (€)</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {editableBom.map((item, index, arr) => {
                                              const showHeader = index === 0 || item.group !== arr[index-1].group;
                                              return (
                                                <React.Fragment key={index}>
                                                  {showHeader && (
                                                    <tr className="bg-slate-50 font-bold text-xs border-y border-slate-200">
                                                      <td colSpan={4} className="px-6 py-2 text-slate-500">{item.group}</td>
                                                    </tr>
                                                  )}
                                                  <tr className="hover:bg-slate-50 transition-colors group">
                                                    <td className="px-6 py-3 font-medium text-slate-700">{item.desc}</td>
                                                    <td className="px-6 py-3 text-right">
                                                        <input 
                                                            type="number" 
                                                            min="0"
                                                            className="w-20 p-1 text-right border border-slate-200 rounded focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all font-mono text-slate-700"
                                                            value={item.qty}
                                                            onChange={(e) => handleBomChange(index, 'qty', e.target.value)}
                                                        />
                                                    </td>
                                                    <td className="px-6 py-3 text-right">
                                                        <input 
                                                            type="number" 
                                                            min="0"
                                                            step="0.01"
                                                            className="w-24 p-1 text-right border border-slate-200 rounded focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all font-mono text-slate-700"
                                                            value={item.unit}
                                                            onChange={(e) => handleBomChange(index, 'unit', e.target.value)}
                                                        />
                                                    </td>
                                                    <td className="px-6 py-3 text-right font-bold text-slate-700 group-hover:text-indigo-600 transition-colors">
                                                        {(item.qty * item.unit).toLocaleString('pt-PT', {minimumFractionDigits: 2})}
                                                    </td>
                                                  </tr>
                                                </React.Fragment>
                                              );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* View: SIMULATOR 2 */}
                        {budgetSubTab === 'sim2' && (
                            <div className="animate-fade-in bg-white rounded-xl border border-emerald-200 overflow-hidden shadow-lg shadow-emerald-100/50">
                                <div className="p-6 border-b border-emerald-100 bg-emerald-50/30 flex flex-col md:flex-row justify-between items-center gap-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-emerald-900 flex items-center gap-2">
                                          <Wallet size={20} className="text-emerald-600"/> 
                                          Simulador B (Orçamento 3)
                                        </h3>
                                        <p className="text-sm text-emerald-600/80">Cenário alternativo independente.</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <button 
                                            onClick={() => resetToOriginal(2)}
                                            className="flex items-center gap-2 text-xs bg-emerald-100 text-emerald-700 px-3 py-2 rounded-lg hover:bg-emerald-200 transition-colors font-medium border border-emerald-200"
                                        >
                                            <RefreshCw size={14} /> Repor Original
                                        </button>
                                        <div className="text-right bg-white px-4 py-2 rounded-lg border border-emerald-100 shadow-sm">
                                            <div className="text-xs text-slate-400 uppercase font-bold">Total Simulado</div>
                                            <div className="text-2xl font-bold text-emerald-600">{totalOrcamentoCalculado2.toLocaleString('pt-PT', {minimumFractionDigits: 2})} €</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left">
                                        <thead className="text-xs text-emerald-900 uppercase bg-emerald-50/50 border-b border-emerald-100">
                                            <tr>
                                                <th className="px-6 py-3 w-[50%]">Descrição</th>
                                                <th className="px-6 py-3 text-right w-[15%]">Qtd.</th>
                                                <th className="px-6 py-3 text-right w-[15%]">P. Unit (€)</th>
                                                <th className="px-6 py-3 text-right w-[20%]">Total (€)</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {editableBom2.map((item, index, arr) => {
                                              const showHeader = index === 0 || item.group !== arr[index-1].group;
                                              return (
                                                <React.Fragment key={index}>
                                                  {showHeader && (
                                                    <tr className="bg-slate-50 font-bold text-xs border-y border-slate-200">
                                                      <td colSpan={4} className="px-6 py-2 text-slate-500">{item.group}</td>
                                                    </tr>
                                                  )}
                                                  <tr className="hover:bg-slate-50 transition-colors group">
                                                    <td className="px-6 py-3 font-medium text-slate-700">{item.desc}</td>
                                                    <td className="px-6 py-3 text-right">
                                                        <input 
                                                            type="number" 
                                                            min="0"
                                                            className="w-20 p-1 text-right border border-slate-200 rounded focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all font-mono text-slate-700"
                                                            value={item.qty}
                                                            onChange={(e) => handleBomChange2(index, 'qty', e.target.value)}
                                                        />
                                                    </td>
                                                    <td className="px-6 py-3 text-right">
                                                        <input 
                                                            type="number" 
                                                            min="0"
                                                            step="0.01"
                                                            className="w-24 p-1 text-right border border-slate-200 rounded focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all font-mono text-slate-700"
                                                            value={item.unit}
                                                            onChange={(e) => handleBomChange2(index, 'unit', e.target.value)}
                                                        />
                                                    </td>
                                                    <td className="px-6 py-3 text-right font-bold text-slate-700 group-hover:text-emerald-600 transition-colors">
                                                        {(item.qty * item.unit).toLocaleString('pt-PT', {minimumFractionDigits: 2})}
                                                    </td>
                                                  </tr>
                                                </React.Fragment>
                                              );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                )}
                
                {/* TAB 6: FICHAS TÉCNICAS */}
                {activeTab === 'fichas' && (
                    <TechnicalSheets />
                )}
            </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gotec-primary text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
                <h4 className="text-white font-bold text-lg">GOTEC</h4>
                <p className="text-sm mt-1">Engenharia e Automação Industrial</p>
            </div>
            <div className="text-right">
                <p className="text-sm">Ref: HIREVPPS19-NORM-V3</p>
                <p className="text-sm text-slate-500">Documento Técnico Oficial.</p>
            </div>
        </div>
      </footer>

      {/* Basic Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-[100] backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-xl shadow-2xl p-6 max-w-sm w-full">
            <h3 className="text-lg font-bold text-gotec-primary mb-2">Validar Norma Técnica</h3>
            <p className="text-sm text-slate-600 mb-6">
              Ao confirmar, será validada a norma técnica para o projeto <strong>HIREVPPS19</strong>.
            </p>
            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Cancelar
              </button>
              <button 
                onClick={() => { alert('Norma Validada!'); setShowModal(false); }}
                className="px-4 py-2 text-sm font-medium bg-gotec-primary text-white hover:bg-slate-800 rounded-lg"
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;