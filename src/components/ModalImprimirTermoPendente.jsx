import React from "react";
import { Printer } from "lucide-react";

export default function ModalImprimirTermoPendente({ lote, onClose }) {
  if (!lote) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex justify-center z-50 p-0 md:p-4 overflow-y-auto print:overflow-visible items-start print:static print:bg-white print:p-0 print:shadow-none">
      <div className="w-full max-w-[840px] flex flex-col my-0 md:my-4 print:my-0 print:max-w-full">
        <div className="sticky top-0 z-50 flex flex-col sm:flex-row justify-between items-center bg-slate-900 text-white p-4 rounded-b-xl md:rounded-t-3xl border-b border-slate-800 font-sans print:hidden gap-3 shadow-lg">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
            <Printer size={16} className="shrink-0" /> reimpressão de termo (saída pendente)
          </div>
          <div className="flex flex-wrap gap-2 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={() => window.print()}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
            >
              <Printer size={14} />
              imprimir termo
            </button>
            <button
              type="button"
              onClick={onClose}
              className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              fechar
            </button>
          </div>
        </div>

        <div className="bg-white w-full min-h-[1050px] print:min-h-0 print:h-auto shadow-2xl p-6 md:p-12 flex flex-col justify-between font-serif text-slate-900 rounded-b-3xl print:rounded-none print:shadow-none print:p-0 print:overflow-visible">
          <div>
            <div className="flex items-center justify-between gap-2 mb-6 pb-4 border-b border-slate-200 w-full">
              <img src="/Imagem1.png" alt="Logo 1" className="h-12 w-auto max-w-[22%] object-contain" />
              <img src="/Imagem2.png" alt="Logo 2" className="h-12 w-auto max-w-[22%] object-contain" />
              <img src="/Imagem3.png" alt="Logo 3" className="h-12 w-auto max-w-[22%] object-contain" />
              <img src="/Imagem4.png" alt="Logo 4" className="h-12 w-auto max-w-[22%] object-contain" />
            </div>

            <div className="text-center space-y-2 border-b-2 border-slate-800 pb-6 mb-8 font-sans">
              <h2 className="text-xl font-black uppercase tracking-wide">termo de transferência e responsabilidade patrimonial</h2>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">controle de distribuição de insumos e ativos</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 text-sm mb-8 font-sans border border-slate-200 p-4 rounded-xl bg-slate-50/50">
              <div><strong>unidade de origem:</strong> <span>almoxarifado central / patrimônio</span></div>
              <div><strong>unidade de destino:</strong> <span>{lote.unidadeDestino || ""}</span></div>
              <div><strong>setor de destino:</strong> <span>{lote.setorDestino || ""}</span></div>
              <div><strong>data de emissão:</strong> {lote.dataSaida || new Date().toLocaleDateString("pt-BR")}</div>
              <div className="sm:col-span-2 border-t border-dashed border-slate-200 pt-2 text-slate-700">
                <strong>motivo do fornecimento:</strong>{" "}
                <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-bold text-xs font-sans">
                  {lote.motivo || ""}
                </span>
              </div>
              <div className="sm:col-span-2 border-t border-slate-200 pt-2">
                <strong>responsável pelo recebimento:</strong>{" "}
                <span>{lote.responsavelRecebimento || "a definir na confirmação da entrega"}</span>
              </div>
            </div>

            <div className="text-sm leading-relaxed text-justify mb-8 space-y-4">
              <p>
                declaramos para os devidos fins de controle técnico e administrativo que os itens listados abaixo foram selecionados para transferência da central de estoque para o respectivo setor de destino indicado neste documento.
              </p>
            </div>

            <table className="w-full text-left border-collapse border border-slate-300 text-xs font-sans">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-300 font-bold text-slate-800 uppercase">
                  <th className="p-3 border border-slate-300">item / equipamento</th>
                  <th className="p-3 border border-slate-300 text-center">nº patrimônio (tag)</th>
                  <th className="p-3 border border-slate-300 text-center">estado</th>
                  <th className="p-3 border border-slate-300 text-center">qtd.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {(lote.itens || []).map((item, index) => (
                  <tr key={item._id || item.id || index}>
                    <td className="p-3 border border-slate-300 font-medium">
                      {item.nomeEquipamento || item.nome || ""}
                    </td>
                    <td className="p-3 border border-slate-300 font-mono text-center">
                      {item.patrimonio || item.patrimonioMapeado || "s/p"}
                    </td>
                    <td className="p-3 border border-slate-300 text-center">
                      {item.estado || item.conservacao || "bom"}
                    </td>
                    <td className="p-3 border border-slate-300 text-center font-bold">
                      {item.quantidadeRetirada || item.quantidadeMovimentada || 1}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-20 pt-12 font-sans">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 text-center text-xs">
              <div className="space-y-1">
                <div className="border-t border-slate-400 w-full mx-auto pt-2"></div>
                <p className="font-bold text-slate-700">responsável pelo envio</p>
                <p className="text-[10px] text-slate-400 uppercase">setor de patrimônio / estoque</p>
              </div>
              <div className="space-y-1">
                <div className="border-t border-slate-400 w-full mx-auto pt-2"></div>
                <p className="font-bold text-slate-700">
                  {lote.responsavelRecebimento || "a definir"}
                </p>
                <p className="text-[10px] text-slate-400 uppercase">
                  {lote.responsavelRecebimento ? "assinatura e carimbo" : "recebedor (pendente de confirmação)"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}