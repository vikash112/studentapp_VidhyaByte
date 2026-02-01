import React, { useState } from 'react';
import { ChevronLeft, SlidersHorizontal, X, Calendar, FolderOpen, HelpCircle, Image as ImageIcon, MapPin } from 'lucide-react';

export interface GalleryItem {
  id: string;
  title: string;
  date: string;
  dateObj: Date; // Helper for filtering
  imageUrl: string;
  location?: string;
}

interface ImageGalleryPageProps {
  onBack: () => void;
  onSelect: (item: GalleryItem) => void;
}

const MOCK_GALLERY: GalleryItem[] = [
  {
    id: '1',
    title: 'Annual Sports Day 2025',
    date: '15 Jan 2026',
    dateObj: new Date('2026-01-15'),
    imageUrl: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=500&h=300&fit=crop&q=80',
    location: 'School Ground'
  },
  {
    id: '2',
    title: 'Science Exhibition',
    date: '20 Dec 2025',
    dateObj: new Date('2025-12-20'),
    imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=500&h=300&fit=crop&q=80',
    location: 'Auditorium'
  },
  {
    id: '3',
    title: 'Christmas Celebration',
    date: '24 Dec 2025',
    dateObj: new Date('2025-12-24'),
    imageUrl: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=500&h=300&fit=crop&q=80',
    location: 'Main Hall'
  },
  {
    id: '4',
    title: 'Art & Craft Workshop',
    date: '10 Nov 2025',
    dateObj: new Date('2025-11-10'),
    imageUrl: 'https://images.unsplash.com/photo-1603356033288-acfcb54801e6?w=500&h=300&fit=crop&q=80',
    location: 'Art Room'
  },
  {
    id: '5',
    title: 'Republic Day Parade Practice',
    date: '20 Jan 2026',
    dateObj: new Date('2026-01-20'),
    imageUrl: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=500&h=300&fit=crop&q=80',
    location: 'Playground'
  },
  {
    id: '6',
    title: 'Plantation Drive',
    date: '05 Sep 2025',
    dateObj: new Date('2025-09-05'),
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&h=300&fit=crop&q=80',
    location: 'School Garden'
  }
];

