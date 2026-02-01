import { Notice, User, FilterOption } from './types';

export const CURRENT_USER: User = {
  name: "ALANKRIT CHAURASIA",
  classSection: "II - D",
  admissionNo: "22339",
  avatarUrl: "https://picsum.photos/id/64/200/200" // Placeholder for the student image
};

export const FILTERS = [
  FilterOption.ALL,
  FilterOption.CIRCULARS,
  FilterOption.CALENDAR
];

export const MOCK_NOTICES: Notice[] = [
  {
    id: '1',
    category: 'Circulars',
    date: 'Today',
    title: 'SECOND SATURDAY - HOLIDAY (10.01.2026)',
    preview: 'Dear Parents, Please note that there will be a holiday for the classes Nursery to XII on 10th Jan 2026 on account of Second Saturday.',
    fullContent: 'Dear Parents, Please note that there will be a holiday for the classes Nursery to XII on 10th Jan 2026 on account of Second Saturday. Regular classes will resume on Monday.',
    attachment: {
      type: 'pdf',
      name: 'URDAY__HOLIDAY_10.01.2026.pdf',
      url: '#'
    }
  },
  {
    id: '2',
    category: 'Circulars',
    date: 'Today',
    title: 'CHANGED ARRIVAL TIMINGS - 2025-26',
    preview: 'Dear Parents We would like to inform you about the change Arrival time of the students of classes I to XII due to dense fog.',
    fullContent: 'Dear Parents We would like to inform you about the change Arrival time of the students of classes I to XII due to dense fog. The new timings are 9:00 AM effectively immediately until further notice.',
    isNew: true
  },
  {
    id: '3',
    category: 'Circulars',
    date: '08 Jan 2026',
    timestamp: '01:12 PM',
    title: 'PREVENTION OF DOG BITE -2025-26',
    preview: 'Dear Parents As per the CBSE Circular NoAcad-95/2025 dated 24.1.2025 regarding prevention of Dog bites inside and outside premises.',
    attachment: {
      type: 'pdf',
      name: '_OF_DOG_BITE__202526.pdf',
      url: '#'
    }
  },
  {
    id: '4',
    category: 'Circulars',
    date: '07 Jan 2026',
    timestamp: '10:55 AM',
    title: 'REPORT & PHOTOGRAPH LINK OF GOLDEN JUBILLEE',
    preview: 'Please find attached the report and photograph link of the Golden Jubilee celebrations held last week.',
    fullContent: 'Please find attached the report and photograph link of the Golden Jubilee celebrations held last week. We thank all parents for their enthusiastic participation.'
  }
];