export default function Filtros() {
    return (
        <div className="mt-6 pt-6 border-t border-white/10">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-slate-300 text-sm mb-2 block">Avaliação mínima</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-amber-500">
                      <option value="">Qualquer</option>
                      <option value="4.5">4.5+ estrelas</option>
                      <option value="4.7">4.7+ estrelas</option>
                      <option value="4.9">4.9+ estrelas</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-slate-300 text-sm mb-2 block">Faixa de preço</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-amber-500">
                      <option value="">Qualquer</option>
                      <option value="$">$ - Econômico</option>
                      <option value="$$">$$ - Moderado</option>
                      <option value="$$$">$$$ - Premium</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-slate-300 text-sm mb-2 block">Serviços</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-amber-500">
                      <option value="">Todos</option>
                      <option value="corte">Corte</option>
                      <option value="barba">Barba</option>
                      <option value="tratamentos">Tratamentos</option>
                    </select>
                  </div>
                </div>
              </div>
    )
}