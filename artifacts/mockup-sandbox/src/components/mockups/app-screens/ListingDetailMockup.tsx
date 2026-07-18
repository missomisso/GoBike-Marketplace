import { ArrowLeft, Share2, MapPin, Star } from 'lucide-react';
import { BikeIcon } from '../../BikeIcon';

export function ListingDetailMockup() {
  return (
    <div className="flex items-center justify-center w-full min-h-screen bg-neutral-100 p-8">
      <div className="bg-white h-[844px] w-[390px] border-[8px] border-black rounded-[3rem] overflow-hidden flex flex-col relative font-sans shadow-2xl">
        {/* Status bar */}
        <div className="bg-white px-6 pt-3 pb-1 flex justify-between items-center text-gray-900 text-xs font-medium">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center"><span>●●●</span><span>WiFi</span><span>100%</span></div>
        </div>

        <div className="flex-1 overflow-y-auto pb-[80px]">
          {/* Image Gallery */}
          <div className="relative h-56 bg-gray-100">
            <img
              src="https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=800&h=500&fit=crop"
              className="w-full h-full object-cover"
              alt="Specialized Allez"
            />
            {/* Nav Overlay */}
            <div className="absolute top-3 left-3 right-3 flex justify-between">
              <button className="w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow">
                <ArrowLeft className="w-4 h-4 text-gray-800" />
              </button>
              <div className="flex gap-2">
                <button className="w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow">
                  <BikeIcon name="wishlist" className="w-4 h-4" />
                </button>
                <button className="w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow">
                  <Share2 className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
            {/* Thumbnail dots */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
              {[true, false, false, false].map((a, i) => (
                <div key={i} className={`rounded-full ${a ? 'w-5 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/50'}`} />
              ))}
            </div>
            {/* Condition Badge */}
            <div className="absolute bottom-2 right-3 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">
              Like New
            </div>
          </div>

          {/* Title + Price */}
          <div className="px-4 pt-3 pb-2">
            <div className="flex items-start justify-between gap-2">
              <h1 className="text-base font-bold text-gray-900 leading-tight flex-1">Specialized Allez Road Bike 2022 — 56cm</h1>
              <div className="text-right shrink-0">
                <p className="text-xl font-bold text-[#d85e52]">S$850</p>
                <p className="text-[10px] text-gray-400 line-through">S$1,200</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 mt-2">
              <MapPin className="w-3.5 h-3.5 text-[#0fa3a3]" />
              <span className="text-xs text-gray-500">East Coast Park, Singapore</span>
              <span className="text-gray-300 mx-1">·</span>
              <span className="text-xs text-gray-400">3 days ago</span>
            </div>
          </div>

          {/* Tags */}
          <div className="px-4 flex flex-wrap gap-2 pb-3 border-b border-gray-100">
            {["Road Bike", "Specialized", "Size 56cm", "2022"].map(t => (
              <span key={t} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md font-medium">{t}</span>
            ))}
          </div>

          {/* Seller Card */}
          <div className="px-4 py-3 flex items-center gap-3 border-b border-gray-100">
            <div className="w-10 h-10 rounded-full bg-[#0fa3a3] flex items-center justify-center text-white font-bold text-sm">CT</div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-gray-900">Chris Tan</p>
                <BikeIcon name="verified-seller" className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(s => <Star key={s} className={`w-3 h-3 ${s<=4?'text-yellow-400 fill-yellow-400':'text-gray-200'}`} />)}
                <span className="text-[10px] text-gray-500 ml-0.5">4.8 · 23 sales</span>
              </div>
            </div>
            <button className="text-xs text-[#0fa3a3] font-semibold border border-[#0fa3a3] rounded-lg px-3 py-1.5">View</button>
          </div>

          {/* Description */}
          <div className="px-4 py-3 border-b border-gray-100">
            <h3 className="text-sm font-bold text-gray-900 mb-1.5">Description</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Beautiful Specialized Allez in great condition. Upgraded with Shimano 105 groupset, carbon fork and new Conti tyres. Rarely ridden, mostly for weekend rides around East Coast. All receipts available. Collection preferred at East Coast or Tampines.
            </p>
          </div>

          {/* Trust Badges */}
          <div className="px-4 py-3">
            <div className="flex gap-2">
              <div className="flex-1 bg-emerald-50 rounded-xl p-3 flex items-center gap-2">
                <BikeIcon name="secure-pay" className="w-5 h-5 shrink-0" />
                <div>
                  <p className="text-[10px] font-bold text-emerald-700">Buyer Protection</p>
                  <p className="text-[9px] text-emerald-600">Safe meetup guaranteed</p>
                </div>
              </div>
              <div className="flex-1 bg-blue-50 rounded-xl p-3 flex items-center gap-2">
                <BikeIcon name="verified-seller" className="w-5 h-5 shrink-0" />
                <div>
                  <p className="text-[10px] font-bold text-blue-700">Verified Seller</p>
                  <p className="text-[9px] text-blue-600">ID verified</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3 pb-6 flex gap-3">
          <button className="flex-1 bg-[#d85e52] text-white font-bold py-3 rounded-2xl text-sm flex items-center justify-center gap-2 shadow-lg">
            <BikeIcon name="messages" className="w-4 h-4" />
            Contact Seller
          </button>
          <button className="w-12 h-12 border-2 border-gray-200 rounded-2xl flex items-center justify-center">
            <BikeIcon name="wishlist" className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
