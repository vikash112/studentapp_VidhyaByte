import React, { useState } from 'react';
import { ChevronLeft, Search, SlidersHorizontal, Code, ChevronDown, Search as SearchIcon, BookOpen, Calendar, Clock, AlertCircle, CheckCircle2, History } from 'lucide-react';

interface LibraryPageProps {
  onBack: () => void;
  onOpenXML: () => void;
}

const LibraryPage: React.FC<LibraryPageProps> = ({ onBack, onOpenXML }) => {
  const [isSearchMode, setIsSearchMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'ISSUED' | 'HISTORY'>('ISSUED');

  // Form States
  const [library, setLibrary] = useState('All');
  const [subject, setSubject] = useState('All');
  
  // Toggle for custom dropdowns
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const libraries = ['All', 'L.F.P.S LIBRARY-2', 'LFIS', 'MAIN LIBRARY'];
  const subjects = ['All', 'HINDI REFERENCE', 'ENGLISH REFERENCE', 'ENGLISH CONVERSATION', 'SANSKRIT', 'SCIENCE TEXT', 'HISTORY'];

  // --- MOCK ISSUED BOOKS LOGIC ---
  const today = new Date();
  
  // 1. Due in future (No fine)
  const futureDate = new Date(today);
  futureDate.setDate(today.getDate() + 5); 

  // 2. Due 2 days ago (Fine: 10 Rs)
  const pastDate1 = new Date(today);
  pastDate1.setDate(today.getDate() - 2); 

  // 3. Due 8 days ago (Fine: 40 Rs)
  const pastDate2 = new Date(today);
  pastDate2.setDate(today.getDate() - 8);

  const issuedBooks = [
    {
      id: '1',
      title: 'Mathematics Class X',
      author: 'R.D. Sharma',
      accessionNo: 'LFPS/2231',
      issueDate: new Date(today.getTime() - 10 * 86400000), // Issued 10 days ago
      returnDate: futureDate,
      imageColor: 'bg-blue-100 text-blue-600'
    },
    {
      id: '2',
      title: 'Science & Technology',
      author: 'NCERT',
      accessionNo: 'LFPS/4420',
      issueDate: new Date(today.getTime() - 20 * 86400000), // Issued 20 days ago
      returnDate: pastDate1,
      imageColor: 'bg-green-100 text-green-600'
    },
    {
      id: '3',
      title: 'History of India',
      author: 'Bipan Chandra',
      accessionNo: 'LFPS/1102',
      issueDate: new Date(today.getTime() - 30 * 86400000), // Issued 30 days ago
      returnDate: pastDate2,
      imageColor: 'bg-orange-100 text-orange-600'
    }
  ];

  // --- MOCK RETURNED BOOKS HISTORY ---
  const returnedBooks = [
    {
      id: '101',
      title: 'Physics Concepts Vol 1',
      author: 'H.C. Verma',
      accessionNo: 'LFPS/3321',
      issueDate: new Date('2025-12-01'),
      returnedDate: new Date('2025-12-10'),
      imageColor: 'bg-purple-100 text-purple-600',
      finePaid: 0
    },
    {
      id: '102',
      title: 'Chemistry Part 1',
      author: 'NCERT',
      accessionNo: 'LFPS/4412',
      issueDate: new Date('2025-11-15'),
      returnedDate: new Date('2025-11-30'),
      imageColor: 'bg-teal-100 text-teal-600',
      finePaid: 25 // Paid fine
    },
    {
      id: '103',
      title: 'Story of My Life',
      author: 'Helen Keller',
      accessionNo: 'LFPS/9982',
      issueDate: new Date('2025-10-05'),
      returnedDate: new Date('2025-10-12'),
      imageColor: 'bg-pink-100 text-pink-600',
      finePaid: 0
    }
  ];

  const calculateFine = (dueDate: Date) => {
      const current = new Date();
      current.setHours(0,0,0,0);
      const due = new Date(dueDate);
      due.setHours(0,0,0,0);
      
      const diffTime = current.getTime() - due.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      // 5 Rs per day fine
      return diffDays > 0 ? diffDays * 5 : 0;
  };

  const formatDate = (date: Date) => {
      return date.toLocaleDateString('en-GB', {
          day: '2-digit', month: 'short', year: 'numeric'
      });
  };

  if (isSearchMode) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        {/* Header */}
        <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center shadow-md sticky top-0 z-50">
          <button onClick={() => setIsSearchMode(false)} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-lg font-bold">Book Search</h1>
        </div>

        <div className="flex-1 overflow-y-auto p-5 pb-24">
            {/* Select Library */}
            <div className="mb-5 relative group">
                <label className="absolute -top-2.5 left-2 bg-white px-1 text-xs font-semibold text-red-500 z-10">
                    Select Library*
                </label>
                <div 
                    className="relative w-full p-3.5 border border-gray-300 rounded-lg bg-white cursor-pointer flex items-center justify-between"
                    onClick={() => setOpenDropdown(openDropdown === 'LIBRARY' ? null : 'LIBRARY')}
                >
                    <span className="text-sm text-gray-800">{library}</span>
                    <ChevronDown size={16} className="text-gray-400" />
                </div>
                {openDropdown === 'LIBRARY' && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-100 rounded-lg shadow-xl z-30 max-h-60 overflow-y-auto">
                         <div className="p-2 border-b border-gray-100">
                             <input type="text" placeholder="Search here" className="w-full p-2 text-sm border border-gray-200 rounded" />
                         </div>
                        {libraries.map(opt => (
                            <div key={opt} onClick={() => { setLibrary(opt); setOpenDropdown(null); }} className={`px-4 py-3 text-sm hover:bg-blue-50 cursor-pointer ${library === opt ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700'}`}>
                                {opt}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Select Book Type */}
            <div className="mb-5 relative group">
                <label className="absolute -top-2.5 left-2 bg-white px-1 text-xs font-semibold text-red-500 z-10">
                    Select Book Type*
                </label>
                <div className="relative w-full p-3.5 border border-gray-300 rounded-lg bg-white cursor-pointer flex items-center justify-between">
                    <span className="text-sm text-gray-800">All</span>
                    <ChevronDown size={16} className="text-gray-400" />
                </div>
            </div>

            {/* Select Subject */}
            <div className="mb-5 relative group">
                <label className="absolute -top-2.5 left-2 bg-white px-1 text-xs font-semibold text-red-500 z-10">
                    Select Subject*
                </label>
                <div 
                    className="relative w-full p-3.5 border border-gray-300 rounded-lg bg-white cursor-pointer flex items-center justify-between"
                    onClick={() => setOpenDropdown(openDropdown === 'SUBJECT' ? null : 'SUBJECT')}
                >
                    <span className="text-sm text-gray-800">{subject}</span>
                    <ChevronDown size={16} className="text-gray-400" />
                </div>
                {openDropdown === 'SUBJECT' && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-100 rounded-lg shadow-xl z-30 max-h-60 overflow-y-auto">
                        <div className="p-2 border-b border-gray-100">
                             <input type="text" placeholder="Search here" className="w-full p-2 text-sm border border-gray-200 rounded" />
                         </div>
                        {subjects.map(opt => (
                            <div key={opt} onClick={() => { setSubject(opt); setOpenDropdown(null); }} className={`px-4 py-3 text-sm hover:bg-blue-50 cursor-pointer ${subject === opt ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700'}`}>
                                {opt}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Other Inputs */}
            <div className="mb-5">
                <input type="text" placeholder="Enter accession no." className="w-full p-3.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0e3a64]" />
            </div>
             <div className="mb-5 relative">
                <label className="absolute -top-2.5 left-2 bg-white px-1 text-xs font-semibold text-[#0e3a64] z-10">Author Name</label>
                <input type="text" placeholder="Enter author name" className="w-full p-3.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0e3a64]" />
            </div>
             <div className="mb-5 relative">
                <label className="absolute -top-2.5 left-2 bg-white px-1 text-xs font-semibold text-[#0e3a64] z-10">Publisher Name</label>
                <input type="text" placeholder="Enter publisher name" className="w-full p-3.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0e3a64]" />
            </div>

        </div>

        {/* Search Button */}
        <div className="p-4 bg-white border-t border-gray-100 sticky bottom-0">
            <button className="w-full bg-[#1e5faf] text-white py-3.5 rounded-lg font-bold text-base shadow-md hover:bg-[#164e96] active:bg-[#0e3a64] transition-colors">
                Search
            </button>
        </div>
      </div>
    );
  }

  // Main View
  return (
    <div className="min-h-screen bg-[#f0f9ff] flex flex-col relative">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-40">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Library</h1>
        </div>
        <div className="flex items-center space-x-2">
            <button 
                onClick={onOpenXML}
                className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-all"
            >
                <Code size={20} />
            </button>
            <button className="hover:bg-white/20 p-1.5 rounded-full transition-colors">
                <Search size={22} />
            </button>
            <button className="hover:bg-white/20 p-1.5 rounded-full transition-colors">
                <SlidersHorizontal size={22} />
            </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white flex border-b border-gray-200 sticky top-[60px] z-30">
        <button 
            onClick={() => setActiveTab('ISSUED')}
            className={`flex-1 py-3.5 text-sm font-bold text-center border-b-2 transition-colors ${
                activeTab === 'ISSUED' ? 'border-[#0e3a64] text-[#0e3a64]' : 'border-transparent text-gray-500'
            }`}
        >
            Issued Books
        </button>
        <button 
            onClick={() => setActiveTab('HISTORY')}
            className={`flex-1 py-3.5 text-sm font-bold text-center border-b-2 transition-colors ${
                activeTab === 'HISTORY' ? 'border-[#0e3a64] text-[#0e3a64]' : 'border-transparent text-gray-500'
            }`}
        >
            History
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 pb-24 space-y-4">
         
         {activeTab === 'ISSUED' ? (
             <>
                 <h2 className="text-[#0e3a64] font-bold text-base mb-2 px-1">Current Issued ({issuedBooks.length})</h2>
                 {issuedBooks.map((book) => {
                    const fine = calculateFine(book.returnDate);
                    const isLate = fine > 0;

                    return (
                        <div key={book.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden relative">
                            {/* Top Stripe */}
                            <div className={`h-1.5 w-full ${isLate ? 'bg-red-500' : 'bg-[#0FA1FD]'}`}></div>
                            
                            <div className="p-4">
                                <div className="flex items-start gap-4">
                                    <div className={`w-16 h-20 rounded-md flex items-center justify-center shrink-0 shadow-sm ${book.imageColor}`}>
                                        <BookOpen size={28} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-gray-900 font-bold text-sm line-clamp-2 leading-tight mb-1">
                                            {book.title}
                                        </h3>
                                        <p className="text-xs text-gray-500 font-medium mb-2">{book.author}</p>
                                        <span className="inline-block bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-0.5 rounded border border-gray-200">
                                            {book.accessionNo}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-4">
                                    <div>
                                        <span className="text-[10px] text-gray-400 font-bold uppercase block mb-1">Issued On</span>
                                        <div className="flex items-center text-xs font-semibold text-gray-700">
                                            <Calendar size={12} className="mr-1.5 text-blue-500" />
                                            {formatDate(book.issueDate)}
                                        </div>
                                    </div>
                                    <div>
                                        <span className="text-[10px] text-gray-400 font-bold uppercase block mb-1">Return By</span>
                                        <div className={`flex items-center text-xs font-bold ${isLate ? 'text-red-500' : 'text-green-600'}`}>
                                            <Clock size={12} className="mr-1.5" />
                                            {formatDate(book.returnDate)}
                                        </div>
                                    </div>
                                </div>

                                {isLate && (
                                    <div className="mt-3 bg-red-50 rounded-lg p-2.5 flex justify-between items-center border border-red-100">
                                        <div className="flex items-center gap-2">
                                            <AlertCircle size={14} className="text-red-500" />
                                            <span className="text-xs font-bold text-red-600">Late Fine Applicable</span>
                                        </div>
                                        <span className="text-sm font-black text-red-600">₹ {fine}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                 })}
             </>
         ) : (
             <>
                <h2 className="text-[#0e3a64] font-bold text-base mb-2 px-1">Return History ({returnedBooks.length})</h2>
                {returnedBooks.map((book) => (
                    <div key={book.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden relative">
                        <div className="p-4">
                            <div className="flex items-start gap-4">
                                <div className={`w-16 h-20 rounded-md flex items-center justify-center shrink-0 shadow-sm opacity-80 ${book.imageColor}`}>
                                    <BookOpen size={28} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start">
                                        <h3 className="text-gray-900 font-bold text-sm line-clamp-2 leading-tight mb-1 pr-2">
                                            {book.title}
                                        </h3>
                                        <div className="bg-gray-100 p-1 rounded-full text-green-600">
                                            <CheckCircle2 size={16} />
                                        </div>
                                    </div>
                                    <p className="text-xs text-gray-500 font-medium mb-2">{book.author}</p>
                                    <span className="inline-block bg-gray-50 text-gray-500 text-[10px] font-bold px-2 py-0.5 rounded border border-gray-100">
                                        {book.accessionNo}
                                    </span>
                                </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-4">
                                <div>
                                    <span className="text-[10px] text-gray-400 font-bold uppercase block mb-1">Issued On</span>
                                    <div className="flex items-center text-xs font-semibold text-gray-600">
                                        <Calendar size={12} className="mr-1.5 text-gray-400" />
                                        {formatDate(book.issueDate)}
                                    </div>
                                </div>
                                <div>
                                    <span className="text-[10px] text-gray-400 font-bold uppercase block mb-1">Returned On</span>
                                    <div className="flex items-center text-xs font-bold text-gray-700">
                                        <History size={12} className="mr-1.5 text-blue-500" />
                                        {formatDate(book.returnedDate)}
                                    </div>
                                </div>
                            </div>

                            {book.finePaid > 0 && (
                                <div className="mt-3 bg-yellow-50 rounded-lg p-2.5 flex justify-between items-center border border-yellow-100">
                                    <span className="text-xs font-bold text-yellow-700">Late Fine Paid</span>
                                    <span className="text-sm font-black text-yellow-700">₹ {book.finePaid}</span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
             </>
         )}
      </div>

      {/* Floating Book Search Button */}
      <div className="absolute bottom-6 right-6">
        <button 
            onClick={() => setIsSearchMode(true)}
            className="bg-[#0e3a64] text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 font-bold text-sm hover:bg-[#0b2d4f] transition-colors"
        >
            <SearchIcon size={18} />
            BOOK SEARCH
        </button>
      </div>
    </div>
  );
};

export default LibraryPage;