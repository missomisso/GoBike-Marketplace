import { TrendingUp, Trash2, ChevronRight, MoreVertical } from 'lucide-react';
import { BikeIcon } from '../../BikeIcon';

const recentUsers = [
  { name: "Jamie Doe", email: "jamie@email.com", role: "user", joined: "Today", initials: "JD", color: "bg-[#0fa3a3]" },
  { name: "Chris Tan", email: "chris@email.com", role: "user", joined: "Yesterday", initials: "CT", color: "bg-violet-500" },
  { name: "Alex Wong", email: "alex@email.com", role: "admin", joined: "Jul 14", initials: "AW", color: "bg-[#d85e52]" },
];

const recentListings = [
  { title: "Specialized Allez Road", price: "S$850", status: "active", category: "Road", icon: "road-bike" },
  { title: "Trek Marlin 5 MTB", price: "S$480", status: "active", category: "MTB", icon: "mountain-bike" },
  { title: "Brompton M6L Folding", price: "S$1,200", status: "sold", category: "Foldie", icon: "foldie" },
];

export function AdminMockup() {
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
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#d85e52] flex items-center justify-center">
              <BikeIcon name="bike-lock" className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-white font-bold text-base">Admin Dashboard</h1>
              <p className="text-gray-400 text-[10px]">BikeSwap Platform</p>
            </div>
          </div>
          <span className="text-[10px] bg-green-500/20 text-green-400 font-bold px-2 py-0.5 rounded-full border border-green-500/30">All Systems</span>
        </div>

        <div className="flex-1 overflow-y-auto pb-4">
          {/* Stats Grid */}
          <div className="px-4 py-3 grid grid-cols-2 gap-3">
            {[
              { label: "Total Users", value: "247", icon: "profile", bg: "bg-blue-50", delta: "+12 this week" },
              { label: "Listings", value: "1,043", icon: "my-listings", bg: "bg-emerald-50", delta: "+34 this week" },
              { label: "Messages", value: "3,891", icon: "messages", bg: "bg-violet-50", delta: "+128 today" },
              { label: "Platform", value: "Live", icon: "verified-seller", bg: "bg-green-50", delta: "All systems OK" },
            ].map(({ label, value, icon, bg, delta }) => (
              <div key={label} className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm">
                <div className={`w-8 h-8 ${bg} rounded-xl flex items-center justify-center mb-2`}>
                  <BikeIcon name={icon} className="w-4 h-4" />
                </div>
                <p className="text-xl font-bold text-gray-900">{value}</p>
                <p className="text-[10px] text-gray-500 font-medium">{label}</p>
                <p className="text-[9px] text-gray-400 mt-0.5">{delta}</p>
              </div>
            ))}
          </div>

          {/* Recent Users */}
          <div className="bg-white mx-4 mb-3 rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-4 py-3 flex items-center justify-between border-b border-gray-50">
              <h3 className="text-sm font-bold text-gray-900">Recent Users</h3>
              <span className="text-xs text-[#0fa3a3] font-semibold">View all</span>
            </div>
            {recentUsers.map((user, i) => (
              <div key={i} className={`px-4 py-3 flex items-center gap-3 ${i < recentUsers.length - 1 ? 'border-b border-gray-50' : ''}`}>
                <div className={`w-9 h-9 rounded-full ${user.color} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                  {user.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs font-semibold text-gray-900">{user.name}</p>
                    {user.role === 'admin' && (
                      <span className="text-[8px] bg-[#d85e52]/10 text-[#d85e52] font-bold px-1.5 py-0.5 rounded border border-[#d85e52]/30 flex items-center gap-0.5">
                        <BikeIcon name="bike-lock" className="w-2.5 h-2.5" />
                        ADMIN
                      </span>
                    )}
                    {user.role === 'user' && (
                      <BikeIcon name="verified-seller" className="w-3.5 h-3.5 text-blue-500" />
                    )}
                  </div>
                  <p className="text-[10px] text-gray-500 truncate">{user.email}</p>
                </div>
                <span className="text-[10px] text-gray-400">{user.joined}</span>
                <button className="p-1">
                  <MoreVertical className="w-3.5 h-3.5 text-gray-400" />
                </button>
              </div>
            ))}
          </div>

          {/* Recent Listings */}
          <div className="bg-white mx-4 rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-4 py-3 flex items-center justify-between border-b border-gray-50">
              <h3 className="text-sm font-bold text-gray-900">Recent Listings</h3>
              <span className="text-xs text-[#0fa3a3] font-semibold">View all</span>
            </div>
            {recentListings.map((listing, i) => (
              <div key={i} className={`px-4 py-3 flex items-center gap-3 ${i < recentListings.length - 1 ? 'border-b border-gray-50' : ''}`}>
                <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                  <BikeIcon name={listing.icon} className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-900 truncate">{listing.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-[#d85e52] font-bold">{listing.price}</span>
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${listing.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {listing.status}
                    </span>
                  </div>
                </div>
                <button className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center">
                  <Trash2 className="w-3.5 h-3.5 text-red-500" />
                </button>
              </div>
            ))}
          </div>

          {/* Quick Links */}
          <div className="mx-4 mt-3 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {[
              { label: "Manage Users", icon: "profile" },
              { label: "Manage Listings", icon: "my-listings" },
              { label: "Platform Settings", icon: "settings" },
            ].map((item, i) => (
              <button key={i} className={`w-full px-4 py-3.5 flex items-center gap-3 ${i < 2 ? 'border-b border-gray-50' : ''}`}>
                <div className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center">
                  <BikeIcon name={item.icon} className="w-4 h-4" />
                </div>
                <span className="flex-1 text-sm font-semibold text-gray-900 text-left">{item.label}</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
