export type StrategyType = 'Fabrico Interno' | 'Compra' | 'Misto';

export interface Component {
  ref: string;
  name: string;
  category: string;
  qty: number;
  strategy: StrategyType;
  cost?: number; // Unit cost for bought items
  costEstimateExternal?: number; // Total estimated external cost for made items
  costInternal?: number; // Total internal cost for made items
  criticality: string;
  specs: string[];
  variants?: string;
  install: string;
  totalCost?: number;
}

export interface ComplianceItem {
  item: string;
  target: string;
  status: 'VALIDADO' | 'SUPERADO' | 'PENDENTE';
  method: string;
}

export interface Step {
  title: string;
  desc: string;
  status: 'Pendente' | 'Em Curso' | 'A aguardar' | 'Futuro';
  priority: 'Alta' | 'Média' | 'Baixa';
}

export interface ProjectMeta {
  id: string;
  status: string;
  savingsTarget: number;
  savingsAchieved: number;
  totalPallets: number;
}

export interface ProjectData {
  meta: ProjectMeta;
  components: Component[];
  compliance: ComplianceItem[];
  steps: Step[];
}