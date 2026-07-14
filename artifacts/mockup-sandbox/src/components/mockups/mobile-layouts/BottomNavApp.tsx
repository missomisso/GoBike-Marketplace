import React from 'react';
import { MapPin } from 'lucide-react';
import { BikeIcon } from '../../BikeIcon';

export function BottomNavApp() {
  const listings = [
    {
      id: 1,
      title: "Giant Escape 3 City Bike",
      price: "$350",
      condition: "Excellent",
      conditionColor: "bg-green-500",
      location: "Tampines",
      image: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=400&h=400&fit=crop",
      seller: "Alex W.",
      sellerInitials: "AW"
    },
    {
      id: 2,
      title: "Trek Marlin 5 MTB",
      price: "$480",
      condition: "Good",
      conditionColor: "bg-yellow-500",
      location: "Bukit Timah",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
      seller: "Ben L.",
      sellerInitials: "BL"
    },
    {
      id: 3,
      title: "Specialized Allez Road",
      price: "$850",
      condition: "Like New",
      conditionColor: "bg-green-500",
      location: "East Coast",
      image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=400&h=400&fit=crop",
      seller: "Chris T.",
      sellerInitials: "CT"
    },
    {
      id: 4,
      title: "Xiaomi Himo Z20 eBike",
      price: "$600",
      condition: "Fair",
      conditionColor: "bg-orange-500",
      location: "Jurong East",
      image: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=400&h=400&fit=crop",
      seller: "David K.",
      sellerInitials: "DK"
    }
  ];

  const categories = [
    { label: "MTB", icon: "mountain-bike" },
    { label: "Road", icon: "road-bike" },
    { label: "Gravel", icon: "gravel-bike" },
    { label: "Foldie", icon: "foldie" },
    { label: "eBike", icon: "e-bike" },
    { label: "City", icon: "city-commuter" },
    { label: "Kids", icon: "kids-bike" },
    { label: "BMX", icon: "bmx" },
  ];

  return (
    <div className="flex items-center justify-center w-full min-h-screen bg-neutral-100 p-8">
      <div className="bg-gray-50 h-[844px] w-[390px] border-[8px] border-black rounded-[3rem] overflow-hidden flex flex-col relative font-sans shadow-2xl">
        {/* Top Bar */}
        <div className="bg-[#0F172A] text-white px-4 pt-12 pb-4 flex justify-between items-center sticky top-0 z-20 shadow-md">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center font-bold text-white shadow-sm">B</div>
            <span className="font-bold text-xl tracking-tight">BikeSwap</span>
          </div>
          <button className="relative p-2 text-gray-300">
            <BikeIcon name="notifications" className="w-6 h-6" />
            <span className="absolute top-1.5 right-2 w-2.5 h-2.5 bg-green-500 border-2 border-[#0F172A] rounded-full"></span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pb-[90px] no-scrollbar">
          {/* Near You / Categories */}
          <div className="bg-white px-4 py-4 shadow-sm mb-2">
            <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-3 font-medium">
              <MapPin className="w-4 h-4 text-gray-400" />
              <span>Singapore (Islandwide)</span>
            </div>
            
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4">
              <button className="px-4 py-1.5 bg-[#0F172A] text-white rounded-full text-sm font-medium whitespace-nowrap shadow-sm">
                All Bikes
              </button>
              {categories.map((cat) => (
                <button key={cat.label} className="flex flex-col items-center gap-1 shrink-0">
                  <div className="flex items-center justify-center p-0.5 bg-white text-gray-700 rounded-full border border-gray-200 shadow-sm">
                    <BikeIcon name={cat.icon} className="w-10 h-10" />
                  </div>
                  <span className="text-[10px] font-medium text-gray-500 whitespace-nowrap">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Listings Grid */}
          <div className="px-4 py-2">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Recommended for You</h2>
            
            <div className="grid grid-cols-2 gap-3">
              {listings.map((item) => (
                <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 flex flex-col cursor-pointer">
                  <div className="relative aspect-square">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    <div className="absolute top-2 left-2 bg-white/95 backdrop-blur-sm px-2 py-0.5 rounded-md text-xs font-medium flex items-center gap-1.5 shadow-sm">
                      <span className={`w-1.5 h-1.5 rounded-full ${item.conditionColor}`}></span>
                      {item.condition}
                    </div>
                  </div>
                  <div className="p-3 flex flex-col flex-1">
                    <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 leading-tight mb-1">{item.title}</h3>
                    <p className="text-green-600 font-bold mt-auto mb-2">{item.price}</p>
                    
                    <div className="flex items-center gap-2 mt-auto pt-2 border-t border-gray-50">
                      <div className="w-5 h-5 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-[10px] font-medium text-gray-600">
                        {item.sellerInitials}
                      </div>
                      <span className="text-xs text-gray-500 truncate">{item.seller}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Nav */}
        <div className="bg-white border-t border-gray-200 flex justify-around items-end px-2 pb-2 absolute bottom-0 left-0 right-0 z-20 pb-safe shadow-[0_-4px_6px_-1px_rgb(0,0,0,0.05)]">
          <button className="flex flex-col items-center gap-0.5 min-w-[56px] pt-2 text-[#d85e52]">
            <BikeIcon name="home" className="w-6 h-6" />
            <span className="text-[10px] font-medium">Home</span>
          </button>
          <button className="flex flex-col items-center gap-0.5 min-w-[56px] pt-2 text-gray-400">
            <BikeIcon name="search" className="w-6 h-6" />
            <span className="text-[10px] font-medium">Search</span>
          </button>
          <button className="flex flex-col items-center gap-0.5 min-w-[56px] pt-2 text-gray-400">
            <div className="bg-[#d85e52] text-white rounded-full p-3 shadow-lg shadow-[#d85e52]/30 border-4 border-white -translate-y-4">
              <BikeIcon name="list-your-bike" className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-medium -mt-1">Sell</span>
          </button>
          <button className="flex flex-col items-center gap-0.5 min-w-[56px] pt-2 text-gray-400">
            <div className="relative">
              <BikeIcon name="messages" className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">3</span>
            </div>
            <span className="text-[10px] font-medium">Messages</span>
          </button>
          <button className="flex flex-col items-center gap-0.5 min-w-[56px] pt-2 text-gray-400">
            <BikeIcon name="profile" className="w-6 h-6" />
            <span className="text-[10px] font-medium">Profile</span>
          </button>
        </div>

        <style dangerouslySetInnerHTML={{__html: `
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          .pb-safe { padding-bottom: calc(env(safe-area-inset-bottom, 20px) + 8px); }
        `}} />
      </div>
    </div>
  );
}
