import { MapPin, ChevronDown } from 'lucide-react';
import { BikeIcon } from '../../BikeIcon';

const listings = [
  { id: 1, title: "Trek Marlin 5 MTB 2023", price: "S$480", condition: "Good", conditionColor: "bg-yellow-500", location: "Bukit Timah", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop" },
  { id: 2, title: "Specialized Allez Road Bike", price: "S$850", condition: "Like New", conditionColor: "bg-green-500", location: "East Coast", image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=400&h=400&fit=crop" },
  { id: 3, title: "Giant Defy Advanced Road", price: "S$1,400", condition: "Excellent", conditionColor: "bg-green-500", location: "Clementi", image: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=400&h=400&fit=crop" },
  { id: 4, title: "Cannondale Topstone Gravel", price: "S$2,100", condition: "Like New", conditionColor: "bg-green-500", location: "Novena", image: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=400&h=400&fit=crop" },
  { id: 5, title: "Scott Spark MTB 900", price: "S$3,200", condition: "Good", conditionColor: "bg-yellow-500", location: "Yishun", image: "https://images.unsplash.com/photo-1622138341982-e13de4e8a461?w=400&h=400&fit=crop" },
  { id: 6, title: "Brompton M6L Folding Bike", price: "S$1,200", condition: "Good", conditionColor: "bg-yellow-500", location: "Orchard", image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=400&fit=crop" },
];

const categories = [
  { label: "All", icon: null, active: false },
  { label: "MTB", icon: "mountain-bike", active: false },
  { label: "Road", icon: "road-bike", active: true },
  { label: "Gravel", icon: "gravel-bike", active: false },
  { label: "Foldie", icon: "foldie", active: false },
  { label: "eBike", icon: "e-bike", active: false },
];

const navItems = [
  { label: "Home", icon: "home", active: false },
  { label: "Browse", icon: "browse-bikes", active: true },
  { label: "Sell", icon: "list-your-bike", active: false, accent: true },
  { label: "Inbox", icon: "messages", active: false },
  { label: "Profile", icon: "profile", active: false },
];

export function BrowseMockup() {
  return (
    <div className="flex items-center justify-center w-full min-h-screen bg-neutral-100 p-8">
      <div className="bg-gray-50 h-[844px] w-[390px] border-[8px] border-black rounded-[3rem] overflow-hidden flex flex-col relative font-sans shadow-2xl">
        {/* Status bar */}
        <div className="bg-[#0F172A] px-6 pt-3 pb-1 flex justify-between items-center text-white text-xs font-medium">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center"><span>●●●</span><span>WiFi</span><span>100%</span></div>
        </div>

        {/* Search Header */}
        <div className="bg-[#0F172A] px-4 pb-4">
          <h1 className="text-white font-bold text-lg mb-3">Browse Bikes</h1>
          <div className="flex gap-2">
            <div className="flex-1 flex items-center gap-2 bg-white/10 rounded-xl px-3 py-2.5 border border-white/20">
              <BikeIcon name="search" className="w-4 h-4 text-gray-400 shrink-0" />
              <span className="text-sm text-gray-400">Road bikes…</span>
            </div>
            <button className="bg-[#d85e52] rounded-xl px-3 flex items-center gap-1.5">
              <BikeIcon name="filter" className="w-4 h-4 text-white" />
              <span className="text-white text-xs font-semibold">Filters</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pb-[70px]">
          {/* Category Chips with BikeIcon */}
          <div className="bg-white border-b border-gray-100 px-4 py-3">
            <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-4 px-4">
              <button className="px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap border bg-white text-gray-600 border-gray-200">
                All
              </button>
              {categories.filter(c => c.icon).map((cat) => (
                <button key={cat.label} className="flex flex-col items-center gap-0.5 shrink-0">
                  <div className={`flex items-center justify-center p-0.5 rounded-full border shadow-sm ${cat.active ? 'border-[#d85e52] bg-[#d85e52]/5' : 'border-gray-200 bg-white'}`}>
                    <BikeIcon name={cat.icon!} className="w-10 h-10" />
                  </div>
                  <span className={`text-[9px] font-semibold ${cat.active ? 'text-[#d85e52]' : 'text-gray-500'}`}>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sort + Count */}
          <div className="px-4 py-2.5 flex items-center justify-between">
            <span className="text-xs text-gray-500 font-medium">68 bikes found</span>
            <button className="flex items-center gap-1 text-xs text-gray-700 font-semibold border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white">
              <span>Newest</span><ChevronDown className="w-3 h-3" />
            </button>
          </div>

          {/* Active Filters */}
          <div className="px-4 mb-2 flex gap-2 flex-wrap">
            {["Road", "S$400–S$2k", "Good+"].map(f => (
              <span key={f} className="text-[10px] bg-[#0fa3a3]/10 text-[#0fa3a3] font-semibold px-2 py-0.5 rounded-full border border-[#0fa3a3]/30">
                {f} ×
              </span>
            ))}
          </div>

          {/* Listings Grid */}
          <div className="px-4 grid grid-cols-2 gap-3">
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
