import { MapPin } from 'lucide-react';
import { BikeIcon } from '../../BikeIcon';

const listings = [
  { id: 1, title: "Giant Escape 3 City Bike", price: "S$350", condition: "Excellent", conditionColor: "bg-green-500", location: "Tampines", image: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=400&h=400&fit=crop" },
  { id: 2, title: "Trek Marlin 5 MTB", price: "S$480", condition: "Good", conditionColor: "bg-yellow-500", location: "Bukit Timah", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop" },
  { id: 3, title: "Specialized Allez Road", price: "S$850", condition: "Like New", conditionColor: "bg-green-500", location: "East Coast", image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=400&h=400&fit=crop" },
  { id: 4, title: "Brompton M6L Foldie", price: "S$1,200", condition: "Good", conditionColor: "bg-yellow-500", location: "Orchard", image: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=400&h=400&fit=crop" },
];

const categories = [
  { label: "MTB", icon: "mountain-bike" },
  { label: "Road", icon: "road-bike" },
  { label: "Gravel", icon: "gravel-bike" },
  { label: "Foldie", icon: "foldie" },
  { label: "eBike", icon: "e-bike" },
  { label: "City", icon: "city-commuter" },
];

const navItems = [
  { label: "Home", icon: "home", active: true },
  { label: "Browse", icon: "browse-bikes", active: false },
  { label: "Sell", icon: "list-your-bike", active: false, accent: true },
  { label: "Inbox", icon: "messages", active: false },
  { label: "Profile", icon: "profile", active: false },
];

export function HomeMockup() {
  return (
    <div className="flex items-center justify-center w-full min-h-screen bg-neutral-100 p-8">
      <div className="bg-gray-50 h-[844px] w-[390px] border-[8px] border-black rounded-[3rem] overflow-hidden flex flex-col relative font-sans shadow-2xl">
        {/* Status bar */}
        <div className="bg-[#0F172A] px-6 pt-3 pb-1 flex justify-between items-center text-white text-xs font-medium">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center"><span>●●●</span><span>WiFi</span><span>100%</span></div>
        </div>

        {/* Top Bar */}
        <div className="bg-[#0F172A] text-white px-4 pb-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-white shadow-sm text-sm">B</div>
            <span className="font-bold text-xl tracking-tight">BikeSwap</span>
          </div>
          <div className="flex gap-2 items-center">
            <button className="relative p-2 text-gray-300">
              <BikeIcon name="notifications" className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#d85e52] border border-[#0F172A] rounded-full"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-[#0fa3a3] flex items-center justify-center text-xs font-bold">JD</div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pb-[70px]">
          {/* Search Bar */}
          <div className="bg-white px-4 py-3 border-b border-gray-100">
            <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-3 py-2.5">
              <BikeIcon name="search" className="w-4 h-4 text-gray-400 shrink-0" />
              <span className="text-sm text-gray-400">Search bikes near you…</span>
            </div>
          </div>

          {/* Location + Categories */}
          <div className="bg-white px-4 py-3 shadow-sm mb-2">
            <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3">
              <MapPin className="w-3.5 h-3.5 text-[#0fa3a3]" />
              <span className="font-medium">Singapore (Islandwide)</span>
              <span className="text-[#0fa3a3] ml-auto text-xs font-semibold">Change</span>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-1 -mx-4 px-4">
              <button className="px-3 py-1 bg-[#0F172A] text-white rounded-full text-xs font-medium whitespace-nowrap">All</button>
              {categories.map((cat) => (
                <button key={cat.label} className="flex flex-col items-center gap-0.5 shrink-0">
                  <div className="flex items-center justify-center p-0.5 bg-white rounded-full border border-gray-200 shadow-sm">
                    <BikeIcon name={cat.icon} className="w-10 h-10" />
                  </div>
                  <span className="text-[9px] font-medium text-gray-500">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Featured Banner */}
          <div className="mx-4 mb-3 rounded-2xl overflow-hidden relative h-28">
            <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=300&fit=crop" className="w-full h-full object-cover" alt="featured" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center px-4">
              <div>
                <p className="text-white text-xs font-medium opacity-80">Featured</p>
                <p className="text-white text-sm font-bold">Top MTB Deals</p>
                <p className="text-emerald-400 text-xs font-semibold mt-0.5">From S$300 →</p>
              </div>
            </div>
          </div>

          {/* Listings Grid */}
          <div className="px-4">
            <div className="flex items-center justify-between mb-2.5">
              <h2 className="text-sm font-bold text-gray-900">Near You</h2>
              <span className="text-xs text-[#0fa3a3] font-semibold">See all</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {listings.map((item) => (
                <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
                  <div className="relative aspect-square">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    <div className="absolute top-2 left-2 bg-white/95 px-1.5 py-0.5 rounded text-[10px] font-medium flex items-center gap-1">
                      <span className={`w-1.5 h-1.5 rounded-full ${item.conditionColor}`}></span>
                      {item.condition}
                    </div>
                    <button className="absolute top-2 right-2 w-6 h-6 bg-white/90 rounded-full flex items-center justify-center">
                      <BikeIcon name="wishlist" className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="p-2.5">
                    <p className="text-xs font-semibold text-gray-900 line-clamp-2 leading-tight mb-1">{item.title}</p>
                    <p className="text-[#d85e52] font-bold text-sm">{item.price}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 text-gray-400" />
                      <span className="text-[10px] text-gray-400">{item.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Nav */}
        <div className="absolute bottom-0 left-0 right-0 bg-[#0F172A] border-t border-gray-800 flex items-center justify-around px-2 py-2 pb-4">
          {navItems.map(({ icon, label, active, accent }) => (
            <button key={label} className="flex flex-col items-center gap-0.5 px-3 py-1">
              {accent ? (
                <div className="w-10 h-10 -mt-5 rounded-full bg-[#d85e52] flex items-center justify-center shadow-lg border-2 border-[#0F172A]">
                  <BikeIcon name={icon} className="w-6 h-6" />
                </div>
              ) : (
                <BikeIcon name={icon} className={`w-5 h-5 ${active ? 'text-emerald-400' : 'text-gray-500'}`} />
              )}
              <span className={`text-[9px] font-medium ${accent ? 'text-[#d85e52]' : active ? 'text-emerald-400' : 'text-gray-500'}`}>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
