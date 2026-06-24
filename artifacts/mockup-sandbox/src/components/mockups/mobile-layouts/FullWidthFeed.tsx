import React from 'react';
import { MapPin } from 'lucide-react';
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { BikeIcon } from '../../BikeIcon';

const BIKES = [
  {
    id: 1,
    title: "Giant Escape 3 City Bike",
    price: "S$350",
    condition: "Like New",
    conditionColor: "bg-green-500",
    image: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=600&h=400&fit=crop",
    seller: { name: "Alex Tan", avatar: "AT", location: "Tampines" }
  },
  {
    id: 2,
    title: "Trek Marlin 5 Mountain Bike",
    price: "S$550",
    condition: "Good",
    conditionColor: "bg-blue-500",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
    seller: { name: "Sarah Lee", avatar: "SL", location: "Bukit Timah" }
  },
  {
    id: 3,
    title: "Specialized Allez Road Bike",
    price: "S$1,200",
    condition: "Excellent",
    conditionColor: "bg-green-400",
    image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=600&h=400&fit=crop",
    seller: { name: "Jason Lim", avatar: "JL", location: "East Coast" }
  },
  {
    id: 4,
    title: "Decathlon Riverside E-Bike",
    price: "S$850",
    condition: "Fair",
    conditionColor: "bg-yellow-500",
    image: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=600&h=400&fit=crop",
    seller: { name: "Michelle Ng", avatar: "MN", location: "Jurong East" }
  }
];

const FILTERS = [
  { label: "All", icon: null },
  { label: "Road", icon: "road-bike" },
  { label: "Mountain", icon: "mountain-bike" },
  { label: "City", icon: "city-commuter" },
  { label: "E-Bikes", icon: "e-bike" },
  { label: "Foldable", icon: "browse-bikes" },
];

export function FullWidthFeed() {
  return (
    <div className="bg-white min-h-[100dvh] flex flex-col font-sans max-w-[390px] mx-auto w-full relative border-x border-gray-200">
      {/* Top Bar - Sticky */}
      <div className="sticky top-0 z-20 bg-white border-b border-gray-100 shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold tracking-tight text-gray-900">BikeSwap</h1>
          <div className="flex items-center gap-4 text-gray-600">
            <BikeIcon name="search" className="w-6 h-6" />
          </div>
        </div>
        
        {/* Filter Pills */}
        <div className="flex items-center gap-2 px-4 py-3 overflow-x-auto border-t border-gray-50" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          <button className="flex-shrink-0 flex items-center justify-center p-2 rounded-full border border-gray-200 text-gray-700 bg-white">
            <BikeIcon name="filter" className="w-4 h-4" />
          </button>
          {FILTERS.map((f, i) => (
            <button
              key={f.label}
              className={`flex-shrink-0 flex items-center justify-center rounded-full border ${
                f.icon
                  ? 'p-3'
                  : 'px-4 py-1.5 text-sm font-medium'
              } ${
                i === 0
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-700 border-gray-200'
              }`}
            >
              {f.icon
                ? <BikeIcon name={f.icon} className="w-6 h-6" />
                : f.label
              }
            </button>
          ))}
        </div>
      </div>

      {/* Feed */}
      <div className="flex flex-col flex-1 bg-gray-50 pb-8">
        {BIKES.map((bike) => (
          <div key={bike.id} className="flex flex-col bg-white mb-3 border-y border-gray-200 first:border-t-0 shadow-sm">
            {/* Image (3:2 ratio) */}
            <div className="relative w-full aspect-[3/2] bg-gray-100">
              <img src={bike.image} alt={bike.title} className="w-full h-full object-cover" />
            </div>
            
            {/* Details */}
            <div className="p-4 flex flex-col gap-3">
              <div className="flex justify-between items-start">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${bike.conditionColor}`}></span>
                    <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">{bike.condition}</span>
                  </div>
                  <h2 className="text-base font-semibold text-gray-900 line-clamp-1 leading-tight">{bike.title}</h2>
                </div>
                <span className="text-lg font-bold text-green-600 ml-2 whitespace-nowrap">{bike.price}</span>
              </div>
              
              {/* Seller Row */}
              <div className="flex items-center justify-between pt-3 mt-1 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <Avatar className="w-8 h-8 border border-gray-100">
                    <AvatarFallback className="bg-gray-100 text-gray-600 text-xs">{bike.seller.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-gray-900 leading-none mb-1">{bike.seller.name}</span>
                    <div className="flex items-center text-gray-500 text-xs gap-1">
                      <MapPin className="w-3 h-3" />
                      {bike.seller.location}
                    </div>
                  </div>
                </div>
                <button className="p-2 -mr-2 text-gray-400">
                  <BikeIcon name="wishlist" className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
