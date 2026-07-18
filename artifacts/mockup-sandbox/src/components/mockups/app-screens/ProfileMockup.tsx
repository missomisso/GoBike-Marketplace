import { Star, ChevronRight, LogOut } from 'lucide-react';
import { BikeIcon } from '../../BikeIcon';

const myListingPreviews = [
  { id: 1, title: "Specialized Allez Road", price: "S$850", image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=100&h=100&fit=crop", status: "active" },
  { id: 2, title: "Brompton M6L", price: "S$1,200", image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=100&h=100&fit=crop", status: "active" },
  { id: 3, title: "Giant Escape 3", price: "S$350", image: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=100&h=100&fit=crop", status: "sold" },
];

const navItems = [
  { label: "Home", icon: "home", active: false },
  { label: "Browse", icon: "browse-bikes", active: false },
  { label: "Sell", icon: "list-your-bike", active: false, accent: true },
  { label: "Inbox", icon: "messages", active: false },
  { label: "Profile", icon: "profile", active: true },
];

export function ProfileMockup() {
  return (
    <div className="flex items-center justify-center w-full min-h-screen bg-neutral-100 p-8">
      <div className="bg-gray-50 h-[844px] w-[390px] border-[8px] border-black rounded-[3rem] overflow-hidden flex flex-col relative font-sans shadow-2xl">
        {/* Status bar */}
        <div className="bg-[#0F172A] px-6 pt-3 pb-1 flex justify-between items-center text-white text-xs font-medium">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center"><span>●●●</span><span>WiFi</span><span>100%</span></div>
        </div>

        {/* Profile Header */}
        <div className="bg-[#0F172A] px-4 pb-6 pt-2 flex items-start justify-between">
          <div className="flex gap-3 items-center">
            <div className="w-16 h-16 rounded-full bg-[#0fa3a3] flex items-center justify-center text-white font-bold text-xl border-2 border-emerald-400">JD</div>
            <div>
              <h1 className="text-white font-bold text-lg">Jamie Doe</h1>
              <p className="text-gray-400 text-xs">@jamiedoe · Member since 2024</p>
              <div className="flex items-center gap-1 mt-1">
                {[1,2,3,4,5].map(s => <Star key={s} className={`w-3 h-3 ${s<=4?'text-yellow-400 fill-yellow-400':'text-gray-600'}`} />)}
                <span className="text-gray-400 text-[10px] ml-0.5">4.8 · 12 reviews</span>
              </div>
            </div>
          </div>
          <button className="p-2 text-gray-400">
            <BikeIcon name="settings" className="w-5 h-5" />
          </button>
        </div>

        {/* Stats */}
        <div className="bg-white mx-4 -mt-4 rounded-2xl shadow-sm border border-gray-100 flex divide-x divide-gray-100">
          {[
            { label: "Sold", value: "1", icon: "price-tag" },
            { label: "Listings", value: "2", icon: "my-listings" },
            { label: "Reviews", value: "12", icon: "reviews" },
            { label: "Chats", value: "5", icon: "messages" },
          ].map(({ label, value, icon }) => (
            <div key={label} className="flex-1 flex flex-col items-center py-3 gap-0.5">
              <BikeIcon name={icon} className="w-4 h-4 text-gray-400 mb-0.5" />
              <p className="text-base font-bold text-gray-900">{value}</p>
              <p className="text-[9px] text-gray-500">{label}</p>
            </div>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto pb-[70px] mt-3">
          {/* Trust Badges */}
          <div className="px-4 mb-3 flex gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[10px] font-bold bg-blue-50 text-blue-700 border-blue-200">
              <BikeIcon name="verified-seller" className="w-3.5 h-3.5" />
              ID Verified
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[10px] font-bold bg-green-50 text-green-700 border-green-200">
              <BikeIcon name="bike-lock" className="w-3.5 h-3.5" />
              Active Seller
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[10px] font-bold bg-yellow-50 text-yellow-700 border-yellow-200">
              <BikeIcon name="helmet" className="w-3.5 h-3.5" />
              Safe Trader
            </div>
          </div>

          {/* My Listings Preview */}
          <div className="bg-white px-4 py-3 mb-2">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-gray-900">My Listings</h3>
              <span className="text-xs text-[#0fa3a3] font-semibold">See all</span>
            </div>
            <div className="flex gap-2.5">
              {myListingPreviews.map((l) => (
                <div key={l.id} className="flex-1 relative">
                  <div className="aspect-square rounded-xl overflow-hidden bg-gray-100">
                    <img src={l.image} alt={l.title} className="w-full h-full object-cover" />
                    {l.status === 'sold' && (
                      <div className="absolute inset-0 rounded-xl bg-gray-900/50 flex items-center justify-center">
                        <span className="text-white text-[9px] font-bold">SOLD</span>
                      </div>
                    )}
                  </div>
                  <p className="text-[9px] font-semibold text-gray-800 mt-1 line-clamp-1">{l.title}</p>
                  <p className="text-[10px] font-bold text-[#d85e52]">{l.price}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Settings Menu */}
          <div className="bg-white divide-y divide-gray-50">
            {[
              { label: "Account Settings", sub: "Email, password, notifications", icon: "settings" },
              { label: "Saved Listings", sub: "Your wishlist & bookmarks", icon: "wishlist" },
              { label: "Secure Payments", sub: "PayNow, bank transfer", icon: "secure-pay" },
              { label: "Help & Support", sub: "FAQ, contact us", icon: "verified-seller" },
            ].map(item => (
              <button key={item.label} className="w-full px-4 py-3.5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                  <BikeIcon name={item.icon} className="w-4 h-4" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                  <p className="text-[10px] text-gray-500">{item.sub}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
              </button>
            ))}
            <button className="w-full px-4 py-3.5 flex items-center gap-3 text-[#d85e52]">
              <div className="w-8 h-8 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
                <LogOut className="w-4 h-4 text-[#d85e52]" />
              </div>
              <span className="text-sm font-semibold">Sign Out</span>
            </button>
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
