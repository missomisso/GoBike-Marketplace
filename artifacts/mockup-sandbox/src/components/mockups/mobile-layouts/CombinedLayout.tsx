import React from 'react';
import { MapPin, ChevronDown, PlusCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BikeIcon } from '../../BikeIcon';

export function CombinedLayout() {
  const listings = [
    {
      id: 1,
      title: 'Trek Marlin 5 Gen 2',
      price: 'S$ 550',
      condition: 'Like New',
      conditionColor: 'bg-green-500',
      location: 'Tampines',
      timeAgo: '2h ago',
      seller: 'Alex W.',
      sellerInitials: 'AW',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    },
    {
      id: 2,
      title: 'Specialized Allez',
      price: 'S$ 1,200',
      condition: 'Lightly Used',
      conditionColor: 'bg-yellow-500',
      location: 'Clementi',
      timeAgo: '5h ago',
      seller: 'Ben L.',
      sellerInitials: 'BL',
      image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=400&h=400&fit=crop',
    },
    {
      id: 3,
      title: 'Brompton M6L',
      price: 'S$ 2,100',
      condition: 'Well Used',
      conditionColor: 'bg-orange-500',
      location: 'Tiong Bahru',
      timeAgo: '1d ago',
      seller: 'Chris T.',
      sellerInitials: 'CT',
      image: 'https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=400&h=400&fit=crop',
    },
    {
      id: 4,
      title: 'Fiido D11 Folding E-Bike',
      price: 'S$ 850',
      condition: 'Like New',
      conditionColor: 'bg-green-500',
      location: 'Punggol',
      timeAgo: '2d ago',
      seller: 'David K.',
      sellerInitials: 'DK',
      image: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=400&h=400&fit=crop',
    },
  ];

  const categories = [
    { name: 'Road', icon: 'road-bike' },
    { name: 'Gravel', icon: 'gravel-bike' },
    { name: 'Mountain', icon: 'mountain-bike' },
    { name: 'City', icon: 'city-commuter' },
    { name: 'Foldie', icon: 'foldie' },
    { name: 'E-Bikes', icon: 'e-bike' },
    { name: 'Kids', icon: 'kids-bike' },
  ];

  return (
    <div className="w-full max-w-[390px] mx-auto bg-slate-50 min-h-[100dvh] relative overflow-hidden flex flex-col font-sans text-slate-900">
      {/* ── Hero Panel (from SearchFirst) ── */}
      <div className="bg-[#0F172A] pt-12 pb-6 px-4 flex flex-col gap-4 rounded-b-3xl z-10 shadow-md">
        {/* Logo + Location */}
        <div className="flex justify-between items-center text-white">
          <div className="font-bold text-2xl tracking-tight flex items-center gap-2">
            <div className="bg-emerald-500 p-1.5 rounded-lg">
              <BikeIcon name="browse-bikes" className="w-5 h-5" />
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
            <BikeIcon name="search" className="w-5 h-5 text-slate-400" />
          </div>
          <Input
            type="text"
            placeholder="Search bikes, brands..."
            className="pl-10 pr-10 py-6 w-full bg-white border-0 shadow-sm rounded-xl text-base font-medium placeholder:text-slate-400"
          />
          <div className="absolute inset-y-0 right-2 flex items-center">
            <Button variant="ghost" size="icon" className="text-slate-400 rounded-lg">
              <BikeIcon name="filter" className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Category Chips */}
        <div className="flex overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] gap-3 pb-1 -mx-4 px-4 snap-x">
          {categories.map((cat, i) => (
            <button key={i} className="flex flex-col items-center gap-1 snap-start shrink-0">
              <div className="flex items-center justify-center p-0.5 bg-slate-800 text-white rounded-full border border-slate-700">
                <BikeIcon name={cat.icon} className="w-10 h-10" />
              </div>
              <span className="text-[10px] font-medium text-white/70 whitespace-nowrap">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
      {/* ── Scrollable Feed ── */}
      <div className="flex-1 overflow-y-auto pb-[80px] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="px-4 pt-4 pb-2">
          <div className="flex justify-between items-end mb-3">
            <h2 className="font-bold text-lg text-slate-800">Recent listings</h2>
            <button className="flex items-center gap-1 text-sm font-semibold text-slate-500">
              Newest <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {listings.map(listing => (
              <Card key={listing.id} className="overflow-hidden border-0 shadow-sm rounded-2xl bg-white">
                <div className="aspect-square relative overflow-hidden bg-slate-100">
                  <img src={listing.image} alt={listing.title} className="object-cover w-full h-full" />
                  <Badge className="absolute top-2 left-2 bg-white/90 text-slate-800 text-[10px] font-bold px-1.5 py-0.5 shadow-sm border-0 rounded-md flex items-center gap-1">
                    <span className={`w-1.5 h-1.5 rounded-full ${listing.conditionColor} inline-block`} />
                    {listing.condition}
                  </Badge>
                </div>
                <CardContent className="p-3">
                  <div className="font-bold text-base text-slate-900 truncate">{listing.price}</div>
                  <div className="text-sm font-medium text-slate-700 truncate mt-0.5">{listing.title}</div>
                  <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-slate-50">
                    <div className="w-5 h-5 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-[9px] font-semibold text-slate-600 shrink-0">
                      {listing.sellerInitials}
                    </div>
                    <span className="text-[11px] text-slate-400 truncate">{listing.seller}</span>
                    <span className="text-[11px] text-slate-400 shrink-0 ml-auto">{listing.timeAgo}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      {/* ── Fixed Bottom Nav (from BottomNavApp) ── */}
      <div className="bg-white border border-slate-200 flex justify-around items-end px-2 pb-2 absolute bottom-3 left-1/2 -translate-x-1/2 z-20 shadow-[0_-4px_6px_-1px_rgb(0,0,0,0.05)] rounded-2xl w-[300px]">
        <button className="flex items-center gap-0.5 min-w-[56px] pt-2 text-[#d85e52] justify-between flex-col text-[28px]">
          <BikeIcon name="home" className="w-6 h-6" />
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button className="flex flex-col items-center gap-0.5 min-w-[56px] pt-2 text-slate-400">
          <BikeIcon name="search" className="w-6 h-6" />
          <span className="text-[10px] font-medium">Search</span>
        </button>
        <button className="flex flex-col items-center gap-0.5 min-w-[56px] pt-2 text-slate-400">
          <div className="bg-[#d85e52] text-white rounded-full p-3 shadow-lg shadow-[#d85e52]/30 border-4 border-white -translate-y-4">
            <BikeIcon name="list-your-bike" className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-medium -mt-1">Sell</span>
        </button>
        <button className="flex flex-col items-center gap-0.5 min-w-[56px] pt-2 text-slate-400">
          <div className="relative">
            <BikeIcon name="messages" className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">3</span>
          </div>
          <span className="text-[10px] font-medium">Messages</span>
        </button>
        <button className="flex flex-col items-center gap-0.5 min-w-[56px] pt-2 text-slate-400">
          <BikeIcon name="profile" className="w-6 h-6" />
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </div>
    </div>
  );
}
