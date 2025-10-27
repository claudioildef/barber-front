import { Scissors } from "lucide-react";
import { useEffect, useState } from "react"

export default function Servicos({formData, errors, setFormData}) {

    const [servicesList, setServicesList] = useState(['Nenhum Serviço', 'sdads'])

    const fetchServices = async () => {
        setServicesList(['Nenhum Serviço', 'sdads'])
    }
    const handleServiceToggle = (service) => {
        setFormData(prev => ({
            ...prev,
            services: prev.services.includes(service)
                ? prev.services.filter(s => s !== service)
                : [...prev.services, service]
        }));
    };

    useEffect(() => {
        fetchServices()
    }, [])
    return (
        <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <Scissors className="w-6 h-6 text-amber-500" />
                Serviços Oferecidos
            </h3>

            <div>
                <label className="text-slate-300 text-sm mb-4 block">Selecione os serviços *</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {servicesList.map((service) => (
                        <button
                            key={service}
                            type="button"
                            onClick={() => handleServiceToggle(service)}
                            className={`cursor-pointer py-3 px-4 rounded-lg font-semibold transition text-left ${formData.services.includes(service)
                                ? 'bg-amber-500 text-black'
                                : 'bg-white/5 text-white border border-white/10 hover:border-amber-500/50'
                                }`}
                        >
                            {service}
                        </button>
                    ))}
                </div>
                {errors.services && <p className="text-red-400 text-sm mt-1">{errors.services}</p>}
            </div>

            <div className="bg-white/5 border border-white/10 rounded-lg p-6 mt-8">
                <h4 className="text-white font-semibold mb-4">Resumo do Cadastro</h4>
                <div className="space-y-2 text-slate-300">
                    <p><span className="text-amber-500">Nome:</span> {formData.name || '-'}</p>
                    <p><span className="text-amber-500">Email:</span> {formData.email || '-'}</p>
                    <p><span className="text-amber-500">Endereço:</span> {formData.street ? `${formData.street}, ${formData.number} - ${formData.city}/${formData.state}` : '-'}</p>
                    <p><span className="text-amber-500">Horário:</span> {formData.openHour && formData.closeHour ? `${formData.openHour} às ${formData.closeHour}` : '-'}</p>
                    <p><span className="text-amber-500">Serviços:</span> {formData.services.length > 0 ? formData.services.join(', ') : '-'}</p>
                </div>
            </div>
        </div>
    )
}