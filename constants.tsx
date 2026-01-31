import { ProjectData } from './types';

// Original Data (kept for reference if needed)
export const PROJECT_DATA: ProjectData = {
  meta: {
    id: "HIREVPPS19",
    status: "Execução",
    savingsTarget: 60000,
    savingsAchieved: 64170, 
    totalPallets: 60
  },
  components: [
    {
      ref: "PL-320-EROWA",
      name: "Interfaces de Paletização Erowa",
      category: "Interfaces",
      qty: 53,
      strategy: "Compra",
      cost: 1088.00,
      criticality: "Alta",
      specs: ["320x320x50mm", "Aço Temperado", "Interface MTS", "Precisão 0.005mm"],
      variants: "NGV (16), Universal (15), Gerardi (10), FM (10), Pirâmide (6), Bucha (1)",
      install: "Máquinas 3/5 Eixos"
    },
    {
      ref: "FIX-NGH-80",
      name: "Prensa Auto-Centrante NGH",
      category: "Fixação",
      qty: 76,
      strategy: "Compra",
      cost: 500.00,
      criticality: "Média",
      specs: ["Curso 80mm", "Mordentes Grip", "Ponto Zero Integrado"],
      variants: "Standard 80x152mm",
      install: "Paletes NGV"
    },
    {
      ref: "MOD-M12-FM",
      name: "Sistema Modular M12",
      category: "Modulares",
      qty: 120,
      strategy: "Compra",
      cost: 192.00,
      criticality: "Baixa",
      specs: ["Rosca M12", "Tratamento 60HRC", "Sistema Fastmill"],
      variants: "Supporter A (40), Rivet A0 (40), Rivet B (40)",
      install: "Peça / Base"
    }
  ],
  compliance: [],
  steps: []
};

