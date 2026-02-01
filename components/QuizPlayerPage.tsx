import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckSquare, Square, Circle, CheckCircle2, Languages } from 'lucide-react';

interface QuizPlayerPageProps {
  onBack: () => void;
  onComplete: (score: number, total: number) => void;
}

type QuestionType = 'SINGLE' | 'MULTIPLE';
type Language = 'en' | 'hi';

interface Question {
  id: number;
  type: QuestionType;
  question: {
    en: string;
    hi: string;
  };
  options: {
    en: string[];
    hi: string[];
  };
  correctAnswers: number[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    type: 'SINGLE',
    question: {
      en: "What is the first step in resolving a conflict?",
      hi: "संघर्ष समाधान में पहला कदम क्या है?"
    },
    options: {
      en: ["Shouting loudly", "Ignoring the person", "Active Listening", "Walking away"],
      hi: ["जोर से चिल्लाना", "व्यक्ति की अनदेखी करना", "सक्रिय रूप से सुनना", "दूर चले जाना"]
    },
    correctAnswers: [2]
  },
  {
    id: 2,
    type: 'MULTIPLE',
    question: {
      en: "Which of these are healthy ways to express anger? (Select all that apply)",
      hi: "गुस्सा जाहिर करने के स्वस्थ तरीके कौन से हैं? (जो भी लागू हों उन्हें चुनें)"
    },
    options: {
      en: ["Physical aggression", "Using 'I' statements", "Deep breathing", "Blaming others"],
      hi: ["शारीरिक आक्रामकता", "'मैं' बयानों का उपयोग करना", "गहरी सांस लेना", "दूसरों को दोष देना"]
    },
    correctAnswers: [1, 2]
  },
  {
    id: 3,
    type: 'SINGLE',
    question: {
      en: "What does 'win-win' mean in conflict resolution?",
      hi: "संघर्ष समाधान में 'जीत-जीत' का क्या अर्थ है?"
    },
    options: {
      en: ["One person wins", "Both parties are satisfied", "Nobody gets what they want", "The teacher decides"],
      hi: ["एक व्यक्ति जीतता है", "दोनों पक्ष संतुष्ट हैं", "किसी को वह नहीं मिलता जो वे चाहते हैं", "शिक्षक निर्णय लेता है"]
    },
    correctAnswers: [1]
  },
  {
    id: 4,
    type: 'SINGLE',
    question: {
      en: "Why is empathy important?",
      hi: "सहानुभूति क्यों महत्वपूर्ण है?"
    },
    options: {
      en: ["It helps understand others' feelings", "It makes you look weak", "It wastes time", "It creates more conflict"],
      hi: ["यह दूसरों की भावनाओं को समझने में मदद करता है", "यह आपको कमजोर दिखाता है", "यह समय बर्बाद करता है", "यह अधिक संघर्ष पैदा करता है"]
    },
    correctAnswers: [0]
  },
  {
    id: 5,
    type: 'MULTIPLE',
    question: {
      en: "Select the actions that show good listening skills.",
      hi: "उन कार्यों का चयन करें जो अच्छे सुनने के कौशल को दर्शाते हैं।"
    },
    options: {
      en: ["Interrupting often", "Nodding", "Maintaining eye contact", "Checking phone"],
      hi: ["अक्सर बीच में बोलना", "सिर हिलाना", "आंखों से संपर्क बनाए रखना", "फोन चेक करना"]
    },
    correctAnswers: [1, 2]
  },
  {
    id: 6,
    type: 'SINGLE',
    question: {
      en: "What should you do if you are wrong?",
      hi: "यदि आप गलत हैं तो आपको क्या करना चाहिए?"
    },
    options: {
      en: ["Deny it", "Blame someone else", "Apologize sincerely", "Pretend it didn't happen"],
      hi: ["इनकार करें", "किसी और को दोष दें", "ईमानदारी से माफी मांगें", "नाटक करें कि यह नहीं हुआ"]
    },
    correctAnswers: [2]
  },
  {
    id: 7,
    type: 'SINGLE',
    question: {
      en: "When is it best to discuss a conflict?",
      hi: "संघर्ष पर चर्चा करना कब सबसे अच्छा होता है?"
    },
    options: {
      en: ["When emotions are high", "When you are calm", "In front of everyone", "Never"],
      hi: ["जब भावनाएं चरम पर हों", "जब आप शांत हों", "सबके सामने", "कभी नहीं"]
    },
    correctAnswers: [1]
  },
  {
    id: 8,
    type: 'SINGLE',
    question: {
      en: "What is a 'compromise'?",
      hi: "'समझौता' क्या है?"
    },
    options: {
      en: ["Giving up completely", "Forcing your way", "Finding middle ground", "Asking a parent"],
      hi: ["पूरी तरह से हार मान लेना", "अपनी बात मनवाना", "बीच का रास्ता निकालना", "माता-पिता से पूछना"]
    },
    correctAnswers: [2]
  },
  {
    id: 9,
    type: 'SINGLE',
    question: {
      en: "Which tone of voice helps resolve issues?",
      hi: "आवाज का कौन सा लहजा मुद्दों को सुलझाने में मदद करता है?"
    },
    options: {
      en: ["Sarcastic", "Calm and respectful", "Loud and angry", "Whiny"],
      hi: ["व्यंग्यात्मक", "शांत और सम्मानजनक", "जोर से और गुस्से में", "रोना-धोना"]
    },
    correctAnswers: [1]
  },
  {
    id: 10,
    type: 'SINGLE',
    question: {
      en: "Conflict is always bad. True or False?",
      hi: "संघर्ष हमेशा बुरा होता है। सही या गलत?"
    },
    options: {
      en: ["True", "False - it can lead to growth", "True - avoid at all costs", "False - only if you win"],
      hi: ["सही", "गलत - इससे विकास हो सकता है", "सही - हर कीमत पर बचें", "गलत - केवल अगर आप जीतते हैं"]
    },
    correctAnswers: [1]
  }
];