const ImageGalleryPage: React.FC<ImageGalleryPageProps> = ({ onBack, onSelect }) => {
  const [showFilter, setShowFilter] = useState(false);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [filteredData, setFilteredData] = useState<GalleryItem[]>(MOCK_GALLERY);

  const handleApply = () => {
    let data = MOCK_GALLERY;

    if (fromDate) {
        const from = new Date(fromDate);
        if (!isNaN(from.getTime())) {
            data = data.filter(item => item.dateObj >= from);
        }
    }

    if (toDate) {
        const to = new Date(toDate);
        if (!isNaN(to.getTime())) {
            // Set to end of day
            to.setHours(23, 59, 59, 999);
            data = data.filter(item => item.dateObj <= to);
        }
    }

    setFilteredData(data);
    setShowFilter(false);
  };

  const handleReset = () => {
    setFromDate('');
    setToDate('');
    setFilteredData(MOCK_GALLERY);
    setShowFilter(false);
  };

  return (
    <div className="min-h-screen bg-[#f8fbff] flex flex-col relative">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-40">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Image Gallery</h1>
        </div>
        <button 
            onClick={() => setShowFilter(true)}
            className="hover:bg-white/20 p-1.5 rounded-full transition-colors relative"
        >
            <SlidersHorizontal size={22} />
            {(fromDate || toDate) && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-[#0e3a64]"></span>
            )}
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 pb-20">
        {filteredData.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
                <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col items-center justify-center w-full max-w-sm aspect-square text-center">
                    <div className="relative mb-6">
                        <div className="w-28 h-28 bg-[#f8f9fa] rounded-full flex items-center justify-center relative">
                            {/* Custom Illustration using Lucide icons */}
                            <div className="absolute top-0 left-0">
                                <div className="w-20 h-16 bg-[#0FA1FD] rounded-lg transform -rotate-6 opacity-20"></div>
                            </div>
                            <FolderOpen size={64} className="text-[#0FA1FD] fill-[#0FA1FD]/10 relative z-10" strokeWidth={1.5} />
                            <div className="absolute -right-2 -bottom-2 bg-white rounded-full p-2 shadow-sm border border-gray-100 z-20">
                                <HelpCircle size={28} className="text-[#0e3a64]" />
                            </div>
                        </div>
                    </div>
                    <h3 className="text-gray-900 font-bold text-lg mb-2 uppercase tracking-wide">Data Not Found!</h3>
                    <p className="text-gray-500 text-sm">Kindly check again for latest updates</p>
                </div>
            </div>
        ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredData.map((item) => (
                    <div 
                        key={item.id} 
                        onClick={() => onSelect(item)}
                        className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 group cursor-pointer hover:shadow-md transition-all"
                    >
                        {/* Image Container */}
                        <div className="relative h-48 overflow-hidden">
                            <img 
                                src={item.imageUrl} 
                                alt={item.title} 
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            {/* Date Badge */}
                            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md shadow-sm">
                                <div className="flex flex-col items-center leading-tight">
                                    <span className="text-xs font-bold text-gray-500 uppercase">{item.date.split(' ')[1]}</span>
                                    <span className="text-lg font-black text-[#0e3a64]">{item.date.split(' ')[0]}</span>
                                </div>
                            </div>
                            
                            {/* Location Badge */}
                            {item.location && (
                                <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
                                    <MapPin size={10} className="text-white" />
                                    <span className="text-[10px] font-medium text-white">{item.location}</span>
                                </div>
                            )}
                        </div>

                        {/* Content */}
                        <div className="p-4">
                            <h3 className="font-bold text-gray-900 text-base mb-1 line-clamp-1">{item.title}</h3>
                            <div className="flex items-center justify-between mt-2">
                                <span className="text-xs text-gray-500 font-medium">{item.date.split(' ')[2]}</span>
                                <div className="bg-blue-50 p-1.5 rounded-full text-[#0FA1FD] group-hover:bg-[#0FA1FD] group-hover:text-white transition-colors">
                                    <ImageIcon size={16} />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        )}
      </div>

      {/* Filter Modal */}
      {showFilter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity" onClick={() => setShowFilter(false)}></div>
            
            <div className="bg-white w-full max-w-sm rounded-xl shadow-2xl relative z-10 animate-scale-up">
                {/* Close Button */}
                <button 
                    onClick={() => setShowFilter(false)}
                    className="absolute -right-3 -top-3 bg-white text-gray-500 rounded-full p-1.5 shadow-md hover:text-red-500 z-20"
                >
                    <X size={18} />
                </button>

                <div className="p-6">
                    <h2 className="text-[#0e3a64] font-bold text-lg mb-6">Filter Gallery</h2>

                    {/* From Date */}
                    <div className="mb-5 relative group">
                        <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-[#0e3a64] z-10">
                        From Date
                        </label>
                        <div className="relative">
                            <input 
                                type="date" 
                                value={fromDate}
                                onChange={(e) => setFromDate(e.target.value)}
                                className="w-full p-3.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0e3a64]" 
                            />
                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#0e3a64] pointer-events-none">
                                <Calendar size={18} />
                            </div>
                        </div>
                    </div>

                    {/* To Date */}
                    <div className="mb-8 relative group">
                        <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-[#0e3a64] z-10">
                        To Date
                        </label>
                        <div className="relative">
                            <input 
                                type="date" 
                                value={toDate}
                                onChange={(e) => setToDate(e.target.value)}
                                className="w-full p-3.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0e3a64]" 
                            />
                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#0e3a64] pointer-events-none">
                                <Calendar size={18} />
                            </div>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex space-x-4">
                        <button 
                            onClick={handleReset}
                            className="flex-1 py-3 rounded-lg bg-gray-200 text-gray-700 font-bold text-sm hover:bg-gray-300 transition-colors"
                        >
                            Reset
                        </button>
                        <button 
                            onClick={handleApply}
                            className="flex-1 py-3 rounded-lg bg-[#0e3a64] text-white font-bold text-sm shadow-md hover:bg-[#092b4d] transition-colors"
                        >
                            Apply
                        </button>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default ImageGalleryPage;