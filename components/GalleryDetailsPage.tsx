import React from 'react';
import { ChevronLeft, Share2, Download } from 'lucide-react';
import { GalleryItem } from './ImageGalleryPage';

interface GalleryDetailsPageProps {
  item: GalleryItem;
  onBack: () => void;
}

// Mock images for the detail view
const MOCK_EVENT_IMAGES = [
  'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&fit=crop&q=80',
  'https://images.unsplash.com/photo-1561912774-79769a60c742?w=800&fit=crop&q=80',
  'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=800&fit=crop&q=80',
  'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&fit=crop&q=80',
  'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&fit=crop&q=80',
  'https://images.unsplash.com/photo-1526676037777-05a232554f77?w=800&fit=crop&q=80',
  'https://images.unsplash.com/photo-1596464716127-f9a085960789?w=800&fit=crop&q=80',
  'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&fit=crop&q=80'
];

const GalleryDetailsPage: React.FC<GalleryDetailsPageProps> = ({ item, onBack }) => {
  // In a real app, 'item' would contain the array of images. 
  // Here we use mock images but use the cover image from the item as the first one if available.
  const displayImages = [item.imageUrl, ...MOCK_EVENT_IMAGES];

  return (
    <div className="min-h-screen bg-[#f8fbff] flex flex-col">
       {/* Header */}
       <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center shadow-md sticky top-0 z-50">
        <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <div className="flex-1 overflow-hidden">
            <h1 className="text-lg font-bold truncate">{item.title}</h1>
            <p className="text-xs text-blue-200">{item.date}</p>
        </div>
        <button className="hover:bg-white/20 p-1.5 rounded-full transition-colors">
            <Share2 size={20} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 pb-20">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {displayImages.map((img, idx) => (
                <div key={idx} className="relative group aspect-square rounded-xl overflow-hidden shadow-sm border border-gray-100 bg-white">
                    <img 
                        src={img} 
                        alt={`Event ${idx}`} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                        loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <button className="bg-white/90 p-2 rounded-full text-gray-800 shadow-lg hover:bg-white transition-all transform scale-90 group-hover:scale-100">
                            <Download size={18} />
                        </button>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default GalleryDetailsPage;