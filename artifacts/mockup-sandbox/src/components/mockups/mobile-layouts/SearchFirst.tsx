import React from 'react';
import { Search, MapPin, SlidersHorizontal, ChevronDown, Plus, Bike, Zap, Mountain, Navigation, ShieldCheck } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function SearchFirst() {
  // realistic Singapore bike data
  const listings = [
    {
      id: 1,
      title: 'Trek Marlin 5 Gen 2',
      price: 'S$ 550',
      condition: 'Like New',
      location: 'Tampines',
      timeAgo: '2h ago',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop' // mountain bike
    },
    {
      id: 2,
      title: 'Specialized Allez',
      price: 'S$ 1,200',
      condition: 'Lightly Used',
      location: 'Clementi',
      timeAgo: '5h ago',
      image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=400&h=400&fit=crop' // road bike
    },
    {
      id: 3,
      title: 'Brompton M6L',
      price: 'S$ 2,100',
      condition: 'Well Used',
      location: 'Tiong Bahru',
      timeAgo: '1d ago',
      image: 'https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=400&h=400&fit=crop' // city bike
    },
    {
      id: 4,
      title: 'Fiido D11 Folding E-Bike',
      price: 'S$ 850',
      condition: 'Like New',
      location: 'Punggol',
      timeAgo: '2d ago',
      image: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=400&h=400&fit=crop' // ebike
    }
  ];

  const categories = [
    { name: 'Road', icon: <Navigation className="w-4 h-4 mr-2" /> },
    { name: 'Mountain', icon: <Mountain className="w-4 h-4 mr-2" /> },
    { name: 'City / Foldie', icon: <Bike className="w-4 h-4 mr-2" /> },
    { name: 'E-Bikes', icon: <Zap className="w-4 h-4 mr-2" /> },
    { name: 'Parts', icon: <ShieldCheck className="w-4 h-4 mr-2" /> },
  ];

  return (
    <div className="w-full max-w-[390px] mx-auto bg-slate-50 min-h-[100dvh] relative overflow-hidden flex flex-col font-sans text-slate-900 shadow-xl sm:border sm:border-slate-200">
      {/* Hero Panel */}
      <div className="bg-[#0F172A] pt-12 pb-6 px-4 flex flex-col gap-5 rounded-b-3xl">
        <div className="flex justify-between items-center text-white">
          <div className="font-bold text-2xl tracking-tight flex items-center gap-2">
            <div className="bg-emerald-500 p-1.5 rounded-lg">
              <Bike className="w-5 h-5 text-[#0F172A]" />
            </div>
            BikeSwap
          </div>
          <div className="flex items-center gap-1 text-sm font-medium text-slate-300">
            <MapPin className="w-4 h-4" /> SG
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <Input 
            type="text" 
            placeholder="Search bikes, brands..." 
            className="pl-10 pr-10 py-6 w-full bg-white border-0 shadow-sm rounded-xl text-base font-medium placeholder:text-slate-400"
          />
          <div className="absolute inset-y-0 right-2 flex items-center">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-[#0F172A] hover:bg-slate-100 rounded-lg">
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Category Chips */}
        <div className="flex overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] gap-3 pb-2 -mx-4 px-4 snap-x">
          {categories.map((cat, i) => (
            <button key={i} className="flex items-center whitespace-nowrap px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-full transition-colors snap-start border border-slate-700">
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 pb-24 flex flex-col gap-4">
        {/* Section Header */}
        <div className="flex justify-between items-end">
          <h2 className="font-bold text-lg text-slate-800">Recent listings</h2>
          <button className="flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors">
            Newest <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-2 gap-3">
          {listings.map(listing => (
            <Card key={listing.id} className="overflow-hidden border-0 shadow-sm rounded-2xl bg-white hover:shadow-md transition-shadow">
              <div className="aspect-square relative overflow-hidden bg-slate-100">
                <img src={listing.image} alt={listing.title} className="object-cover w-full h-full" />
                <Badge className="absolute top-2 left-2 bg-white/90 hover:bg-white text-slate-800 text-[10px] font-bold px-1.5 py-0.5 shadow-sm border-0 rounded-md">
                  {listing.condition}
                </Badge>
              </div>
              <CardContent className="p-3">
                <div className="font-bold text-base text-slate-900 truncate">{listing.price}</div>
                <div className="text-sm font-medium text-slate-700 truncate mt-0.5">{listing.title}</div>
                <div className="flex justify-between items-center mt-2 text-[11px] font-medium text-slate-400">
                  <span className="truncate">{listing.location}</span>
                  <span className="shrink-0">{listing.timeAgo}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <button className="absolute bottom-6 right-6 w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-105 z-10">
        <Plus className="w-6 h-6 stroke-[3]" />
      </button>

    </div>
  );
}
