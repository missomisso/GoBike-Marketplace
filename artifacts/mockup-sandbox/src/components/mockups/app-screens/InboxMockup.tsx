import { Search, Check, CheckCheck } from 'lucide-react';

const conversations = [
  {
    id: 1,
    name: "Chris Tan",
    initials: "CT",
    color: "bg-[#0fa3a3]",
    listingTitle: "Specialized Allez Road Bike",
    lastMessage: "Saturday 9am works for me! See you at Car Park C.",
    time: "10:35",
    unread: 0,
    image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=60&h=60&fit=crop",
    status: "delivered",
  },
  {
    id: 2,
    name: "Alex Wong",
    initials: "AW",
    color: "bg-violet-500",
    listingTitle: "Trek Marlin 5 MTB 2023",
    lastMessage: "Is the bike still available?",
    time: "Yesterday",
    unread: 2,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=60&h=60&fit=crop",
    status: "unread",
  },
  {
    id: 3,
    name: "Ben Lim",
    initials: "BL",
    color: "bg-orange-500",
    listingTitle: "Brompton M6L Folding Bike",
    lastMessage: "Can you do S$1,100?",
    time: "Mon",
    unread: 1,
    image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=60&h=60&fit=crop",
    status: "unread",
  },
  {
    id: 4,
    name: "Diana Koh",
    initials: "DK",
    color: "bg-pink-500",
    listingTitle: "Giant Escape 3 City Bike",
    lastMessage: "Great, thanks for the fast delivery!",
    time: "Jul 12",
    unread: 0,
    image: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=60&h=60&fit=crop",
    status: "read",
  },
  {
    id: 5,
    name: "Eric Seah",
    initials: "ES",
    color: "bg-emerald-600",
    listingTitle: "Cannondale Topstone Gravel",
    lastMessage: "I'll pass, thanks for your time.",
    time: "Jul 9",
    unread: 0,
    image: "https://images.unsplash.com/photo-1622138341982-e13de4e8a461?w=60&h=60&fit=crop",
    status: "read",
  },
];

export function InboxMockup() {
  return (
    <div className="flex items-center justify-center w-full min-h-screen bg-neutral-100 p-8">
      <div className="bg-gray-50 h-[844px] w-[390px] border-[8px] border-black rounded-[3rem] overflow-hidden flex flex-col relative font-sans shadow-2xl">
        {/* Status bar */}
        <div className="bg-[#0F172A] px-6 pt-3 pb-1 flex justify-between items-center text-white text-xs font-medium">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center"><span>●●●</span><span>WiFi</span><span>100%</span></div>
        </div>

        {/* Header */}
        <div className="bg-[#0F172A] px-4 pb-4">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-white font-bold text-lg">Inbox</h1>
            <span className="bg-[#d85e52] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">3 new</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 rounded-xl px-3 py-2 border border-white/20">
            <Search className="w-4 h-4 text-gray-400 shrink-0" />
            <span className="text-sm text-gray-400">Search messages…</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pb-[70px]">
          {/* Filter Tabs */}
          <div className="bg-white border-b border-gray-100 px-4 py-2 flex gap-4">
            {["All", "Buying", "Selling"].map((tab, i) => (
              <button key={tab} className={`text-xs font-semibold pb-1 ${i === 0 ? 'text-[#0F172A] border-b-2 border-[#d85e52]' : 'text-gray-400'}`}>
                {tab}
              </button>
            ))}
          </div>

          {/* Conversations */}
          <div className="bg-white divide-y divide-gray-50">
            {conversations.map((conv) => (
              <div key={conv.id} className={`px-4 py-3.5 flex items-center gap-3 ${conv.unread > 0 ? 'bg-white' : ''}`}>
                {/* Avatar with listing thumbnail */}
                <div className="relative shrink-0">
                  <div className={`w-12 h-12 rounded-full ${conv.color} flex items-center justify-center text-white font-bold text-sm`}>
                    {conv.initials}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-lg overflow-hidden border-2 border-white">
                    <img src={conv.image} alt="" className="w-full h-full object-cover" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-2 mb-0.5">
                    <p className={`text-sm font-${conv.unread > 0 ? 'bold' : 'semibold'} text-gray-900`}>{conv.name}</p>
                    <span className={`text-[10px] shrink-0 ${conv.unread > 0 ? 'text-[#d85e52] font-bold' : 'text-gray-400'}`}>{conv.time}</span>
                  </div>
                  <p className="text-[10px] text-[#0fa3a3] font-medium truncate mb-0.5">{conv.listingTitle}</p>
                  <div className="flex items-center gap-1">
                    {conv.status === 'read' && <CheckCheck className="w-3 h-3 text-[#0fa3a3] shrink-0" />}
                    {conv.status === 'delivered' && <Check className="w-3 h-3 text-gray-400 shrink-0" />}
                    <p className={`text-xs truncate ${conv.unread > 0 ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
                      {conv.lastMessage}
                    </p>
                  </div>
                </div>

                {conv.unread > 0 && (
                  <div className="w-5 h-5 rounded-full bg-[#d85e52] flex items-center justify-center shrink-0">
                    <span className="text-white text-[9px] font-bold">{conv.unread}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Nav */}
        <div className="absolute bottom-0 left-0 right-0 bg-[#0F172A] border-t border-gray-800 flex items-center justify-around px-2 py-2 pb-4">
          {[
            { label: "Home", active: false },
            { label: "Browse", active: false },
            { label: "Sell", active: false, accent: true },
            { label: "Inbox", active: true },
            { label: "Profile", active: false },
          ].map(({ label, active, accent }) => (
            <button key={label} className="flex flex-col items-center gap-0.5 px-3 py-1 relative">
              {accent ? (
                <div className="w-10 h-10 -mt-5 rounded-full bg-[#d85e52] flex items-center justify-center shadow-lg border-2 border-[#0F172A]">
                  <span className="text-white font-bold text-xl leading-none">+</span>
                </div>
              ) : (
                <div className="relative">
                  <div className={`w-1.5 h-1.5 rounded-full mt-2 ${active ? 'bg-emerald-400' : 'bg-transparent'}`} />
                  {label === "Inbox" && (
                    <span className="absolute -top-0.5 -right-2 w-3 h-3 bg-[#d85e52] rounded-full text-[7px] text-white flex items-center justify-center font-bold">3</span>
                  )}
                </div>
              )}
              <span className={`text-[9px] font-medium ${accent ? 'text-[#d85e52]' : active ? 'text-emerald-400' : 'text-gray-500'}`}>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