// Data extracted strictly from the PDF OCR
export const PROPOSAL_DATA = {
  investment: [
    { category: '1. Interfaces de Paletização (Placas Erowa)', value: 65280 },
    { category: '2. Infraestrutura & Robótica', value: 62558 },
    { category: '3. Soluções de Fixação (Prensas)', value: 47758 },
    { category: '4. Sistemas Modulares (M12)', value: 23040 },
    { category: '5. Bases Pirâmide', value: 7077 }
  ],
  bom: [
    // Infraestrutura & Robótica
    { desc: "Barra aperto da placa matriz ao gripper do robot, para paletes standard tipo Erowa 320 x 320 x 50mm", qty: 60, unit: 338.00, total: 20280.00, group: "INFRAESTRUTURA & ROBÓTICA" },
    { desc: "Base bloqueio palete para máquina 3 eixos sem ar na mesa standard tipo Erowa", qty: 4, unit: 5625.00, total: 22500.00, group: "INFRAESTRUTURA & ROBÓTICA" },
    { desc: "Base bloqueio palete para máquina 5 eixos com Airdock standard tipo Erowa", qty: 1, unit: 6563.00, total: 6563.00, group: "INFRAESTRUTURA & ROBÓTICA" },
    { desc: "Pino cónico de tração standard tipo Erowa (MTS chucking spigot unitario)", qty: 240, unit: 41.00, total: 9840.00, group: "INFRAESTRUTURA & ROBÓTICA" },
    { desc: "Placa gripper interface para robot standard tipo Erowa", qty: 1, unit: 3375.00, total: 3375.00, group: "INFRAESTRUTURA & ROBÓTICA" },

    // Bases Pirâmide
    { desc: "Base pirâmide ALU aperto standard Erowa, para 3 prensas Ø120mm", qty: 3, unit: 934.00, total: 2802.00, group: "BASES PIRÂMIDE" },
    { desc: "Base pirâmide ALU aperto standard Erowa, para 3 prensas Ø160mm", qty: 3, unit: 1425.00, total: 4275.00, group: "BASES PIRÂMIDE" },

    // Sistemas Modulares
    { desc: "M12 Supporter-A - M12-D085-H060, Bloco de suporte diâm 85mm x 60mm, rosca M12 tipo Fastmill", qty: 40, unit: 315.00, total: 12600.00, group: "SISTEMAS MODULARES (M12)" },
    { desc: "M12-Rivet-A0 - M12-D20-H36, Pin de amarre M12 direto à peça, diâmetro 20 mm, altura 36 mm tipo Fastmill", qty: 40, unit: 117.00, total: 4680.00, group: "SISTEMAS MODULARES (M12)" },
    { desc: "M12-Rivet-B - M12-D36-H36, Pin de amarre M12 para blocos de suporte, diâmetro 36 mm, altura 36 mm tipo Fastmill", qty: 40, unit: 144.00, total: 5760.00, group: "SISTEMAS MODULARES (M12)" },

    // Interfaces de Paletização
    { desc: "Placa 320 x 320 x 50mm, 300Kg base standard tipo Erowa + matriz aperto standard - Bucha Torno", qty: 1, unit: 1088.00, total: 1088.00, group: "INTERFACES DE PALETIZAÇÃO" },
    { desc: "Placa 320 x 320 x 50mm, 300Kg base standard tipo Erowa + matriz aperto standard - GERARDI", qty: 10, unit: 1088.00, total: 10880.00, group: "INTERFACES DE PALETIZAÇÃO" },
    { desc: "Placa 320 x 320 x 50mm, 300Kg base standard tipo Erowa + matriz aperto standard - Material FM", qty: 10, unit: 1088.00, total: 10880.00, group: "INTERFACES DE PALETIZAÇÃO" },
    { desc: "Placa 320 x 320 x 50mm, 300Kg base standard tipo Erowa + matriz aperto standard - Meias Prensas", qty: 2, unit: 1088.00, total: 2176.00, group: "INTERFACES DE PALETIZAÇÃO" },
    { desc: "Placa 320 x 320 x 50mm, 300Kg base standard tipo Erowa + matriz aperto standard - NGV", qty: 16, unit: 1088.00, total: 17408.00, group: "INTERFACES DE PALETIZAÇÃO" },
    { desc: "Placa 320 x 320 x 50mm, 300Kg base standard tipo Erowa + matriz aperto standard - Piramide 1", qty: 3, unit: 1088.00, total: 3264.00, group: "INTERFACES DE PALETIZAÇÃO" },
    { desc: "Placa 320 x 320 x 50mm, 300Kg base standard tipo Erowa + matriz aperto standard - Piramide 2", qty: 3, unit: 1088.00, total: 3264.00, group: "INTERFACES DE PALETIZAÇÃO" },
    { desc: "Placa 320 x 320 x 50mm, 300Kg base standard tipo Erowa + matriz aperto standard - UNIVERSAL", qty: 15, unit: 1088.00, total: 16320.00, group: "INTERFACES DE PALETIZAÇÃO" },

    // Soluções de Fixação
    { desc: "Pino de bloqueio para prensa auto centrante á placa matriz", qty: 2, unit: 12.00, total: 24.00, group: "SOLUÇÕES DE FIXAÇÃO" },
    { desc: "Prensa auto-centrante 80x152mm com furação para ponto zero tipo NGH", qty: 76, unit: 500.00, total: 38000.00, group: "SOLUÇÕES DE FIXAÇÃO", highlight: true },
    { desc: "Prensa auto-centrante Ø120mm para pirâmide tipo Fastmill", qty: 3, unit: 500.00, total: 1500.00, group: "SOLUÇÕES DE FIXAÇÃO" },
    { desc: "Prensa auto-centrante Ø170mm para pirâmide tipo Fastmill", qty: 3, unit: 578.00, total: 1734.00, group: "SOLUÇÕES DE FIXAÇÃO" },
    { desc: "Prensa fixa 60 x 125mm standard tipo Fastmill", qty: 4, unit: 375.00, total: 1500.00, group: "SOLUÇÕES DE FIXAÇÃO" },
    { desc: "Prensa modular 198 x 148 standard tipo Fastmill", qty: 4, unit: 1250.00, total: 5000.00, group: "SOLUÇÕES DE FIXAÇÃO" }
  ]
};