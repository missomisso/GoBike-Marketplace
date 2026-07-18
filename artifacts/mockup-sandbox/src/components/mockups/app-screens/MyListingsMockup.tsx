import { MapPin, Edit3, Trash2, Eye } from 'lucide-react';
import { BikeIcon } from '../../BikeIcon';

const myListings = [
  { id: 1, title: "Specialized Allez Road Bike 2022", price: "S$850", status: "active", views: 42, image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=200&h=200&fit=crop", location: "East Coast", daysAgo: 3 },
  { id: 2, title: "Brompton M6L Folding Bike", price: "S$1,200", status: "active", views: 28, image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=200&h=200&fit=crop", location: "Orchard", daysAgo: 7 },
  { id: 3, title: "Giant Escape 3 City Bike", price: "S$350", status: "sold", views: 87, image: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=200&h=200&fit=crop", location: "Tampines", daysAgo: 21 },
];

const navItems = [
  { label: "Home", icon: "home", active: false },
  { label: "Browse", icon: "browse-bikes", active: false },
  { label: "Sell", icon: "list-your-bike", active: false, accent: true },
  { label: "Inbox", icon: "messages", active: false },
  { label: "Profile", icon: "profile", active: true },
];

export function MyListingsMockup() {
  return (
    <div className="flex items-center justify-center w-full min-h-screen bg-neutral-100 p-8">
      <div className="bg-gray-50 h-[844px] w-[390px] border-[8px] border-black rounded-[3rem] overflow-hidden flex flex-col relative font-sans shadow-2xl">
        {/* Status bar */}
        <div className="bg-[#0F172A] px-6 pt-3 pb-1 flex justify-between items-center text-white text-xs font-medium">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center"><span>●●●</span><span>WiFi</span><span>100%</span></div>
        </div>

        {/* Header */}
        <div className="bg-[#0F172A] px-4 pb-4 flex items-center justify-between">
          <div>
            <h1 className="text-white font-bold text-lg">My Listings</h1>
            <p className="text-gray-400 text-xs">{myListings.filter(l => l.status === 'active').length} active · {myListings.filter(l => l.status === 'sold').length} sold</p>
          </div>
          <button className="flex items-center gap-1.5 bg-[#d85e52] text-white text-xs font-bold px-3 py-2 rounded-xl">
            <BikeIcon name="list-your-bike" className="w-4 h-4" />
            New Listing
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pb-[70px]">
          {/* Stats Strip */}
          <div className="bg-white border-b border-gray-100 px-4 py-3 flex gap-4">
            {[
              { label: "Total Views", value: "157", icon: "my-listings" },
              { label: "Active", value: "2", icon: "list-your-bike" },
              { label: "Sold", value: "1", icon: "price-tag" },
            ].map(s => (
              <div key={s.label} className="flex-1 flex flex-col items-center gap-0.5">
                <BikeIcon name={s.icon} className="w-5 h-5 text-gray-400 mb-0.5" />
                <p className="text-lg font-bold text-gray-900">{s.value}</p>
                <p className="text-[10px] text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Listing Cards */}
          <div className="px-4 py-3 space-y-3">
            {myListings.map((listing) => (
              <div key={listing.id} className={`bg-white rounded-2xl overflow-hidden border ${listing.status === 'sold' ? 'border-gray-200 opacity-75' : 'border-gray-100'} shadow-sm`}>
                <div className="flex gap-3 p-3">
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-gray-100">
                    <img src={listing.image} alt={listing.title} className="w-full h-full object-cover" />
                    {listing.status === 'sold' && (
                      <div className="absolute inset-0 bg-gray-900/60 flex items-center justify-center">
                        <span className="text-white text-[10px] font-bold">SOLD</span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1 mb-1">
                      <p className="text-sm font-semibold text-gray-900 line-clamp-2 leading-tight flex-1">{listing.title}</p>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${listing.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {listing.status}
                      </span>
                    </div>
                    <p className="text-[#d85e52] font-bold text-base">{listing.price}</p>
                    <div className="flex items-center gap-3 mt-1.5 text-[10px] text-gray-400">
                      <span className="flex items-center gap-0.5"><MapPin className="w-3 h-3" />{listing.location}</span>
                      <span className="flex items-center gap-0.5"><Eye className="w-3 h-3" />{listing.views}</span>
                      <span>{listing.daysAgo}d ago</span>
                    </div>
                  </div>
                </div>
                {listing.status === 'active' && (
                  <div className="flex border-t border-gray-100">
                    <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs text-gray-600 font-medium border-r border-gray-100">
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs text-[#d85e52] font-medium">
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                )}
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
