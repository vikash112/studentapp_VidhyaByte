import React, { useState } from 'react';
import Header from './components/Header';
import TabSelector from './components/TabSelector';
import FilterBar from './components/FilterBar';
import NoticeCard from './components/NoticeCard';
import AIAssistant from './components/AIAssistant';
import AllMenus from './components/AllMenus';
import FeesPage from './components/FeesPage';
import PayFeesPage from './components/PayFeesPage';
import PaymentDetailsPage from './components/PaymentDetailsPage';
import LeavesPage from './components/LeavesPage';
import AchievementsPage, { Achievement } from './components/AchievementsPage'; 
import CertificatePage from './components/CertificatePage'; 
import HomeworkPage, { HomeworkItem } from './components/HomeworkPage'; 
import HomeworkDetailsPage from './components/HomeworkDetailsPage'; 
import SyllabusPage, { SyllabusItem } from './components/SyllabusPage'; 
import SyllabusDetailsPage from './components/SyllabusDetailsPage'; 
import RemarksPage from './components/RemarksPage'; 
import TimeTablePage from './components/TimeTablePage'; 
import ResultsPage from './components/ResultsPage'; 
import AttendancePage from './components/AttendancePage';
import CalendarPage from './components/CalendarPage';
import CircularsPage from './components/CircularsPage';
import ImageGalleryPage, { GalleryItem } from './components/ImageGalleryPage';
import GalleryDetailsPage from './components/GalleryDetailsPage'; // Import
import MailBoxPage from './components/MailBoxPage';
import ComposeMailPage from './components/ComposeMailPage';
import SMSHistoryPage from './components/SMSHistoryPage';
import AttenderPage from './components/AttenderPage';
import FeedbackPage from './components/FeedbackPage';
import InfirmaryPage from './components/InfirmaryPage';
import LibraryPage from './components/LibraryPage'; 
import SchoolVisitPage from './components/SchoolVisitPage'; 
import TransportPage from './components/TransportPage'; 
import NotificationsPage, { NotificationItem } from './components/NotificationsPage';
import NotificationDetailsPage from './components/NotificationDetailsPage';
import QuizPage from './components/QuizPage'; 
import LeaderboardPage from './components/LeaderboardPage';
import TrainingDetailsPage from './components/TrainingDetailsPage';
import QuizPlayerPage from './components/QuizPlayerPage';
import QuizResultPage from './components/QuizResultPage';
import ProfileMenu from './components/ProfileMenu';
import ProfilePage from './components/ProfilePage';
import ManageUserPage from './components/ManageUserPage'; // Import
import { AndroidXMLModal } from './components/AndroidXMLModal';
import { CURRENT_USER, MOCK_NOTICES, FILTERS } from './constants';
import { TabOption, FilterOption } from './types';
import MyCoursesPage from './components/MyCoursesPage';
import VideoPlayerPage from './components/VideoPlayerPage';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabOption>(TabOption.UPDATES);
  const [activeFilter, setActiveFilter] = useState<FilterOption>(FilterOption.CIRCULARS);
  const [isXMLModalOpen, setIsXMLModalOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  
  // Navigation State
  const [currentPage, setCurrentPage] = useState<'HOME' | 'FEES' | 'PAY_FEES' | 'PAYMENT_DETAILS' | 'LEAVES' | 'ACHIEVEMENTS' | 'CERTIFICATE' | 'HOMEWORK' | 'HOMEWORK_DETAILS' | 'SYLLABUS' | 'SYLLABUS_DETAILS' | 'REMARKS' | 'TIME_TABLE' | 'RESULTS' | 'ATTENDANCE' | 'CALENDAR' | 'CIRCULARS' | 'IMAGE_GALLERY' | 'GALLERY_DETAILS' | 'MAIL_BOX' | 'COMPOSE_MAIL' | 'SMS_HISTORY' | 'ATTENDER' | 'FEEDBACK' | 'INFIRMARY' | 'LIBRARY' | 'SCHOOL_VISIT' | 'TRANSPORT' | 'NOTIFICATIONS' | 'NOTIFICATION_DETAILS' | 'QUIZ' | 'LEADERBOARD' | 'TRAINING_DETAILS' | 'QUIZ_PLAYER' | 'QUIZ_RESULT' | 'PROFILE' | 'MANAGE_USER' | 'MY_COURSES' | 'VIDEO_PLAYER'>('HOME');
  const [paymentAmount, setPaymentAmount] = useState(0);
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [selectedHomework, setSelectedHomework] = useState<HomeworkItem | null>(null);
  const [selectedSyllabus, setSelectedSyllabus] = useState<SyllabusItem | null>(null);
  const [selectedNotification, setSelectedNotification] = useState<NotificationItem | null>(null);
  const [selectedTrainingTitle, setSelectedTrainingTitle] = useState<string>('');
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  
  // Quiz State
  const [quizScore, setQuizScore] = useState(0);
  const [quizTotal, setQuizTotal] = useState(0);

  // Filter logic
  const filteredNotices = MOCK_NOTICES.filter(notice => {
    if (activeFilter === FilterOption.ALL) return true;
    return notice.category === activeFilter;
  });

  // Navigation Handler
  const handleNavigate = (page: string) => {
    if (page === 'FEES') setCurrentPage('FEES');
    else if (page === 'LEAVES') setCurrentPage('LEAVES');
    else if (page === 'ACHIEVEMENTS') setCurrentPage('ACHIEVEMENTS');
    else if (page === 'HOMEWORK') setCurrentPage('HOMEWORK');
    else if (page === 'SYLLABUS') setCurrentPage('SYLLABUS');
    else if (page === 'REMARKS') setCurrentPage('REMARKS');
    else if (page === 'TIME_TABLE') setCurrentPage('TIME_TABLE');
    else if (page === 'RESULTS') setCurrentPage('RESULTS');
    else if (page === 'ATTENDANCE') setCurrentPage('ATTENDANCE');
    else if (page === 'CALENDAR') setCurrentPage('CALENDAR');
    else if (page === 'CIRCULARS') setCurrentPage('CIRCULARS');
    else if (page === 'IMAGE_GALLERY') setCurrentPage('IMAGE_GALLERY');
    else if (page === 'MAIL_BOX') setCurrentPage('MAIL_BOX');
    else if (page === 'COMPOSE_MAIL') setCurrentPage('COMPOSE_MAIL');
    else if (page === 'SMS_HISTORY') setCurrentPage('SMS_HISTORY');
    else if (page === 'ATTENDER') setCurrentPage('ATTENDER');
    else if (page === 'FEEDBACK') setCurrentPage('FEEDBACK');
    else if (page === 'INFIRMARY') setCurrentPage('INFIRMARY');
    else if (page === 'LIBRARY') setCurrentPage('LIBRARY');
    else if (page === 'SCHOOL_VISIT') setCurrentPage('SCHOOL_VISIT');
    else if (page === 'TRANSPORT') setCurrentPage('TRANSPORT');
    else if (page === 'NOTIFICATIONS') setCurrentPage('NOTIFICATIONS');
    else if (page === 'QUIZ') setCurrentPage('QUIZ');
    else if (page === 'PROFILE') setCurrentPage('PROFILE');
    else if (page === 'MANAGE_USER') setCurrentPage('MANAGE_USER');
    else if (page === 'MY_COURSES') setCurrentPage('MY_COURSES');
    else if (page === 'VIDEO_PLAYER') setCurrentPage('VIDEO_PLAYER');
    else setCurrentPage('HOME');
  };

  const handleOpenXML = () => setIsXMLModalOpen(true);

  // Render Page Content
  const renderContent = () => {
    switch (currentPage) {
      case 'FEES':
        return (
          <>
            <FeesPage 
                onBack={() => setCurrentPage('HOME')} 
                onPayClick={() => setCurrentPage('PAY_FEES')}
                onOpenXML={handleOpenXML}
            />
            <AIAssistant notices={MOCK_NOTICES} user={CURRENT_USER} />
          </>
        );
      case 'PAY_FEES':
        return (
          <PayFeesPage 
            onBack={() => setCurrentPage('FEES')} 
            onNavigateToPayment={(amount) => {
              setPaymentAmount(amount);
              setCurrentPage('PAYMENT_DETAILS');
            }}
          />
        );
      case 'PAYMENT_DETAILS':
        return (
          <PaymentDetailsPage 
            onBack={() => setCurrentPage('PAY_FEES')}
            user={CURRENT_USER}
            amount={paymentAmount}
          />
        );
      case 'LEAVES':
        return <LeavesPage onBack={() => setCurrentPage('HOME')} />;
      case 'ACHIEVEMENTS':
        return (
          <AchievementsPage 
            onBack={() => setCurrentPage('HOME')}
            onSelect={(achievement) => {
                setSelectedAchievement(achievement);
                setCurrentPage('CERTIFICATE');
            }}
          />
        );
      case 'CERTIFICATE':
        return selectedAchievement ? (
          <CertificatePage 
            onBack={() => setCurrentPage('ACHIEVEMENTS')}
            achievement={selectedAchievement}
            userName={CURRENT_USER.name}
          />
        ) : null;
      case 'HOMEWORK':
        return (
          <HomeworkPage 
            onBack={() => setCurrentPage('HOME')} 
            onSelectHomework={(item) => {
                setSelectedHomework(item);
                setCurrentPage('HOMEWORK_DETAILS');
            }}
          />
        );
      case 'HOMEWORK_DETAILS':
        return selectedHomework ? (
          <HomeworkDetailsPage
            item={selectedHomework}
            onBack={() => setCurrentPage('HOMEWORK')}
          />
        ) : null;
      case 'SYLLABUS':
        return (
          <SyllabusPage 
            onBack={() => setCurrentPage('HOME')}
            onSelect={(item) => {
                setSelectedSyllabus(item);
                setCurrentPage('SYLLABUS_DETAILS');
            }}
          />
        );
      case 'SYLLABUS_DETAILS':
        return selectedSyllabus ? (
          <SyllabusDetailsPage
            item={selectedSyllabus}
            onBack={() => setCurrentPage('SYLLABUS')}
          />
        ) : null;
      case 'REMARKS':
        return <RemarksPage onBack={() => setCurrentPage('HOME')} />;
      case 'TIME_TABLE':
        return <TimeTablePage onBack={() => setCurrentPage('HOME')} />;
      case 'RESULTS':
        return <ResultsPage onBack={() => setCurrentPage('HOME')} />;
      case 'ATTENDANCE':
        return <AttendancePage onBack={() => setCurrentPage('HOME')} onOpenXML={handleOpenXML} />;
      case 'CALENDAR':
        return <CalendarPage onBack={() => setCurrentPage('HOME')} onOpenXML={handleOpenXML} />;
      case 'CIRCULARS':
        return <CircularsPage onBack={() => setCurrentPage('HOME')} />;
      case 'IMAGE_GALLERY':
        return (
          <ImageGalleryPage 
            onBack={() => setCurrentPage('HOME')}
            onSelect={(item) => {
              setSelectedGalleryItem(item);
              setCurrentPage('GALLERY_DETAILS');
            }}
          />
        );
      case 'GALLERY_DETAILS':
        return selectedGalleryItem ? (
          <GalleryDetailsPage 
            item={selectedGalleryItem}
            onBack={() => setCurrentPage('IMAGE_GALLERY')}
          />
        ) : null;
      case 'MAIL_BOX':
        return (
          <MailBoxPage 
            onBack={() => setCurrentPage('HOME')} 
            onCompose={() => setCurrentPage('COMPOSE_MAIL')}
            onOpenXML={handleOpenXML}
          />
        );
      case 'COMPOSE_MAIL':
        return <ComposeMailPage onBack={() => setCurrentPage('MAIL_BOX')} />;
      case 'SMS_HISTORY':
        return <SMSHistoryPage onBack={() => setCurrentPage('HOME')} />;
      case 'ATTENDER':
        return <AttenderPage onBack={() => setCurrentPage('HOME')} onOpenXML={handleOpenXML} />;
      case 'FEEDBACK':
        return <FeedbackPage onBack={() => setCurrentPage('HOME')} onOpenXML={handleOpenXML} />;
      case 'INFIRMARY':
        return <InfirmaryPage onBack={() => setCurrentPage('HOME')} onOpenXML={handleOpenXML} />;
      case 'LIBRARY':
        return <LibraryPage onBack={() => setCurrentPage('HOME')} onOpenXML={handleOpenXML} />;
      case 'SCHOOL_VISIT':
        return <SchoolVisitPage onBack={() => setCurrentPage('HOME')} onOpenXML={handleOpenXML} />;
      case 'TRANSPORT':
        return <TransportPage onBack={() => setCurrentPage('HOME')} onOpenXML={handleOpenXML} />;
      case 'NOTIFICATIONS':
        return (
          <NotificationsPage 
            onBack={() => setCurrentPage('HOME')} 
            onOpenXML={handleOpenXML}
            onSelect={(item) => {
              setSelectedNotification(item);
              setCurrentPage('NOTIFICATION_DETAILS');
            }}
          />
        );
      case 'NOTIFICATION_DETAILS':
        return selectedNotification ? (
          <NotificationDetailsPage 
            item={selectedNotification}
            onBack={() => setCurrentPage('NOTIFICATIONS')} 
          />
        ) : null;
      case 'QUIZ':
        return (
          <QuizPage 
            onBack={() => setCurrentPage('HOME')} 
            onOpenXML={handleOpenXML}
            onNavigateToLeaderboard={() => setCurrentPage('LEADERBOARD')}
            onNavigateToDetails={(title) => {
              setSelectedTrainingTitle(title);
              setCurrentPage('TRAINING_DETAILS');
            }}
            userName={CURRENT_USER.name}
          />
        );
      case 'LEADERBOARD':
        return (
          <LeaderboardPage 
            onBack={() => setCurrentPage('QUIZ')}
            onOpenXML={handleOpenXML}
            onViewReport={() => {
              setSelectedTrainingTitle("Conflict Resolution Hindi");
              setCurrentPage('TRAINING_DETAILS');
            }}
          />
        );
      case 'TRAINING_DETAILS':
        return (
          <TrainingDetailsPage
            onBack={() => setCurrentPage('QUIZ')}
            title={selectedTrainingTitle}
            onStartQuiz={() => setCurrentPage('QUIZ_PLAYER')}
          />
        );
      case 'QUIZ_PLAYER':
        return (
          <QuizPlayerPage 
            onBack={() => setCurrentPage('TRAINING_DETAILS')}
            onComplete={(score, total) => {
              setQuizScore(score);
              setQuizTotal(total);
              setCurrentPage('QUIZ_RESULT');
            }}
          />
        );
      case 'QUIZ_RESULT':
        return (
          <QuizResultPage 
            score={quizScore} 
            total={quizTotal} 
            onNavigateToLeaderboard={() => setCurrentPage('LEADERBOARD')}
            onRetry={() => setCurrentPage('QUIZ_PLAYER')}
            onViewReport={() => setCurrentPage('TRAINING_DETAILS')}
          />
        );
      case 'PROFILE':
        return (
          <ProfilePage 
            onBack={() => setCurrentPage('HOME')}
            user={CURRENT_USER}
          />
        );
      case 'MANAGE_USER':
        return (
          <ManageUserPage 
            onBack={() => setCurrentPage('HOME')}
          />
        );
    case 'MY_COURSES':
        return <MyCoursesPage onBack={() => setCurrentPage('HOME')} />;
    case 'VIDEO_PLAYER':
        return <VideoPlayerPage onBack={() => setCurrentPage('HOME')} />;
      default:
        // Default: Dashboard Home
        return (
          <div className="min-h-screen bg-[#f0f9ff] pb-24">
            {/* Fixed Header */}
            <Header 
              user={CURRENT_USER} 
              onOpenXML={handleOpenXML}
              onNotificationClick={() => setCurrentPage('NOTIFICATIONS')} 
              onProfileClick={() => setIsProfileMenuOpen(true)}
            />

            {/* Main Content Area */}
            <main className="max-w-md mx-auto bg-[#f0f9ff] min-h-[calc(100vh-60px)] relative shadow-xl">
              
              {/* Navigation Tabs */}
              <TabSelector 
                activeTab={activeTab} 
                onTabChange={setActiveTab} 
              />

              {activeTab === TabOption.UPDATES ? (
                <>
                  {/* Filter Pills */}
                  <FilterBar 
                    options={FILTERS} 
                    selected={activeFilter} 
                    onSelect={setActiveFilter} 
                  />

                  {/* Notices Feed */}
                  <div className="px-0">
                    {filteredNotices.length > 0 ? (
                      filteredNotices.map((notice) => (
                        <NoticeCard key={notice.id} notice={notice} />
                      ))
                    ) : (
                      <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                        <p>No updates found for this category.</p>
                      </div>
                    )}
                  </div>
                  
                  {/* End of list padding */}
                  <div className="h-20"></div>
                </>
              ) : (
                /* All Menus View - Pass navigation handler */
                <AllMenus onNavigate={handleNavigate} />
              )}
            </main>
            
            {/* Floating AI Assistant */}
            <AIAssistant notices={MOCK_NOTICES} user={CURRENT_USER} />
          </div>
        );
    }
  };

  return (
    <>
      {renderContent()}
      <AndroidXMLModal isOpen={isXMLModalOpen} onClose={() => setIsXMLModalOpen(false)} />
      <ProfileMenu 
        isOpen={isProfileMenuOpen} 
        onClose={() => setIsProfileMenuOpen(false)} 
        onNavigate={handleNavigate}
        user={CURRENT_USER} 
      />
    </>
  );
};

export default App;
