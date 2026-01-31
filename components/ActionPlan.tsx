import React from 'react';
import { PROJECT_DATA } from '../constants';
import { CheckSquare, Clock, AlertCircle } from 'lucide-react';

const ActionPlan: React.FC = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pendente': return 'bg-amber-100 text-amber-700';
      case 'Em Curso': return 'bg-blue-100 text-blue-700';
      case 'A aguardar': return 'bg-slate-100 text-slate-600';
      case 'Futuro': return 'bg-slate-50 text-slate-400';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const getPriorityIcon = (priority: string) => {
      if (priority === 'Alta') return <AlertCircle size={14} className="text-red-500 mr-1" />;
      if (priority === 'Média') return <Clock size={14} className="text-amber-500 mr-1" />;
      return <CheckSquare size={14} className="text-green-500 mr-1" />;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold text-slate-800">Plano de Ação</h2>
        <p className="text-slate-500 mt-2">Checklist de execução para garantir o cumprimento dos prazos e especificações.</p>
      </div>

      <div className="space-y-4">
        {PROJECT_DATA.steps.map((step, idx) => (
          <div 
            key={idx}
            className="bg-white border border-slate-100 p-6 rounded-xl flex flex-col md:flex-row md:items-center justify-between shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex items-start md:items-center mb-4 md:mb-0">
              <div className="h-10 w-10 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center font-bold mr-4 group-hover:bg-gotec-blue group-hover:text-white transition-colors flex-shrink-0">
                {idx + 1}
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-lg">{step.title}</h4>
                <p className="text-sm text-slate-500 mt-1">{step.desc}</p>
              </div>
            </div>
            
            <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center w-full md:w-auto pl-14 md:pl-0">
              <span className={`px-3 py-1 rounded-full text-xs font-bold mb-0 md:mb-2 ${getStatusColor(step.status)}`}>
                {step.status}
              </span>
              <div className="flex items-center text-xs font-medium text-slate-400">
                {getPriorityIcon(step.priority)}
                Prioridade: {step.priority}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActionPlan;