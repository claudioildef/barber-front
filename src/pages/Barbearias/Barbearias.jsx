import React, { useEffect, useState } from 'react';
import { Search, MapPin, Star, Clock, DollarSign, Scissors, Filter, X } from 'lucide-react';
import CardBarbearia from './CardBarbearia';
import Filtros from './Filtros';
import api from '../../services/api';

const barberShopsEx = [
  {
    id: 1,
    name: "Barbershop Classic",
    location: "Centro, São Paulo - SP",
    rating: 4.9,
    reviews: 127,
    price: "$$",
    openHours: "Seg-Sáb: 9h-20h",
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400&h=300&fit=crop",
    services: ["Corte", "Barba", "Sobrancelha"]
  },
  {
    id: 2,
    name: "The Gentleman's Cut",
    location: "Jardins, São Paulo - SP",
    rating: 5.0,
    reviews: 203,
    price: "$$$",
    openHours: "Seg-Sex: 10h-21h",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=300&fit=crop",
    services: ["Corte Premium", "Barba", "Tratamentos"]
  },
  {
    id: 3,
    name: "Urban Barbers",
    location: "Vila Mariana, São Paulo - SP",
    rating: 4.8,
    reviews: 89,
    price: "$$",
    openHours: "Seg-Sáb: 8h-19h",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400&h=300&fit=crop",
    services: ["Corte", "Barba", "Pigmentação"]
  },
  {
    id: 4,
    name: "Corte & Estilo",
    location: "Pinheiros, São Paulo - SP",
    rating: 4.7,
    reviews: 156,
    price: "$$",
    openHours: "Ter-Dom: 9h-20h",
    image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400&h=300&fit=crop",
    services: ["Corte", "Barba", "Coloração"]
  },
  {
    id: 5,
    name: "Master Barber Studio",
    location: "Moema, São Paulo - SP",
    rating: 4.9,
    reviews: 178,
    price: "$$$",
    openHours: "Seg-Sáb: 10h-22h",
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&h=300&fit=crop",
    services: ["Corte", "Barba", "Spa Capilar"]
  },
  {
    id: 6,
    name: "Barbearia Moderna",
    location: "Tatuapé, São Paulo - SP",
    rating: 4.6,
    reviews: 94,
    price: "$",
    openHours: "Seg-Sáb: 9h-19h",
    image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400&h=300&fit=crop",
    services: ["Corte", "Barba", "Sobrancelha"]
  },
  {
    id: 7,
    name: "Estilo & Classe",
    location: "Ipiranga, São Paulo - SP",
    rating: 4.8,
    reviews: 112,
    price: "$$",
    openHours: "Seg-Sex: 9h-20h",
    image: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?w=400&h=300&fit=crop",
    services: ["Corte", "Barba", "Relaxamento"]
  },
  {
    id: 8,
    name: "Royal Barber",
    location: "Mooca, São Paulo - SP",
    rating: 4.9,
    reviews: 145,
    price: "$$",
    openHours: "Ter-Sáb: 10h-21h",
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=400&h=300&fit=crop",
    services: ["Corte", "Barba", "Massagem"]
  }
];

export default function Barbearias() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [barbearias, setBarbearias] = useState()

  const filteredShops = barbearias ? barbearias.filter(shop =>
    shop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    shop.location.toLowerCase().includes(searchTerm.toLowerCase())
  ) : barberShopsEx.filter(shop =>
    shop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    shop.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const fetchBarbearias = async () => {
    try {
      const res = await api.get('/barber/get-all')
      if (res.status) {
        setBarbearias(res.data)
      }
    }catch(error){
      console.log(error)
    }
  }

  useEffect(() => {
    fetchBarbearias()
  }, [])

  return (
    <div className="min-h-screen">

      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Explore as Melhores Barbearias</h2>
          <p className="text-xl text-slate-300">Encontre o corte perfeito perto de você</p>
        </div>
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="flex gap-4 flex-wrap">
              <div className="flex-1 min-w-64 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar por nome ou localização..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-amber-500 transition"
                />
              </div>

              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition"
              >
                <option value="all">Todas as cidades</option>
                <option value="centro">Centro</option>
                <option value="jardins">Jardins</option>
                <option value="vila-mariana">Vila Mariana</option>
                <option value="pinheiros">Pinheiros</option>
              </select>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className="bg-amber-500 hover:bg-amber-600 text-black font-semibold px-6 py-3 rounded-lg transition flex items-center gap-2"
              >
                <Filter className="w-5 h-5" />
                Filtros
              </button>
            </div>

            {showFilters && (
              <Filtros />
            )}
          </div>
        </div>

        <div className="mb-6">
          <p className="text-slate-300 text-lg">
            Encontramos <span className="text-amber-500 font-semibold">{filteredShops.length}</span> barbearias para você
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredShops ? filteredShops.map((shop) => (
            <CardBarbearia key={shop.id} shop={shop} />
          )) : barberShopsEx.map((shop) => (
            <CardBarbearia key={shop.id} shop={shop} />
          ))
          }
        </div>
        {filteredShops.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-slate-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Nenhuma barbearia encontrada</h3>
            <p className="text-slate-400">Tente ajustar seus filtros de busca</p>
          </div>
        )}
      </div>
    </div>
  );
};
