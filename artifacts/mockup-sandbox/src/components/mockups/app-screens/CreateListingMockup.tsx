import { ArrowLeft, Plus, ChevronDown } from 'lucide-react';
import { BikeIcon } from '../../BikeIcon';

const navItems = [
  { label: "Home", icon: "home", active: false },
  { label: "Browse", icon: "browse-bikes", active: false },
  { label: "Sell", icon: "list-your-bike", active: true, accent: true },
  { label: "Inbox", icon: "messages", active: false },
  { label: "Profile", icon: "profile", active: false },
];

export function CreateListingMockup() {
  return (
    <div className="flex items-center justify-center w-full min-h-screen bg-neutral-100 p-8">
      <div className="bg-gray-50 h-[844px] w-[390px] border-[8px] border-black rounded-[3rem] overflow-hidden flex flex-col relative font-sans shadow-2xl">
        {/* Status bar */}
        <div className="bg-white px-6 pt-3 pb-1 flex justify-between items-center text-gray-900 text-xs font-medium">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center"><span>●●●</span><span>WiFi</span><span>100%</span></div>
        </div>

        {/* Header */}
        <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between">
          <button className="w-8 h-8 flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-base font-bold text-gray-900">Sell Your Bike</h1>
          <div className="w-8" />
        </div>

        {/* Progress */}
        <div className="bg-white px-4 pb-3">
          <div className="flex gap-1.5 mb-1.5">
            {[true, true, false, false].map((filled, i) => (
              <div key={i} className={`flex-1 h-1 rounded-full ${filled ? 'bg-[#d85e52]' : 'bg-gray-200'}`} />
            ))}
          </div>
          <p className="text-[10px] text-gray-500">Step 2 of 4 — Details</p>
        </div>

        <div className="flex-1 overflow-y-auto pb-[80px]">
          {/* Photo Upload Area */}
          <div className="bg-white px-4 py-4 mb-2">
            <p className="text-xs font-bold text-gray-700 mb-2.5">Photos <span className="text-[#d85e52]">*</span></p>
            <div className="flex gap-2">
              {/* Main photo */}
              <div className="relative w-28 h-28 rounded-2xl overflow-hidden border-2 border-[#0fa3a3]">
                <img src="https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=200&h=200&fit=crop" className="w-full h-full object-cover" alt="bike" />
                <div className="absolute top-1 left-1 bg-[#0fa3a3] text-white text-[8px] font-bold px-1.5 py-0.5 rounded">Cover</div>
              </div>
              {/* Second photo */}
              <div className="relative w-20 h-20 mt-auto rounded-2xl overflow-hidden border border-gray-200">
                <img src="https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=200&h=200&fit=crop" className="w-full h-full object-cover" alt="bike2" />
              </div>
              {/* Add more with BikeIcon */}
              <div className="w-20 h-20 mt-auto rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-1 bg-gray-50">
                <BikeIcon name="add-photos" className="w-6 h-6" />
                <span className="text-[9px] text-gray-400">Add</span>
              </div>
              <div className="w-20 h-20 mt-auto rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-1 bg-gray-50">
                <Plus className="w-4 h-4 text-gray-300" />
              </div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="bg-white px-4 py-4 mb-2 space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1.5">Title <span className="text-[#d85e52]">*</span></label>
              <div className="border border-gray-200 rounded-xl px-3 py-2.5 bg-white">
                <span className="text-sm text-gray-900">Specialized Allez Road Bike 2022</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">Category <span className="text-[#d85e52]">*</span></label>
                <div className="border border-gray-200 rounded-xl px-3 py-2.5 bg-white flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <BikeIcon name="road-bike" className="w-5 h-5" />
                    <span className="text-sm text-gray-900">Road</span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">Condition <span className="text-[#d85e52]">*</span></label>
                <div className="border border-[#0fa3a3] rounded-xl px-3 py-2.5 bg-white flex items-center justify-between">
                  <span className="text-sm text-gray-900">Like New</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#0fa3a3]" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">Brand</label>
                <div className="border border-gray-200 rounded-xl px-3 py-2.5 bg-white">
                  <span className="text-sm text-gray-900">Specialized</span>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">Year</label>
                <div className="border border-gray-200 rounded-xl px-3 py-2.5 bg-white">
                  <span className="text-sm text-gray-900">2022</span>
                </div>
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1.5">Price (SGD) <span className="text-[#d85e52]">*</span></label>
              <div className="border border-[#0fa3a3] rounded-xl px-3 py-2.5 bg-white flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <BikeIcon name="price-tag" className="w-4 h-4" />
                  <span className="text-sm text-gray-500 font-medium">S$</span>
                </div>
                <span className="text-sm text-gray-900 font-bold">850</span>
              </div>
              <p className="text-[10px] text-gray-400 mt-1">Market price: S$900–S$1,100</p>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1.5">Location <span className="text-[#d85e52]">*</span></label>
              <div className="border border-gray-200 rounded-xl px-3 py-2.5 bg-white flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <BikeIcon name="pickup" className="w-4 h-4" />
                  <span className="text-sm text-gray-900">East Coast Park</span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3 pb-6 flex gap-3">
          <button className="flex-1 bg-[#d85e52] text-white font-bold py-3 rounded-2xl text-sm shadow-lg flex items-center justify-center gap-2">
            <BikeIcon name="list-your-bike" className="w-4 h-4" />
            Next — Description
          </button>
        </div>
      </div>
    </div>
  );
}
