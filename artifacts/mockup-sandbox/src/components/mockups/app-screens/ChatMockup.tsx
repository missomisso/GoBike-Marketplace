import { ArrowLeft, Send, MoreVertical, MapPin } from 'lucide-react';
import { BikeIcon } from '../../BikeIcon';

const messages = [
  { id: 1, from: "seller", text: "Hi! Yes the bike is still available. Feel free to ask any questions.", time: "Mon 10:02" },
  { id: 2, from: "me", text: "Great! Is the price negotiable? And can I arrange a test ride?", time: "Mon 10:15" },
  { id: 3, from: "seller", text: "Price is firm at S$850 but I can let you test ride before buying. I'm at East Coast Park most weekends.", time: "Mon 10:22" },
  { id: 4, from: "me", text: "Perfect. How about this Saturday at 9am near ECP car park C?", time: "Mon 10:30" },
  { id: 5, from: "seller", text: "Saturday 9am works for me! See you at Car Park C. I'll bring the bike fully serviced.", time: "Mon 10:35" },
  { id: 6, from: "me", text: "Sounds good, see you then!", time: "Mon 10:36" },
];

const navItems = [
  { label: "Home", icon: "home", active: false },
  { label: "Browse", icon: "browse-bikes", active: false },
  { label: "Sell", icon: "list-your-bike", active: false, accent: true },
  { label: "Inbox", icon: "messages", active: true },
  { label: "Profile", icon: "profile", active: false },
];

export function ChatMockup() {
  return (
    <div className="flex items-center justify-center w-full min-h-screen bg-neutral-100 p-8">
      <div className="bg-gray-50 h-[844px] w-[390px] border-[8px] border-black rounded-[3rem] overflow-hidden flex flex-col relative font-sans shadow-2xl">
        {/* Status bar */}
        <div className="bg-white px-6 pt-3 pb-1 flex justify-between items-center text-gray-900 text-xs font-medium">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center"><span>●●●</span><span>WiFi</span><span>100%</span></div>
        </div>

        {/* Chat Header */}
        <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3">
          <button className="w-8 h-8 flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div className="w-9 h-9 rounded-full bg-[#0fa3a3] flex items-center justify-center text-white font-bold text-sm">CT</div>
          <div className="flex-1">
            <div className="flex items-center gap-1.5">
              <p className="text-sm font-bold text-gray-900">Chris Tan</p>
              <BikeIcon name="verified-seller" className="w-3.5 h-3.5" />
            </div>
            <p className="text-[10px] text-green-500 font-medium">Online</p>
          </div>
          <button className="p-1">
            <MoreVertical className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        {/* Listing Preview */}
        <div className="bg-white border-b border-gray-100 px-4 py-2.5 flex items-center gap-3">
          <img
            src="https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=100&h=100&fit=crop"
            className="w-12 h-12 rounded-xl object-cover border border-gray-100"
            alt="listing"
          />
          <div className="flex-1">
            <p className="text-xs font-semibold text-gray-900 line-clamp-1">Specialized Allez Road Bike 2022</p>
            <p className="text-sm font-bold text-[#d85e52]">S$850</p>
          </div>
          <span className="text-[10px] bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full">Active</span>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 pb-[80px]">
          {/* Date separator */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-[10px] text-gray-400 font-medium">Monday, Jul 14</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}>
              {msg.from === 'seller' && (
                <div className="w-6 h-6 rounded-full bg-[#0fa3a3] flex items-center justify-center text-white text-[9px] font-bold mr-2 mt-auto shrink-0">CT</div>
              )}
              <div className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 ${
                msg.from === 'me'
                  ? 'bg-[#0F172A] text-white rounded-br-sm'
                  : 'bg-white text-gray-900 border border-gray-100 shadow-sm rounded-bl-sm'
              }`}>
                <p className="text-xs leading-relaxed">{msg.text}</p>
                <p className={`text-[9px] mt-1 ${msg.from === 'me' ? 'text-white/50 text-right' : 'text-gray-400'}`}>{msg.time}</p>
              </div>
            </div>
          ))}

          {/* Meet-up suggestion chip */}
          <div className="flex justify-center mt-3">
            <div className="bg-[#0fa3a3]/10 border border-[#0fa3a3]/30 rounded-xl px-3 py-2 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#0fa3a3]" />
              <div>
                <p className="text-[10px] font-bold text-[#0fa3a3]">Meetup Confirmed</p>
                <p className="text-[9px] text-gray-600">Sat 19 Jul · 9am · ECP Car Park C</p>
              </div>
            </div>
          </div>
        </div>

        {/* Input Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3 pb-6 flex items-center gap-3">
          <div className="flex-1 bg-gray-100 rounded-2xl px-4 py-2.5 flex items-center">
            <span className="text-sm text-gray-400">Message…</span>
          </div>
          <button className="w-10 h-10 rounded-full bg-[#d85e52] flex items-center justify-center shadow">
            <Send className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
