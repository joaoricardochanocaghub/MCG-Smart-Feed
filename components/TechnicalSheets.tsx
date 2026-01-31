import React from 'react';
import { PROPOSAL_DATA, PROJECT_DATA } from '../constants';
import { Component } from '../types';
import { FileText, Eye, ArrowRight, Layers, Tag, Box, Hash } from 'lucide-react';

const TechnicalSheets: React.FC = () => {

  // Group BOM items by their group property (Macro-Category)
  const groupedBOM = PROPOSAL_DATA.bom.reduce((acc, item) => {
    if (!acc[item.group]) {
      acc[item.group] = [];
    }
    acc[item.group].push(item);
    return acc;
  }, {} as Record<string, typeof PROPOSAL_DATA.bom>);

  // Helper to find rich data from PROJECT_DATA based on BOM description
  const findRichData = (desc: string): Component | undefined => {
    return PROJECT_DATA.components.find(c => 
      desc.toLowerCase().includes(c.name.toLowerCase()) || 
      desc.toLowerCase().includes(c.category.toLowerCase()) ||
      (c.specs.some(s => desc.includes(s)))
    );
  };

  const handleOpenSheet = (item: typeof PROPOSAL_DATA.bom[0], index: number) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    // 1. Prepare Data for Replacements
    const richData = findRichData(item.desc);
    
    // Extract basic info
    const name = item.desc.split(',')[0].trim();
    const ref = richData?.ref || `BOM-${(index + 1).toString().padStart(3, '0')}`;
    const category = item.group;

    // AI Image Generation Logic
    // We construct a specific prompt based on the item details to get a relevant technical-looking image
    const prompt = encodeURIComponent(`industrial mechanical component, ${name}, ${category}, metallic, steel, technical product photography, white background, 8k, highly detailed, engineering`);
    // We use the ref or index as a seed to ensure the image stays consistent for the same item
    const imgUrl = `https://image.pollinations.ai/prompt/${prompt}?width=800&height=600&nologo=true&seed=${ref}`;
    
    // Specs Generation
    let specsRows = '';
    let dimensoes = "Ver Desenho";
    let peso = "N/A";
    let forca = "N/A";

    if (richData) {
        // Use rich data if available
        specsRows = richData.specs.map(spec => {
            const parts = spec.includes(':') ? spec.split(':') : ['Característica', spec];
            return `<tr><th>${parts[0].trim()}</th><td>${parts.slice(1).join(':').trim()}</td></tr>`;
        }).join('');
        
        dimensoes = richData.specs.find(s => s.toLowerCase().includes('mm'))?.split(':')[1]?.trim() || dimensoes;
        // Estimate tech values if not present
        if(category.includes("INTERFACES")) { peso = "12.5"; forca = "25"; }
    } else {
        // Parse from description
        const features = item.desc.split(',').slice(1).map(s => s.trim());
        if (features.length > 0) {
            specsRows = features.map(f => `<tr><th>Detalhe</th><td>${f}</td></tr>`).join('');
        } else {
            specsRows = `<tr><th>Descrição</th><td>${item.desc}</td></tr>`;
        }
        
        // Simple regex extractors
        const dimMatch = item.desc.match(/(\d+\s*[xX]\s*\d+(?:\s*[xX]\s*\d+)?\s*mm)/);
        if(dimMatch) dimensoes = dimMatch[0];
        
        const weightMatch = item.desc.match(/(\d+\s*Kg)/i);
        if(weightMatch) peso = weightMatch[0].replace(/kg/i, '');
    }

    // 2. The Template provided by the user
    let htmlContent = `
<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Ficha Técnica - ${ref}</title>

  <style>
    :root{
      /* Cores Institucionais e Estruturais */
      --brand: #0056b3; /* Azul Sólido Profissional */
      --bg: #f0f2f5;
      --paper: #fff;
      --text: #333;
      --muted: #666;
      --line: #eee;
      --panel: #f9f9f9;
      --shadow: 0 4px 10px rgba(0,0,0,.10);
    }

    * { box-sizing: border-box; }

    body {
      font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif;
      margin: 0;
      padding: 20px;
      background: var(--bg);
      color: var(--text);
      -webkit-font-smoothing: antialiased;
    }

    /* Configuração da Página A4 */
    .page {
      background: var(--paper);
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto 30px auto;
      padding: 20mm;
      box-shadow: var(--shadow);
      position: relative;
      overflow: hidden; /* Garante que nada saia da folha */
    }

    /* Cabeçalho */
    .header {
      border-bottom: 3px solid var(--brand);
      padding-bottom: 15px;
      margin-bottom: 25px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 20px;
    }

    .title { flex: 1; }

    .title h1 {
      margin: 0;
      font-size: 26px;
      color: var(--brand);
      text-transform: uppercase;
      font-weight: 700;
      letter-spacing: 0.5px;
    }

    .subtitle {
      margin-top: 6px;
      font-size: 14px;
      color: var(--muted);
      font-weight: 500;
    }

    .meta {
      text-align: right;
      font-size: 11px;
      color: var(--muted);
      line-height: 1.6;
      min-width: 150px;
    }

    /* Área de Imagem */
    .image-container {
      width: 100%;
      height: 320px;
      background: var(--panel);
      border: 1px solid #e0e0e0;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-bottom: 10px;
      border-radius: 4px;
    }

    .image-container img {
      max-width: 95%;
      max-height: 95%;
      object-fit: contain;
    }

    .image-caption {
      margin-bottom: 25px;
      font-size: 12px;
      color: var(--muted);
      font-style: italic;
      text-align: center;
    }

    /* Títulos de Secção */
    h2 {
      font-size: 16px;
      color: var(--brand);
      border-left: 5px solid var(--brand);
      padding-left: 12px;
      margin: 20px 0 12px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    h3 {
      margin: 0 0 10px;
      font-size: 14px;
      color: #222;
      border-bottom: 1px solid #e0e0e0;
      padding-bottom: 6px;
      font-weight: 700;
    }

    p, li {
      font-size: 13px;
      line-height: 1.5;
      margin: 0 0 6px;
      color: #444;
    }

    ul {
      margin: 5px 0 15px;
      padding-left: 20px;
    }

    /* Tabelas Técnicas */
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 0 0 20px;
      font-size: 13px;
    }

    th, td {
      padding: 8px 10px;
      border-bottom: 1px solid var(--line);
      text-align: left;
      vertical-align: middle;
    }

    th {
      background: #f4f4f4;
      font-weight: 600;
      color: #333;
      width: 35%;
      white-space: nowrap;
    }
    
    td { font-weight: 500; }

    /* Layout de Colunas */
    .grid-2 {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
    }

    .grid-2 > .col {
      flex: 1;
      background: #fafafa;
      border: 1px solid #eee;
      border-radius: 6px;
      padding: 15px;
    }

    /* Rodapé */
    .footer {
      position: absolute;
      left: 20mm;
      right: 20mm;
      bottom: 15mm;
      border-top: 1px solid #ccc;
      padding-top: 12px;
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      color: #777;
    }

    .footer strong { color: #333; }

    /* Botão de Impressão (Apenas Ecrã) */
    .print-ui {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 1000;
      display: flex;
      gap: 10px;
    }

    .btn {
      background: var(--brand);
      color: #fff;
      border: none;
      padding: 10px 20px;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 600;
      box-shadow: 0 2px 5px rgba(0,0,0,.2);
      font-size: 14px;
      transition: background 0.2s;
    }
    .btn:hover { background: #004494; }

    /* Estilos de Impressão */
    @media print {
      @page {
        size: A4;
        margin: 0; /* Margens geridas pelo CSS .page */
      }
      body {
        background: none;
        padding: 0;
        margin: 0;
      }
      .page {
        margin: 0;
        box-shadow: none;
        width: 100%;
        min-height: 100vh;
        page-break-after: always;
      }
      .print-ui { display: none; }
      
      /* Forçar cores de fundo para tabelas/headers */
      * {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
        color-adjust: exact !important;
      }
    }
  </style>
</head>

<body>

  <div class="print-ui">
    <button class="btn" onclick="window.print()">🖨️ Imprimir / Salvar PDF</button>
  </div>

  <!-- INÍCIO DA PÁGINA A4 -->
  <div class="page">

    <!-- HEADER -->
    <div class="header">
      <div class="title">
        <h1>{{DESIGNACAO_PRODUTO}}</h1>
        <div class="subtitle">{{DESCRICAO_CURTA}} ({{QTD}} Unidades no Orçamento)</div>
      </div>

      <div class="meta">
        <div><strong>Ref:</strong> {{REF_CATALOGO}}</div>
        <div><strong>Rev:</strong> 03 | <strong>Ano:</strong> 2025</div>
        <div><strong>Consultor:</strong> João Ricardo Chanoca</div>
        <div><strong>Cliente:</strong> {{CLIENTE_ALVO}}</div>
      </div>
    </div>

    <!-- IMAGEM DO PRODUTO -->
    <div class="image-container">
      <img src="${imgUrl}" alt="${name}" />
    </div>
    <div class="image-caption">{{IMG_CAPTION}} - Vista Geral do Equipamento (Render AI)</div>

    <!-- ESPECIFICAÇÕES TÉCNICAS -->
    <h2>Especificações Técnicas</h2>
    <table>
      <tbody>
        <tr><th>Designação Comercial</th><td>{{DESIGNACAO_PRODUTO}}</td></tr>
        <tr><th>Categoria</th><td>${category}</td></tr>
        ${specsRows}
      </tbody>
    </table>

    <!-- DESCRIÇÃO COMERCIAL (Benefícios) -->
    <h2>Descrição e Benefícios</h2>
    <p>
      {{DESCRICAO_LONGA}} <br>
      Concebido para maximizar a produtividade em ambientes de CNC de alta precisão, este equipamento reduz drasticamente os tempos de setup. A sua construção robusta garante estabilidade térmica e mecânica, essencial para a indústria de moldes e componentes aeronáuticos.
    </p>

    <!-- COMPATIBILIDADE -->
    <h2>Compatibilidade de Sistema</h2>
    <table>
      <tbody>
        <tr><th>Instalação Típica</th><td>${richData?.install || 'Verificar Manual de Instalação'}</td></tr>
        <tr><th>Máquinas Compatíveis</th><td>Centros de Maquinação 3, 4 e 5 Eixos</td></tr>
        <tr><th>Dimensões Principais</th><td>{{VAL_DIMENSOES}}</td></tr>
        <tr><th>Interface de Automação</th><td>Preparado para carregamento robotizado</td></tr>
      </tbody>
    </table>

    <!-- BLOCOS INFORMATIVOS -->
    <div class="grid-2">
      <div class="col">
        <h3>Aplicações Típicas</h3>
        <ul>
          <li>Fresagem de alta velocidade (HSC).</li>
          <li>Maquinagem de elétrodos (EDM).</li>
          <li>Produção de peças seriadas complexas.</li>
        </ul>
      </div>

      <div class="col">
        <h3>Notas Operacionais</h3>
        <ul>
          <li>Verificar limpeza das superfícies de contacto a cada ciclo.</li>
          <li>Recomendada manutenção preventiva a cada 6 meses.</li>
          <li>Quantidade no Projeto: <strong>${item.qty} Un.</strong>.</li>
        </ul>
      </div>
    </div>

    <!-- RODAPÉ -->
    <div class="footer">
      <div>
        <strong>GOTEC — Soluções Industriais</strong><br/>
        Zona Industrial, Marinha Grande, Portugal<br/>
        www.gotec.pt
      </div>
      <div style="text-align:right;">
        <strong>Comercial:</strong> João R. Chanoca<br/>
        <strong>Email:</strong> joao.chanoca@gotec.pt<br/>
        <strong>Ref. Interna:</strong> {{ID_PROJETO}}
      </div>
    </div>

  </div> <!-- Fim da Página -->

</body>
</html>
    `;

    // 3. Perform Replacements
    htmlContent = htmlContent.replace(/{{DESIGNACAO_PRODUTO}}/g, name);
    htmlContent = htmlContent.replace(/{{DESCRICAO_CURTA}}/g, category);
    htmlContent = htmlContent.replace(/{{QTD}}/g, item.qty.toString());
    htmlContent = htmlContent.replace(/{{REF_CATALOGO}}/g, ref);
    htmlContent = htmlContent.replace(/{{CLIENTE_ALVO}}/g, "MCG");
    htmlContent = htmlContent.replace(/{{IMG_CAPTION}}/g, name);
    htmlContent = htmlContent.replace(/{{VAL_DIMENSOES}}/g, dimensoes);
    htmlContent = htmlContent.replace(/{{VAL_PESO}}/g, peso);
    htmlContent = htmlContent.replace(/{{VAL_FORCA}}/g, forca);
    htmlContent = htmlContent.replace(/{{VAL_BINARIO}}/g, "N/A");
    htmlContent = htmlContent.replace(/{{DESCRICAO_LONGA}}/g, item.desc);
    htmlContent = htmlContent.replace(/{{ID_PROJETO}}/g, PROJECT_DATA.meta.id);

    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  return (
    <div className="animate-fade-in space-y-8">
      <div className="bg-white border-l-4 border-gotec-primary p-6 rounded-r-xl shadow-sm">
        <h2 className="text-2xl font-bold text-slate-800">Dossier de Fichas Técnicas</h2>
        <p className="text-slate-600 mt-2">
            Repositório centralizado organizado por Macro-Categoria. Contém todos os componentes do orçamento HIREVPPS19.
        </p>
      </div>

      {Object.entries(groupedBOM).map(([category, items], catIndex) => (
        <div key={category} className="space-y-4">
            {/* Macro-Category Header */}
            <div className="flex items-center gap-3 py-3 border-b-2 border-slate-200">
                <div className="bg-gotec-primary text-white p-2 rounded-lg">
                    <Layers size={20} />
                </div>
                <h3 className="text-xl font-bold text-slate-700 uppercase tracking-tight">{category}</h3>
                <span className="ml-auto bg-slate-100 text-slate-500 text-xs font-bold px-3 py-1 rounded-full border border-slate-200">
                    {items.length} Componentes
                </span>
            </div>

            {/* Grid of Components for this Category */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((item, index) => {
                    const richData = findRichData(item.desc);
                    const hasRichData = !!richData;
                    
                    return (
                        <div 
                            key={index} 
                            className="group bg-white border border-slate-200 rounded-xl p-5 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                        >
                            <div className="flex gap-4 mb-4">
                                <div className="h-16 w-16 bg-slate-50 rounded-lg flex-shrink-0 overflow-hidden border border-slate-100 relative">
                                     <img 
                                        src={`https://picsum.photos/seed/${item.desc.substring(0,10)}${index}/100/100`} 
                                        alt="Thumb" 
                                        className="h-full w-full object-cover opacity-90" 
                                     />
                                     {hasRichData && (
                                         <div className="absolute top-0 right-0 bg-green-500 w-3 h-3 rounded-bl-lg" title="Dados Enriquecidos"></div>
                                     )}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <Hash size={12} className="text-slate-400"/>
                                        <span className="text-xs font-mono text-slate-500">Qtd: {item.qty}</span>
                                    </div>
                                    <h4 className="text-sm font-bold text-slate-800 line-clamp-2 leading-tight" title={item.desc}>
                                        {item.desc.split(',')[0]}
                                    </h4>
                                    <p className="text-xs text-slate-400 mt-1 line-clamp-1">{item.desc.split(',').slice(1).join(', ')}</p>
                                </div>
                            </div>
                            
                            <div className="mt-auto pt-4 border-t border-slate-50 flex gap-2">
                                <button 
                                    onClick={() => handleOpenSheet(item, index)}
                                    className="flex-1 flex items-center justify-center gap-2 bg-slate-50 hover:bg-white border border-slate-200 hover:border-gotec-primary hover:text-gotec-primary text-slate-600 py-2 rounded-lg transition-all text-xs font-bold uppercase tracking-wide"
                                >
                                    <Eye size={14} /> Pré-visualizar
                                </button>
                                <button 
                                    onClick={() => handleOpenSheet(item, index)}
                                    className="flex items-center justify-center bg-gotec-primary text-white p-2 rounded-lg hover:bg-slate-800 transition-colors shadow-sm"
                                    title="Abrir Ficha Técnica"
                                >
                                    <FileText size={16} />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
      ))}
    </div>
  );
};

export default TechnicalSheets;