const QuizPlayerPage: React.FC<QuizPlayerPageProps> = ({ onBack, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{[key: number]: number[]}>({});
  const [lang, setLang] = useState<Language>('en');

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  const totalQuestions = QUESTIONS.length;

  const toggleLanguage = () => {
    setLang(prev => prev === 'en' ? 'hi' : 'en');
  };

  const handleOptionSelect = (optionIndex: number) => {
    setSelectedAnswers(prev => {
      const currentSelected = prev[currentQuestion.id] || [];
      
      if (currentQuestion.type === 'SINGLE') {
        // If single choice, replace selection
        return { ...prev, [currentQuestion.id]: [optionIndex] };
      } else {
        // If multiple choice, toggle selection
        if (currentSelected.includes(optionIndex)) {
          return { ...prev, [currentQuestion.id]: currentSelected.filter(i => i !== optionIndex) };
        } else {
          return { ...prev, [currentQuestion.id]: [...currentSelected, optionIndex] };
        }
      }
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Calculate Score
      let score = 0;
      QUESTIONS.forEach(q => {
        const userAnswers = selectedAnswers[q.id] || [];
        // Sort both arrays to compare
        const sortedUserAnswers = [...userAnswers].sort();
        const sortedCorrectAnswers = [...q.correctAnswers].sort();
        
        // Exact match check
        if (
          sortedUserAnswers.length === sortedCorrectAnswers.length &&
          sortedUserAnswers.every((val, index) => val === sortedCorrectAnswers[index])
        ) {
          score++;
        }
      });
      onComplete(score, totalQuestions);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const currentSelections = selectedAnswers[currentQuestion.id] || [];

  return (
    <div className="min-h-screen bg-white flex flex-col relative">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center shadow-md sticky top-0 z-50">
        <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold flex-1">Assessment</h1>
        
        <div className="flex items-center gap-3">
            <button 
                onClick={toggleLanguage}
                className="flex items-center gap-1 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full transition-colors text-xs font-bold border border-white/20"
            >
                <Languages size={14} />
                {lang === 'en' ? 'EN' : 'HI'}
            </button>
            <div className="text-xs font-medium bg-white/10 px-2 py-1 rounded">
                15:00
            </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-100 h-1.5">
          <div 
            className="bg-[#0FA1FD] h-1.5 transition-all duration-300 ease-in-out" 
            style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
          ></div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 pb-24">
        {/* Question Card */}
        <div className="mb-6">
            <div className="flex justify-between items-start mb-2">
                <span className="text-[#0FA1FD] font-bold text-sm uppercase block">Question {currentQuestionIndex + 1}</span>
                {currentQuestion.type === 'MULTIPLE' && (
                    <span className="bg-purple-100 text-purple-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {lang === 'en' ? 'Multiple Choice' : 'बहुविकल्पीय'}
                    </span>
                )}
            </div>
            <h2 className="text-xl font-bold text-gray-900 leading-snug">
                {currentQuestion.question[lang]}
            </h2>
        </div>

        {/* Options */}
        <div className="space-y-3">
            {currentQuestion.options[lang].map((option, idx) => {
                const isSelected = currentSelections.includes(idx);
                const isMultiple = currentQuestion.type === 'MULTIPLE';

                return (
                    <button
                        key={idx}
                        onClick={() => handleOptionSelect(idx)}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between group ${
                            isSelected 
                            ? 'border-[#0e3a64] bg-[#f0f9ff] shadow-sm' 
                            : 'border-gray-100 bg-white text-gray-600 hover:bg-gray-50'
                        }`}
                    >
                        <span className={`font-medium text-sm pr-4 ${isSelected ? 'text-[#0e3a64] font-bold' : ''}`}>
                            {option}
                        </span>
                        
                        <div className={`shrink-0 ${isSelected ? 'text-[#0e3a64]' : 'text-gray-300 group-hover:text-gray-400'}`}>
                            {isMultiple ? (
                                isSelected ? <CheckSquare size={24} fill="currentColor" className="text-[#0e3a64]" /> : <Square size={24} />
                            ) : (
                                isSelected ? <CheckCircle2 size={24} fill="currentColor" className="text-[#0e3a64]" /> : <Circle size={24} />
                            )}
                        </div>
                    </button>
                );
            })}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-gray-100 p-4 sticky bottom-0 flex items-center justify-between shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <button 
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className={`flex items-center px-4 py-2.5 rounded-lg font-bold text-sm transition-colors ${
                currentQuestionIndex === 0 
                ? 'text-gray-300 cursor-not-allowed' 
                : 'text-[#0e3a64] hover:bg-blue-50 border border-gray-200'
            }`}
          >
              <ChevronLeft size={18} className="mr-1" />
              {lang === 'en' ? 'Previous' : 'पिछला'}
          </button>

          <span className="font-bold text-gray-500 text-sm">
              <span className="text-black">{currentQuestionIndex + 1}</span> / {totalQuestions}
          </span>

          <button 
            onClick={handleNext}
            className="flex items-center px-6 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-md bg-[#0e3a64] text-white hover:bg-[#0b2d4f] active:scale-95"
          >
              {currentQuestionIndex === totalQuestions - 1 
                ? (lang === 'en' ? 'Finish' : 'समाप्त') 
                : (currentSelections.length === 0 ? (lang === 'en' ? 'Skip' : 'छोड़ें') : (lang === 'en' ? 'Next' : 'अगला'))
              }
              {currentQuestionIndex !== totalQuestions - 1 && <ChevronRight size={18} className="ml-1" />}
          </button>
      </div>
    </div>
  );
};

export default QuizPlayerPage;