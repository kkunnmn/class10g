const DEFAULT_STUDENTS = [
  'Аминхайр', 'Анар', 'Баасансүрэн', 'Бадрах', 'Бархасвадь', 'Булган',
  'Буян-Арвижих', 'Бүжмаа', 'Ган-Очир', 'Гималай', 'Гэгээнбилэг',
  'Даваажаргал', 'Маралмаа', 'Машчухал', 'Мишээл З.', 'Мишээл Т.',
  'Мишээл Х.', 'Мөнхбаяр', 'Мөнхзолбоо', 'Номин-Учралт', 'Номуунзаяа',
  'Орчлонт', 'Содбилэг', 'Солонго', 'Сэргэлэнбаяр', 'Төгөлдөр',
  'Тэлмүүн', 'Тэмүүн', 'Ундрам', 'Урансувд', 'Ууганзаяа', 'Хангай',
  'Хангал', 'Хулан', 'Хүслэн', 'Цасангуа', 'Цэдэндамба', 'Эгшиглэн',
  'Энх-Үжин', 'Энхжин', 'Энхсарнай', 'Энэрлэн', 'Ялгуун'
];
const LEGACY_STUDENTS = [
  'Jamie Park', 'Minseo Kim', 'Jiho Lee', 'Sora Choi', 'Daniel Han', 'Yuna Jung',
  'Ethan Seo', 'Hana Lim', 'Noah Kang', 'Jiwon Yoon', 'Sophie Kwon', 'Jun Park',
  'Mia Song', 'Seojun Baek', 'Ella Shin', 'Hyun Woo', 'Lily Cho', 'Dohyun Jang',
  'Grace Oh', 'Taeyang Moon', 'Ava Ryu', 'Jin Lee', 'Chloe Nam', 'Minjun Hwang',
  ...Array.from({ length: 19 }, (_, index) => `Student ${String(index + 25).padStart(2, '0')}`)
];
const DEFAULT_ADMINS = ['admin'];
const ACCOUNT_SETUP_VERSION = 1;
const SEATING_LAYOUT_VERSION = 1;
const INITIAL_DESKS_PER_COLUMN = 9;
const INITIAL_DESK_COLUMNS = 3;
const INITIAL_SEATS_PER_DESK = 2;
const MAX_DESK_COLUMNS = 6;
const MAX_SEATS_PER_DESK = 6;
const ATTENDANCE_END_DATE = '2027-06-20';
const ATTENDANCE_STATUSES = ['Present', 'Late', 'Absent', 'Sick', 'Excused'];
let STUDENTS = DEFAULT_STUDENTS.slice();
let ADMINS = DEFAULT_ADMINS.slice();
const DEFAULT_SETTINGS = {
  className: '10г',
  grade: '10-р анги',
  academicYear: '2026–27',
  room: '322 тоот',
  classTeacher: 'Л.Норовринчин',
  classLeaders: 'Ган-Очир, Номуунзаяа',
  sportsLeader: 'Машчухал',
  artsLeader: 'Хангал',
  noticeTitle: 'A little classroom note',
  announcement: 'Remember to bring your books and return shared supplies to their home.',
  seatingFront: 'САМБАР · ЗУРАГТ',
  teacherDesk: 'Багшийн ширээ',
  seatColumns: INITIAL_DESK_COLUMNS,
  accent: 'sage'
};
const DEFAULT_SHELL_COPY = {
  login: {
    eyebrow: 'YOUR CLASS, IN GOOD ORDER',
    headline: 'A little more',
    emphasis: 'in sync.',
    heroDescription: 'One calm place for the everyday things that bring our class together.',
    noteIcon: '10G',
    noteTitle: 'Today is a fresh start.',
    noteDescription: 'Have a lovely day.',
    cardKicker: 'WELCOME BACK',
    title: 'Sign in to your class',
    cardDescription: 'Choose your role and enter your class access code.',
    roleLabel: 'Your role',
    studentRoleOption: 'Student',
    adminRoleOption: 'Administrator',
    accountLabel: 'Account',
    codeLabel: 'Class access code',
    codePlaceholder: 'Enter your access code',
    continueLabel: 'Continue',
    helpText: 'Don’t have a code? Ask your class administrator.',
    footerLeft: 'CLASS 10G · HOMEROOM',
    footerRight: 'Calmly, together.'
  },
  sidebar: {
    firstGroup: 'YOUR CLASS',
    secondGroup: 'CLASS LIFE',
    reminderTitle: 'A small reminder',
    reminderText: 'Little things, done together, make a lovely class.',
    reminderFooter: 'We’re better together.',
    tipIcon: '✳',
    brandTagline: 'HOMEROOM, ORGANIZED.',
    footerLeft: 'Made for the little moments that make a class.',
    footerRight: '10G · Together, let’s have a lovely class.'
  },
  accentColor: '#537b66'
};
const CUSTOMIZABLE_PAGES = {
  overview: {
    label: 'Overview', icon: '⌂', kicker: 'YOUR CLASS AT A GLANCE', title: 'Your class at a glance',
    menuGroup: 'primary', menuOrder: 1,
    description: 'A calm little overview of what’s happening in Class 10G.',
    sections: [['stats', 'Statistics'], ['dashboard', 'Timetable and quick links'], ['announcement', 'Class announcement']]
  },
  timetable: {
    label: 'Timetable', icon: '▦', kicker: 'FIVE DAYS, ONE CLASS', title: 'Class timetable',
    menuGroup: 'primary', menuOrder: 2,
    description: 'A steady rhythm for the week, with a little room to grow.',
    sections: [['schedule', 'Weekly schedule']]
  },
  attendance: {
    label: 'Attendance', icon: '◷', kicker: 'HERE, TOGETHER', title: 'Attendance',
    menuGroup: 'primary', menuOrder: 3,
    description: 'A simple check-in helps us look out for one another.',
    sections: [['controls', 'Date and filters'], ['table', 'Student attendance'], ['legend', 'Status legend']]
  },
  seating: {
    label: 'Seating plan', icon: '⊞', kicker: 'FIND YOUR PLACE', title: 'Seating plan',
    menuGroup: 'secondary', menuOrder: 1,
    description: 'A little map of our classroom. Seats are arranged from the front.',
    sections: [['plan', 'Classroom plan'], ['note', 'Seating reminder']]
  },
  phones: {
    label: 'Phone collection', icon: '▯', kicker: 'SAFE & SOUND', title: 'Phone collection',
    menuGroup: 'secondary', menuOrder: 2,
    description: 'A quick look at phones handed in for the school day.',
    sections: [['summary', 'Collection summary'], ['controls', 'Search and date'], ['roster', 'Student phone status']]
  },
  activities: {
    label: 'Activities', icon: '✳', kicker: 'MAKE SOMETHING TOGETHER', title: 'Activities',
    menuGroup: 'secondary', menuOrder: 3,
    description: 'Little passions make the best shared memories.',
    sections: [['participation', 'Activity information'], ['list', 'Activities list']]
  },
  cleaning: {
    label: 'Cleaning rota', icon: '✧', kicker: 'A SHARED LITTLE RITUAL', title: 'Cleaning rota',
    menuGroup: 'secondary', menuOrder: 4,
    description: 'A lovely classroom is something we make together.',
    sections: [['current', 'Next cleaning task'], ['schedule', 'Cleaning schedule']]
  },
  manage: {
    label: 'Manage class', icon: '⚙', kicker: 'CLASS MANAGEMENT', title: 'Manage class',
    menuGroup: 'secondary', menuOrder: 5,
    description: 'Manage students, administrators, class details, and access codes.',
    sections: [['actions', 'Management actions'], ['summary', 'Class summary'], ['students', 'Student accounts'], ['administrators', 'Administrator accounts']]
  }
};
const PERIOD_TIMES = [
  ['07:45', '08:25'], ['08:30', '09:10'], ['09:15', '09:55'],
  ['10:05', '10:45'], ['10:50', '11:30'], ['11:35', '12:15'],
  ['12:20', '13:00'], ['13:15', '13:55'], ['14:00', '14:40']
];
const LEGACY_SAMPLE_SUBJECTS = [
  ['Homeroom', 'Mathematics', 'English', 'Science', 'Korean', 'Art & Design'],
  ['Homeroom', 'English', 'Mathematics', 'History', 'Physical Education', 'Science'],
  ['Homeroom', 'Science', 'Korean', 'Mathematics', 'English', 'Club activity'],
  ['Homeroom', 'History', 'Science', 'English', 'Mathematics', 'Music'],
  ['Homeroom', 'Korean', 'Mathematics', 'English', 'Physical Education', 'Class meeting']
];
function makeTimetableDay(day, lessons) {
  return {
    day,
    lessons: lessons.map(([start, end, subject, teacher, mark]) => [
      start, end, subject, teacher,
      mark || subject.split(/\s+/).map(word => word[0]).slice(0, 2).join('')
    ])
  };
}
const TIMETABLE = [
  makeTimetableDay('Monday', [
    ['07:45', '08:25', 'ҮНДЭСНИЙ БИЧИГ', 'РЭГЗЭНХАНД'],
    ['08:30', '09:10', 'ҮНДЭСНИЙ БИЧИГ', 'РЭГЗЭНХАНД'],
    ['09:15', '09:55', 'МАТЕМАТИК', 'ОЮУНДАРЬ'],
    ['10:05', '10:45', 'МАТЕМАТИК', 'ОЮУНДАРЬ'],
    ['10:50', '11:30', 'НИЙГЭМ СУДЛАЛ', 'ДОЛГОРСҮРЭН'],
    ['11:35', '12:15', 'НИЙГЭМ СУДЛАЛ', 'ДОЛГОРСҮРЭН'],
    ['12:20', '13:00', 'АНГЛИ ХЭЛ СОНГОН', 'ЖАВХЛАНТУЯА'],
    ['12:20', '13:00', 'НИЙГЭМ СОНГОН', 'СҮРЭНХҮҮ']
  ]),
  makeTimetableDay('Tuesday', [
    ['07:45', '08:25', 'ФИЗИК', 'ӨЛЗИЙБАТ'],
    ['08:30', '09:10', 'ФИЗИК', 'ӨЛЗИЙБАТ'],
    ['09:15', '09:55', 'ХИМИ', 'АЛТАНГЭРЭЛ'],
    ['10:05', '10:45', 'ХИМИ', 'АЛТАНГЭРЭЛ'],
    ['10:50', '11:30', 'МАТЕМАТИК', 'ОЮУНДАРЬ'],
    ['11:35', '12:15', 'БИЕИЙН ТАМИР', 'БАТНАСАН'],
    ['12:20', '13:00', 'МОНГОЛ ХЭЛ, БИЧИГ СОНГОН', 'РЭГЗЭНХАНД'],
    ['12:20', '13:00', 'НИЙГЭМ СОНГОН', 'СҮРЭНХҮҮ'],
    ['13:15', '13:55', 'ХИМИ СОНГОН', 'АЛТАНГЭРЭЛ'],
    ['13:15', '13:55', 'НИЙГЭМ СОНГОН', 'СҮРЭНХҮҮ']
  ]),
  makeTimetableDay('Wednesday', [
    ['07:45', '08:25', 'ГАЗАРЗҮЙ', 'БАТНАСАН'],
    ['08:30', '09:10', 'ГАЗАРЗҮЙ', 'БАТНАСАН'],
    ['09:15', '09:55', 'ТҮҮХ', 'ДОЛГОРСҮРЭН'],
    ['10:05', '10:45', 'БИОЛОГИ', 'ОТГОН-ЭРДЭНЭ'],
    ['10:50', '11:30', 'БИОЛОГИ', 'ОТГОН-ЭРДЭНЭ'],
    ['11:35', '12:15', 'ФИЗИК СОНГОН', 'ӨЛЗИЙБАТ'],
    ['11:35', '12:15', 'БИОЛОГИ СОНГОН', 'ОТГОН-ЭРДЭНЭ'],
    ['12:20', '13:00', 'МАТЕМАТИК СОНГОН', 'ЦЭРЭНПҮНЦАГ']
  ]),
  makeTimetableDay('Thursday', [
    ['07:45', '08:25', 'АНГЛИ ХЭЛ', 'СОЛОНГО'],
    ['08:30', '09:10', 'АНГЛИ ХЭЛ', 'СОЛОНГО'],
    ['09:15', '09:55', 'ЭРҮҮЛ МЭНД', 'ОЮУНСҮРЭН'],
    ['10:05', '10:45', 'ИРГЭНИЙ ЁС ЗҮЙН БОЛОВСРОЛ', 'ДОЛГОРСҮРЭН'],
    ['10:50', '11:30', 'ИРГЭНИЙ ЁС ЗҮЙН БОЛОВСРОЛ', 'ДОЛГОРСҮРЭН'],
    ['12:20', '13:00', 'МЭДЭЭЛЭЛ ТЕХНОЛОГИ СОНГОН', 'БАТЦЭЦЭГ'],
    ['12:20', '13:00', 'БИЗНЕС СОНГОН', 'СҮРЭНХҮҮ']
  ]),
  makeTimetableDay('Friday', [
    ['07:45', '08:25', 'МЭДЭЭЛЭЛ ЗҮЙ', 'БАТЦЭЦЭГ'],
    ['08:30', '09:10', 'БИЕИЙН ТАМИР', 'БАТНАСАН'],
    ['09:15', '09:55', 'МОНГОЛ ХЭЛ', 'РЭГЗЭНХАНД'],
    ['10:05', '10:45', 'УРАН ЗОХИОЛ', 'РЭГЗЭНХАНД'],
    ['10:50', '11:30', 'ДИЗАЙН, ЗУРАГ ЗҮЙ ТЕХНОЛОГИ', 'ИТГЭЛ'],
    ['11:35', '12:15', 'АНГЛИ ХЭЛ', 'СОЛОНГО']
  ])
];
const DEFAULT_ACTIVITIES = [
  { title: 'Намрын Спартакад', category: 'SPORTS', date: '2026.09.28–10.01', description: 'Сургуулийн намрын спортын тэмцээн.', emoji: '🏅', members: 0, sections: [] },
  { title: 'Урлагийн наадмын бэлтгэл', category: 'ARTS', date: '2026.11.30–12.06', description: 'Урлагийн наадамд бэлтгэх хугацаа.', emoji: '🎨', members: 0, sections: [] },
  { title: 'Урлагийн наадам', category: 'ARTS', date: '2026.12.07–08', description: 'Сургуулийн урлагийн наадам.', emoji: '🎭', members: 0, sections: [] },
  { title: 'DIAMOND-2027 хувцас загварын тэмцээн', category: 'ARTS', date: '2027.02.17–19', description: 'Хувцас загварын тэмцээн.', emoji: '💎', members: 0, sections: [] },
  { title: 'Волейболын тэмцээн', category: 'SPORTS', date: '2026.12.21–23', description: 'Сургуулийн волейболын тэмцээн.', emoji: '🏐', members: 0, sections: [] },
  { title: 'Сагсан бөмбөгийн тэмцээн', category: 'SPORTS', date: '2027.03.22–24', description: 'Сургуулийн сагсан бөмбөгийн тэмцээн.', emoji: '🏀', members: 0, sections: [] },
  { title: 'Дээлтэй монгол хүүхэд', category: 'CULTURE', date: '2027.02.03–05', description: 'Дээлтэй монгол хүүхэд арга хэмжээ.', emoji: '🧵', members: 0, sections: [] },
  { title: 'Төгсөлтийн баяр', category: 'COMMUNITY', date: '2027 оны 5-р сарын 4-р долоо хоног', description: 'Төгсөлтийн баяр.', emoji: '🎓', members: 0, sections: [] },
  { title: 'Анги дэвших шалгалт', category: 'COMMUNITY', date: '2027 оны 6-р сарын 1–2-р долоо хоног', description: 'Анги дэвших шалгалт.', emoji: '📝', members: 0, sections: [] }
];
const LEGACY_ACTIVITY_TITLES = ['Little Green Club', 'After-school Badminton', 'Class 10G Book Circle'];
const ACTIVITY_SCHEDULE_VERSION = 1;
const DEFAULT_CLEANING = [
  { date: '', label: '1-р ээлж', title: 'Их цэвэрлэгээ', description: 'Ээлжийн сурагчид', team: ['Хангал', 'Хулан', 'Энэрлэн', 'Хүслэн', 'Баасансүрэн', 'Гималай', 'Сэргэлэнбаяр', 'Мишээл Т.'], completed: [], done: false },
  { date: '', label: '2-р ээлж', title: 'Их цэвэрлэгээ', description: 'Ээлжийн сурагчид', team: ['Машчухал', 'Мөнхбаяр', 'Мөнхзолбоо', 'Орчлонт', 'Гэгээнбилэг', 'Номуунзаяа', 'Ялгуун', 'Энх-Үжин'], completed: [], done: false },
  { date: '', label: '3-р ээлж', title: 'Их цэвэрлэгээ', description: 'Ээлжийн сурагчид', team: ['Содбилэг', 'Ууганзаяа', 'Даваажаргал', 'Цасангуа', 'Энхсарнай', 'Цэдэндамба', 'Тэмүүн', 'Номин-Учралт'], completed: [], done: false },
  { date: '', label: '4-р ээлж', title: 'Их цэвэрлэгээ', description: 'Ээлжийн сурагчид', team: ['Мишээл Х.', 'Хангай', 'Бархасвадь', 'Анар', 'Булган', 'Бадрах', 'Маралмаа', 'Эгшиглэн'], completed: [], done: false },
  { date: '', label: '5-р ээлж', title: 'Их цэвэрлэгээ', description: 'Ээлжийн сурагчид', team: ['Буян-Арвижих', 'Мишээл З.', 'Солонго', 'Төгөлдөр', 'Ундрам', 'Энхжин', 'Тэлмүүн', 'Ган-Очир'], completed: [], done: false }
];
const LEGACY_CLEANING_TITLES = ['Windows & sills', 'Bookshelves & reading corner', 'Desks & chair legs', 'Classroom supplies', 'Floors & classroom plants', 'Board & classroom doors'];
const CLEANING_ROSTER_VERSION = 1;

const STORAGE_KEY = 'class10g-data-v1';
const LANGUAGE_KEY = 'class10g-language';
const TRANSLATIONS = {
  'YOUR CLASS, IN GOOD ORDER': 'АНГИ ТАЙВАН, БҮХ ЗҮЙЛ ЦЭГЦТЭЙ',
  'HOMEROOM, ORGANIZED.': 'АНГИ ХАМТ ОЛОН',
  'WELCOME BACK': 'ТАВТАЙ МОРИЛ',
  'Sign in to your class': 'Ангидаа нэвтрэх',
  'Choose your role and enter your class access code.': 'Эрхээ сонгоод ангийн нэвтрэх кодоо оруулна уу.',
  'Your role': 'Таны эрх',
  'Account': 'Бүртгэл',
  'Student': 'Сурагч',
  'Administrator': 'Администратор',
  'Class access code': 'Ангийн нэвтрэх код',
  'Enter your access code': 'Нэвтрэх кодоо оруулна уу',
  'Continue': 'Үргэлжлүүлэх',
  'Don’t have a code? Ask your class administrator.': 'Код байхгүй юу? Ангийнхаа администратороос асууна уу.',
  'Today is a fresh start.': 'Өнөөдөр шинэ эхлэл.',
  'Have a lovely day.': 'Өдрийг сайхан өнгөрүүлээрэй.',
  'Calmly, together.': 'Тайван, хамтдаа.',
  'Together, let’s have a lovely class.': 'Хамтдаа сайхан ангиа бүтээцгээе.',
  'One calm place for the everyday things that bring our class together.': 'Ангийн өдөр тутмын ажлыг нэг дороос, тайван зохицуулаарай.',
  'A little more': 'Илүү их',
  'in sync.': 'нэг хэмнэлд.',
  'Class 10G home': 'Class 10G нүүр хуудас',
  'Main navigation': 'Үндсэн цэс',
  'Open navigation': 'Цэс нээх',
  'We’re better together.': 'Бид хамтдаа илүү хүчтэй.',
  'Switch language': 'Хэл солих',
  'Switch language to English': 'Англи хэл рүү шилжих',
  'Switch to Mongolian': 'Хэлийг монгол болгох',
  'Switch to dark mode': 'Харанхуй горимд шилжих',
  'Switch to light mode': 'Гэрэлтэй горимд шилжих',
  'Grade 10': '10-р анги',
  'Homeroom · 2026–27': 'Анги · 2026–27',
  'YOUR CLASS': 'ТАНЫ АНГИ',
  'Overview': 'Ерөнхий',
  'Timetable': 'Хичээлийн хуваарь',
  'Attendance': 'Ирц',
  'CLASS LIFE': 'АНГИЙН АМЬДРАЛ',
  'Seating plan': 'Суудлын хуваарь',
  'Phone collection': 'Утас хураалт',
  'Activities': 'Дугуйлан, үйл ажиллагаа',
  'Cleaning rota': 'Их цэвэрлэгээний хуваарь',
  'A small reminder': 'Сануулахад',
  'Little things, done together, make a lovely class.': 'Жижиг зүйлсийг хамтдаа хийвэл анги маань илүү сайхан болно.',
  'Made for the little moments that make a class.': 'Ангийн дурсамж бүтээх мөчүүдэд зориулав.',
  'YOUR CLASS AT A GLANCE': 'АНГИЙН МЭДЭЭЛЭЛ',
  'Welcome back, Ms. Kim.': 'Тавтай морил, Ким багш аа.',
  'Good to see you, Jamie.': 'Тантай уулзахад таатай байна, Аминхайр.',
  'Welcome back, ': 'Тавтай морил, ',
  'Good to see you, ': 'Тантай уулзахад таатай байна, ',
  'A calm little overview of what’s happening in Class 10G.': '10G ангид болж буй зүйлсийг нэг дороос хараарай.',
  'Students present': 'Ирсэн сурагчид',
  'Classmates here': 'Ирсэн ангийнхан',
  'Checked in for today': 'Өнөөдрийн ирц',
  'Present in homeroom today': 'Өнөөдөр ангийн цагт ирсэн',
  'Phones collected': 'Хураасан утас',
  'In the collection box': 'Хураах хайрцагт',
  'Class activities': 'Ангийн үйл ажиллагаа',
  'Ways to get involved': 'Оролцох боломжууд',
  'Cleaning team': 'Цэвэрлэгээний баг',
  ' students': ' сурагч',
  'On the next class rota': 'Дараагийн ээлж',
  'Your next clean': 'Таны дараагийн ээлж',
  'All set': 'Дууссан',
  'Coming up': 'Удахгүй',
  'Today’s timetable': 'Өнөөдрийн хуваарь',
  'Next school day': 'Дараагийн хичээлийн өдөр',
  'Full timetable ↗': 'Бүх хуваарь ↗',
  'Around the classroom': 'Ангийн булан',
  'Everything you need, right here.': 'Хэрэгтэй бүх зүйл нэг дор.',
  'Today’s roll call': 'Өнөөдрийн ирц',
  'Up next · ': 'Дараагийн хичээл · ',
  'Find your seat': 'Суудлаа олох',
  'Classroom seating plan': 'Ангийн суудлын зураг',
  ' phones collected': ' утас хураасан',
  'Next up: ': 'Дараагийн ээлж: ',
  'A little classroom note': 'Ангийн бяцхан сануулга',
  'Remember to bring your books and return shared supplies to their home.': 'Номоо авчирч, ангийн хэрэглэлийг байранд нь тавиарай.',
  'Small acts of kindness make a lovely classroom.': 'Бяцхан сайхан үйлдэл ангиа илүү тухтай болгодог.',
  'Explore activities ↗': 'Үйл ажиллагаатай танилцах ↗',
  'FIVE DAYS, ONE CLASS': 'ТАВАН ӨДӨР, НЭГ АНГИ',
  'Class timetable': 'Хичээлийн хуваарь',
  'Period 7': '7-р цаг',
  'Period 8': '8-р цаг',
  'Period 9': '9-р цаг',
  'A steady rhythm for the week, with a little room to grow.': 'Долоо хоногийн хичээлийн хуваарь.',
  'Room 204': '204-р өрөө',
  'Monday to Friday': 'Даваагаас Баасан',
  'Class periods: 07:45–14:40': 'Хичээлийн цаг: 07:45–14:40',
  'lessons · Room 204': 'хичээл · 204-р өрөө',
  'Monday': 'Даваа',
  'Tuesday': 'Мягмар',
  'Wednesday': 'Лхагва',
  'Thursday': 'Пүрэв',
  'Friday': 'Баасан',
  'Today': 'Өнөөдөр',
  'AM': 'ӨӨ',
  'PM': 'ҮХ',
  'Homeroom': 'Ангийн цаг',
  'Mathematics': 'Математик',
  'English': 'Англи хэл',
  'Science': 'Байгалийн ухаан',
  'Korean': 'Солонгос хэл',
  'Art & Design': 'Дүрслэх урлаг, дизайн',
  'History': 'Түүх',
  'Physical Education': 'Биеийн тамир',
  'Club activity': 'Дугуйлан',
  'Music': 'Хөгжим',
  'Class meeting': 'Ангийн хурал',
  'Various': 'Багш нар',
  'HERE, TOGETHER': 'ХАМТДАА, ИРЦТЭЙ',
  'A simple check-in helps us look out for one another.': 'Ирцээ бүртгүүлснээр бид бие биедээ анхаарал тавина.',
  'Everyone': 'Бүгд',
  'Filter attendance': 'Ирц шүүх',
  'Present': 'Ирсэн',
  'Late': 'Хоцорсон',
  'Absent': 'Тасалсан',
  'Sick': 'Өвчтэй',
  'Excused': 'Чөлөөтэй',
  'Changes save automatically': 'Өөрчлөлт автоматаар хадгалагдана',
  'Your check-in for today': 'Таны өнөөдрийн ирц',
  'You’re marked as ': 'Таны ирцийг ',
  'present': 'ирсэн',
  'late': 'хоцорсон',
  'absent': 'тасалсан',
  'sick': 'өвчтэй',
  'excused': 'чөлөөтэй',
  'Not recorded': 'Бүртгээгүй',
  'Days': 'Өдөр',
  ' recorded days': ' бүртгэсэн өдөр',
  'Through June 20, 2027 · ': '2027 оны 6-р сарын 20 хүртэл · ',
  'Download report (PDF)': 'Тайлан татах (PDF)',
  'Recorded days': 'Бүртгэсэн өдөр',
  'Monthly attendance': 'Сарын ирц',
  'Overall attendance totals': 'Нийт ирцийн дүн',
  'Class totals': 'Ангийн нийт дүн',
  'Attendance recorded through June 20, 2027': 'Ирцийг 2027 оны 6-р сарын 20 хүртэл бүртгэнэ',
  'Record attendance through June 20, 2027 · Changes save automatically': 'Ирцийг 2027 оны 6-р сарын 20 хүртэл бүртгэнэ · Өөрчлөлт автоматаар хадгалагдана',
  'Attendance can only be recorded through June 20, 2027.': 'Ирцийг зөвхөн 2027 оны 6-р сарын 20 хүртэл бүртгэх боломжтой.',
  'Attendance PDF downloaded.': 'Ирцийн PDF тайлан татагдлаа.',
  'Could not create the attendance PDF report.': 'Ирцийн PDF тайлан үүсгэж чадсангүй.',
  'Please speak with Ms. Kim if this needs an update.': 'Өөрчлөх шаардлагатай бол Ким багштай ярилцана уу.',
  'STUDENT': 'СУРАГЧ',
  'STATUS': 'ТӨЛӨВ',
  'CHECK-IN': 'БҮРТГЭЛ',
  'UPDATE STATUS': 'ТӨЛӨВ ӨӨРЧЛӨХ',
  'No students match this filter.': 'Энэ шүүлтэд тохирох сурагч алга.',
  'FIND YOUR PLACE': 'СУУДЛАА ОЛООРОЙ',
  'A little map of our classroom. Seats are arranged from the front.': 'Манай ангийн суудлын зураг. Суудлыг урдаас нь харуулав.',
  'Choose a name to update a seat': 'Нэр сонгож суудлыг өөрчилнө үү',
  'Choose a day': 'Өдөр сонгоно уу',
  'Desk number': 'Ширээний дугаар',
  'Branch': 'Салаа',
  'Seat count': 'Суудлын тоо',
  'Branch count': 'Салааны тоо',
  'Add desk': 'Ширээ нэмэх',
  'Remove desk': 'Ширээ устгах',
  'Desk number updated.': 'Ширээний дугаар шинэчлэгдлээ.',
  'Desk added.': 'Ширээ нэмлээ.',
  'Desk removed.': 'Ширээ хаслаа.',
  'Seat count updated.': 'Суудлын тоог шинэчиллээ.',
  'Seat branches updated.': 'Салааны тоог шинэчиллээ.',
  'Desk branch updated.': 'Ширээний салааг шинэчиллээ.',
  'Desk numbers must be unique.': 'Ширээний дугаар давхцах ёсгүй.',
  'Please enter a valid desk number.': 'Ширээний зөв дугаар оруулна уу.',
  'At least one desk must remain.': 'Дор хаяж нэг ширээ үлдээх шаардлагатай.',
  'There is not enough room to move students from this desk. Add seats or another desk first.': 'Энэ ширээнээс сурагчдыг шилжүүлэх зай хүрэлцэхгүй байна. Эхлээд суудал эсвэл ширээ нэмнэ үү.',
  'There is no empty seat. Add a desk or seat to make room.': 'Сул суудал алга. Ширээ эсвэл суудал нэмж зай гаргана уу.',
  'WHITEBOARD · FRONT OF CLASS': 'САМБАР · АНГИЙН ӨМНӨ ХЭСЭГ',
  'SEAT ': 'СУУДАЛ ',
  'DESK ': 'ШИРЭЭ ',
  'Open seat': 'Сул суудал',
  ' branches × ': ' салаа × ',
  ' desks · ': ' ширээ · ',
  ' seats': ' суудал',
  ' classmates · ': ' сурагч · ',
  ' seats assigned': ' суудалд хуваарилагдсан',
  'TEACHER’S DESK': 'БАГШИЙН ШИРЭЭ',
  'Student seat': 'Сурагчийн суудал',
  ' classmates · 4 rows': ' сурагч · 4 эгнээ',
  'Good seat, good day.': 'Тав тухтай суудал, сайхан өдөр.',
  'Please keep your area tidy and leave space for everyone to move around comfortably.': 'Суудлаа цэвэрхэн байлгаж, бусдад чөлөөтэй зорчих зай үлдээгээрэй.',
  'SAFE & SOUND': 'АЮУЛГҮЙ, НАЙДВАРТАЙ',
  'Phone collection': 'Утас хураалт',
  'A quick look at phones handed in for the school day.': 'Өнөөдөр хураалгасан утасны мэдээлэл.',
  ' phones in the collection box': ' утас хураах хайрцагт байна',
  ' still to hand in. Thank you for keeping phones safe.': ' утас хураалгаагүй байна. Утсаа хураалгасанд баярлалаа.',
  'All phones are safely collected. Thank you, everyone!': 'Бүх утсыг аюулгүй хураалаа. Бүгдэд баярлалаа!',
  'Find a student…': 'Сурагч хайх…',
  'Admin can update submission status': 'Администратор төлөв шинэчлэх боломжтой',
  'Status is updated by the class administrator': 'Төлөвийг ангийн администратор шинэчилнэ',
  'PHONE STATUS': 'УТАСНЫ ТӨЛӨВ',
  'ADMIN ACTION': 'АДМИНЫ ҮЙЛДЭЛ',
  'Submitted': 'Хураалгасан',
  'Not submitted': 'Хураалгаагүй',
  'Mark not submitted': 'Хураалгаагүй болгох',
  'Mark submitted': 'Хураалгасан болгох',
  'No students found.': 'Сурагч олдсонгүй.',
  '(you)': '(та)',
  'MAKE SOMETHING TOGETHER': 'ХАМТДАА БҮТЭЭЦГЭЭЕ',
  'Little passions make the best shared memories.': 'Сонирхлоо хуваалцаж, сайхан дурсамж бүтээцгээе.',
  '＋ Add activity': '＋ Үйл ажиллагаа нэмэх',
  'Everyone is welcome — ask Ms. Kim how to join.': 'Бүгд оролцох боломжтой — Ким багшаас асуугаарай.',
  ' classmates interested': ' ангийнхан сонирхож байна',
  'Come join us ↗': 'Бидэнтэй нэгдээрэй ↗',
  'No activities yet. Add one to get started.': 'Үйл ажиллагаа алга. Эхнийхийг нэмнэ үү.',
  'A SHARED LITTLE RITUAL': 'ХАМТЫН САЙХАН ДАДАЛ',
  'Cleaning rota': 'Их цэвэрлэгээний хуваарь',
  'A lovely classroom is something we make together.': 'Цэвэр, сайхан ангиа хамтдаа бүтээцгээе.',
  '＋ Add schedule': '＋ Хуваарь нэмэх',
  'Manage class': 'Анги удирдах',
  'Customize interface': 'Интерфэйсийг өөрчлөх',
  'Edit page content, navigation, layout, login text, icons, and colors. Changes are shared with students.': 'Хуудасны мэдээлэл, цэс, бүтэц, нэвтрэх хэсэг, дүрс, өнгийг засна. Өөрчлөлт сурагчдад харагдана.',
  'Page design and content': 'Хуудасны загвар ба мэдээлэл',
  'CLASS CUSTOMIZATION': 'АНГИЙН ТОХИРГОО',
  'Login page': 'Нэвтрэх хуудас',
  'Sidebar and footer': 'Хажуугийн цэс ба хөл хэсэг',
  'Appearance': 'Харагдах байдал',
  'Save login and sidebar': 'Нэвтрэх хэсэг, цэс хадгалах',
  'Pages and sections': 'Хуудас ба хэсгүүд',
  'Edit each page’s menu name, heading, description, icon, section visibility, and order.': 'Хуудас бүрийн цэсний нэр, гарчиг, тайлбар, дүрс, харагдах хэсэг, дарааллыг өөрчилнө.',
  'Welcome eyebrow': 'Нэвтрэх хэсгийн дээд бичвэр',
  'Main headline': 'Үндсэн гарчиг',
  'Headline emphasis': 'Гарчгийн онцлох мөр',
  'Intro paragraph': 'Танилцуулга',
  'Note icon or text': 'Тэмдэг эсвэл дүрс',
  'Note title': 'Санамжийн гарчиг',
  'Note description': 'Санамжийн тайлбар',
  'Card eyebrow': 'Нэвтрэх картын дээд бичвэр',
  'Login heading': 'Нэвтрэх гарчиг',
  'Login description': 'Нэвтрэх тайлбар',
  'Role label': 'Эрхийн талбарын нэр',
  'Student option': 'Сурагчийн сонголт',
  'Admin option': 'Админы сонголт',
  'Account label': 'Бүртгэлийн талбарын нэр',
  'Code label': 'Кодын талбарын нэр',
  'Code placeholder': 'Кодын талбарын жишээ',
  'Continue button': 'Үргэлжлүүлэх товчны нэр',
  'Login help text': 'Нэвтрэх тусламжийн текст',
  'Login footer left': 'Нэвтрэх хуудасны зүүн хөл текст',
  'Login footer right': 'Нэвтрэх хуудасны баруун хөл текст',
  'First menu group': 'Эхний цэсний бүлэг',
  'Second menu group': 'Хоёр дахь цэсний бүлэг',
  'Reminder icon': 'Санамжийн дүрс',
  'Reminder title': 'Санамжийн гарчиг',
  'Reminder text': 'Санамжийн текст',
  'Reminder footer': 'Санамжийн доод текст',
  'Brand tagline': 'Логоны доорх текст',
  'App footer left': 'Аппын зүүн хөл текст',
  'App footer right': 'Аппын баруун хөл текст',
  'Accent color': 'Өргөлтийн өнгө',
  'Sidebar page name': 'Хажуугийн цэсний нэр',
  'Menu icon': 'Цэсний дүрс',
  'Sidebar group': 'Хажуугийн цэсний бүлэг',
  'Order in sidebar': 'Хажуугийн цэсний дараалал',
  'Page kicker': 'Хуудасны дээд бичвэр',
  'Page title': 'Хуудасны гарчиг',
  'Page description': 'Хуудасны тайлбар',
  'Page sections': 'Хуудасны хэсгүүд',
  'Visibility': 'Харагдах эсэх',
  'Order': 'Дараалал',
  'Shown': 'Харуулах',
  'Hidden': 'Нуух',
  'First group': 'Эхний бүлэг',
  'Second group': 'Хоёр дахь бүлэг',
  'Save page design': 'Хуудасны загвар хадгалах',
  'Statistics': 'Үзүүлэлтүүд',
  'Timetable and quick links': 'Хуваарь ба товчлол',
  'Class announcement': 'Ангийн зар',
  'Weekly schedule': 'Долоо хоногийн хуваарь',
  'Date and filters': 'Огноо ба шүүлтүүр',
  'Student attendance': 'Сурагчдын ирц',
  'Status legend': 'Төлөвийн тайлбар',
  'Classroom plan': 'Ангийн зураглал',
  'Seating reminder': 'Суудлын санамж',
  'Collection summary': 'Хураалтын тойм',
  'Search and date': 'Хайлт ба огноо',
  'Student phone status': 'Сурагчдын утасны төлөв',
  'Activity information': 'Үйл ажиллагааны мэдээлэл',
  'Activities list': 'Үйл ажиллагааны жагсаалт',
  'Next cleaning task': 'Дараагийн цэвэрлэгээ',
  'Cleaning schedule': 'Цэвэрлэгээний хуваарь',
  'Management actions': 'Удирдлагын үйлдлүүд',
  'Class summary': 'Ангийн тойм',
  'Student accounts': 'Сурагчийн бүртгэл',
  'Administrator accounts': 'Администраторын бүртгэл',
  'Choose a valid accent color.': 'Зөв өнгө сонгоно уу.',
  'Enter a valid time in 24-hour format, such as 07:45.': 'Цагийг 24 цагийн форматаар оруулна уу. Жишээ: 07:45.',
  'The end time must be after the start time.': 'Дуусах цаг нь эхлэх цагаас хойш байх ёстой.',
  'Attendance time saved.': 'Ирцийн цаг хадгалагдлаа.',
  'Login and sidebar customization saved.': 'Нэвтрэх хэсэг болон цэсний тохиргоо хадгалагдлаа.',
  'Page customization saved.': 'Хуудасны тохиргоо хадгалагдлаа.',
  'Edit': 'Засах',
  'CLASS MANAGEMENT': 'АНГИЙН УДИРДЛАГА',
  'Manage students, administrators, class details, and access codes.': 'Сурагч, админ, ангийн мэдээлэл болон кодоо удирдана.',
  'Students': 'Сурагчид',
  'Administrators': 'Администраторууд',
  'Class details': 'Ангийн мэдээлэл',
  'Access codes': 'Нэвтрэх кодууд',
  'Edit class details': 'Ангийн мэдээлэл засах',
  'Edit access codes': 'Нэвтрэх код засах',
  '＋ Add student': '＋ Сурагч нэмэх',
  '＋ Add administrator': '＋ Админ нэмэх',
  'Save changes': 'Өөрчлөлт хадгалах',
  'Remove account': 'Бүртгэл устгах',
  'Access code': 'Нэвтрэх код',
  'Individual access code': 'Хувийн нэвтрэх код',
  'Individual access codes': 'Хувийн нэвтрэх кодууд',
  'Phone number': 'Утасны дугаар',
  'PHONE NUMBER': 'УТАСНЫ ДУГААР',
  'INDIVIDUAL ACCESS CODE': 'ХУВИЙН НЭВТРЭХ КОД',
  'Phone numbers and individual access codes': 'Утасны дугаар ба хувийн нэвтрэх код',
  'Each administrator has a unique access code': 'Администратор бүр өөрийн нэвтрэх кодтой',
  'Each account has a unique code, editable in its account details.': 'Бүртгэл бүр өөр кодтой бөгөөд мэдээлэл хэсэгт засаж болно.',
  'The classroom has reached its 54-seat capacity.': 'Ангийн суудлын дээд хэмжээ 54-д хүрлээ.',
  'Every account must have a different access code.': 'Бүртгэл бүр давхардаагүй нэвтрэх кодтой байх шаардлагатай.',
  'Student name': 'Сурагчийн нэр',
  'Administrator name': 'Админы нэр',
  'Class name': 'Ангийн нэр',
  'Grade': 'Анги',
  'Academic year': 'Хичээлийн жил',
  'Classroom': 'Анги танхим',
  'Announcement title': 'Зарын гарчиг',
  'Announcement': 'Зар',
  'Front of classroom': 'Ангийн урд хэсэг',
  'Teacher desk label': 'Багшийн ширээний нэр',
  'Accent color': 'Өргөлтийн өнгө',
  'Sage green': 'Ногоон',
  'Ocean blue': 'Цэнхэр',
  'Lavender': 'Нил ягаан',
  'Edit student': 'Сурагч засах',
  'Edit administrator': 'Админ засах',
  'Remove student': 'Сурагч устгах',
  'Remove administrator': 'Админ устгах',
  'Edit activity': 'Үйл ажиллагаа засах',
  'Edit cleaning task': 'Цэвэрлэгээний ажил засах',
  'Edit lesson': 'Хичээл засах',
  'Edit announcement': 'Зар засах',
  'Assigned students (comma separated)': 'Хариуцсан сурагчид (таслалаар тусгаарлана)',
  'Activity description': 'Үйл ажиллагааны тайлбар',
  'Number of interested students': 'Сонирхож буй сурагчдын тоо',
  'Administrator code': 'Администраторын код',
  'Student code': 'Сурагчийн код',
  'COMMUNITY': 'ХАМТ ОЛОН',
  'ARTS': 'УРЛАГ',
  'Please enter a unique name.': 'Давхцаагүй нэр оруулна уу.',
  'Seat branches must be between 1 and 6.': 'Салааны тоо 1–6 хооронд байна.',
  'Enter two different, non-empty access codes.': 'Хоёр өөр, хоосон биш нэвтрэх код оруулна уу.',
  'Enter a participant count within the class size.': 'Сонирхогчдын тоо ангийн сурагчдын тооноос хэтрэхгүй байна.',
  'Choose assigned students from the current class roster.': 'Одоогийн сурагчдын нэрсээс сонгоно уу.',
  'This code is shared by all accounts with this role.': 'Энэ эрхтэй бүх бүртгэл ижил код ашиглана.',
  'Student accounts': 'Сурагчийн бүртгэл',
  'Admin accounts': 'Админы бүртгэл',
  'No accounts yet.': 'Бүртгэл алга.',
  'This week': 'Энэ долоо хоног',
  'Next week': 'Ирэх долоо хоног',
  'Dec 1 – 5': '12-р сарын 1–5',
  'Dec 8 – 12': '12-р сарын 8–12',
  'Dec 15 – 19': '12-р сарын 15–19',
  'Dec 22 – 26': '12-р сарын 22–26',
  'Dec 29 – Jan 2': '12-р сарын 29 – 1-р сарын 2',
  'Jan 5 – 9': '1-р сарын 5–9',
  'Windows & sills': 'Цонх, тавцан',
  'Wipe windows, tidy the sill plants': 'Цонх арчиж, цонхны ургамлыг цэгцлэх',
  'Bookshelves & reading corner': 'Номын тавиур, уншлагын булан',
  'Dust shelves, straighten shared books': 'Тавиурын тоос арчиж, ном цэгцлэх',
  'Desks & chair legs': 'Ширээ, сандлын хөл',
  'Wipe down desks and check chair feet': 'Ширээ арчиж, сандлын хөлийг шалгах',
  'Classroom supplies': 'Ангийн хэрэглэл',
  'Sort shared stationery and art supplies': 'Бичиг хэрэг, урлагийн хэрэгслийг ангилах',
  'Floors & classroom plants': 'Шал, ангийн ургамал',
  'Sweep under desks and water class plants': 'Ширээний доогуур шүүрдэж, ургамал услах',
  'Board & classroom doors': 'Самбар, ангийн хаалга',
  'Clean the board and wipe door handles': 'Самбар цэвэрлэж, хаалганы бариул арчих',
  'Next up · ': 'Дараагийн ээлж · ',
  'Done': 'Дууссан',
  'Upcoming': 'Удахгүй',
  'Mark upcoming': 'Хүлээгдэж буй болгох',
  'Mark complete': 'Дууссан болгох',
  'Every other Wednesday': 'Өнжөөд Лхагва гарагт',
  'Tuesdays · 3:30 PM': 'Мягмар гараг · 15:30',
  'Fridays · Lunch break': 'Баасан гараг · Үдийн завсарлага',
  'ENVIRONMENT': 'БАЙГАЛЬ ОРЧИН',
  'SPORTS': 'СПОРТ',
  'CULTURE': 'СОЁЛ',
  'Little Green Club': 'Ногоон дэлхий клуб',
  'Small hands, greener halls. Join us to care for our classroom plants and school garden.': 'Бяцхан гарууд, ногоон орчин. Ангийн ургамал, сургуулийн цэцэрлэгээ хамт арчилъя.',
  'After-school Badminton': 'Хичээлийн дараах бадминтон',
  'A friendly game, a little movement, and lots of laughter after the last bell.': 'Сүүлийн хонхны дараа нөхөрсөг тоглож, хөдөлгөөнтэй, хөгжилтэй байцгаая.',
  'Class 10G Book Circle': '10G ангийн номын клуб',
  'Bring a book you love. Read together, share a thought, and discover something new.': 'Дуртай номоо авчраарай. Хамт уншиж, бодлоо хуваалцан, шинэ зүйл нээцгээе.',
  'Add an activity': 'Үйл ажиллагаа нэмэх',
  'Share something lovely for the class to do together.': 'Ангийнхантайгаа хамт хийх сайхан зүйлээ хуваалцаарай.',
  'Activity name': 'Үйл ажиллагааны нэр',
  'Category': 'Ангилал',
  'When': 'Хэзээ',
  'A little about it': 'Товч танилцуулга',
  'What will classmates enjoy?': 'Ангийнхан юунд дуртай байх бол?',
  'Save': 'Хадгалах',
  'Cancel': 'Болих',
  'Add a cleaning week': 'Цэвэрлэгээний долоо хоног нэмэх',
  'Add a classroom task to the shared rota.': 'Ангийн цэвэрлэгээний хуваарьт ажил нэмнэ үү.',
  'Week label': 'Долоо хоногийн тэмдэглэгээ',
  'Dates': 'Огноо',
  'Cleaning task': 'Цэвэрлэгээний ажил',
  'What needs doing?': 'Ямар ажил хийх вэ?',
  'A short description': 'Товч тайлбар',
  'Add a lesson': 'Хичээл нэмэх',
  'Add a class to the weekly timetable.': 'Долоо хоногийн хуваарьт хичээл нэмнэ үү.',
  'Day': 'Өдөр',
  'Start time': 'Эхлэх цаг',
  'End time': 'Дуусах цаг',
  'Subject or activity': 'Хичээл эсвэл үйл ажиллагаа',
  'Teacher or room': 'Багш эсвэл өрөө',
  'Short label': 'Товч тэмдэглэгээ',
  'Remove': 'Устгах',
  'Remove activity': 'Үйл ажиллагаа устгах',
  'Close dialog': 'Цонх хаах',
  'Search': 'Хайх',
  'Classroom': 'Анги',
  'A fresh start': 'Шинэ эхлэл',
  'The class access code is incorrect. Please check your role and try again.': 'Нэвтрэх код буруу байна. Эрхээ шалгаад дахин оролдоно уу.',
  'Could not save your change. Check browser storage settings.': 'Өөрчлөлтийг хадгалж чадсангүй. Хөтчийн хадгалах тохиргоог шалгана уу.',
  'Lesson removed from the timetable.': 'Хичээлийг хуваариас хаслаа.',
  'Lesson added to ': 'Хичээлийг нэмлээ: ',
  'Seat assignments swapped.': 'Суудлын хуваарийг сольлоо.',
  'Seat ': 'Суудал ',
  ' updated.': ' шинэчлэгдлээ.',
  'Activity removed.': 'Үйл ажиллагааг устгалаа.',
  'Your new class activity is ready.': 'Ангийн шинэ үйл ажиллагааг нэмлээ.',
  'Cleaning schedule added.': 'Цэвэрлэгээний хуваарь нэмлээ.'
};
const TRANSLATION_ENTRIES = Object.entries(TRANSLATIONS).sort((a, b) => b[0].length - a[0].length);
const originalText = new WeakMap();
const originalAttributes = new WeakMap();
const state = {
  currentUser: null,
  activePage: 'overview',
  timetableDayIndex: new Date().getDay() >= 1 && new Date().getDay() <= 5 ? new Date().getDay() - 1 : 0,
  attendanceFilter: 'all',
  phoneSearch: '',
  language: 'mn',
  attendanceDate: attendanceDateToday(),
  phoneDate: localDateKey(),
  toastTimer: null
};

function translateText(value) {
  if (state.language !== 'mn') return value;
  return TRANSLATION_ENTRIES.reduce((text, [english, mongolian]) => {
    if (english === 'AM' || english === 'PM') {
      return text.replace(new RegExp(`\\b${english}\\b`, 'g'), mongolian);
    }
    return text.split(english).join(mongolian);
  }, value);
}
function translateTree(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement && (node.parentElement.closest('textarea') || node.parentElement.closest('[data-user-custom="true"]'))) continue;
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    node.nodeValue = translateText(originalText.get(node));
  }
  root.querySelectorAll('*').forEach(element => {
    const saved = originalAttributes.get(element) || {};
    ['aria-label', 'title', 'placeholder', 'alt'].forEach(attribute => {
      if (!element.hasAttribute(attribute)) return;
      if (element.dataset.userCustom === 'true') return;
      if (!(attribute in saved)) saved[attribute] = element.getAttribute(attribute);
      element.setAttribute(attribute, translateText(saved[attribute]));
    });
    originalAttributes.set(element, saved);
  });
}
function applyLanguage(language) {
  state.language = language === 'en' ? 'en' : 'mn';
  document.documentElement.lang = state.language;
  updateClassChrome();
  try { localStorage.setItem(LANGUAGE_KEY, state.language); } catch (error) { console.error('Could not save language preference.', error); }
  document.querySelectorAll('.language-toggle').forEach(button => {
    button.innerHTML = state.language === 'mn' ? 'EN <span>·</span> <strong>MN</strong>' : '<strong>EN</strong> <span>·</span> MN';
    button.setAttribute('aria-label', state.language === 'mn' ? 'Switch language to English' : 'Switch to Mongolian');
    button.title = button.getAttribute('aria-label');
    originalAttributes.delete(button);
  });
  document.querySelectorAll('.theme-toggle').forEach(button => {
    const englishLabel = document.documentElement.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    const label = state.language === 'mn' ? translateText(englishLabel) : englishLabel;
    button.setAttribute('aria-label', label);
    button.title = label;
    originalAttributes.delete(button);
  });
  document.getElementById('login-error').textContent = '';
  if (state.currentUser) renderPage();
  translateTree(document.body);
}

function localDateKey(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}
function attendanceDateToday() {
  const today = localDateKey();
  return today > ATTENDANCE_END_DATE ? ATTENDANCE_END_DATE : today;
}
function generateUniqueAccessCode(usedCodes = new Set()) {
  const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  const randomValues = new Uint32Array(8);
  while (true) {
    window.crypto.getRandomValues(randomValues);
    const code = Array.from(randomValues, value => alphabet[value % alphabet.length]).join('');
    if (!usedCodes.has(code.toLowerCase())) {
      usedCodes.add(code.toLowerCase());
      return code;
    }
  }
}
function createAccountCodes(students, admins, existing = {}, legacy = {}) {
  const usedCodes = new Set();
  const codes = { student: {}, admin: {} };
  [['student', students], ['admin', admins]].forEach(([role, accounts]) => {
    accounts.forEach((name, index) => {
      const current = existing[role] && existing[role][name];
      const legacyCode = index === 0 ? legacy[role] : '';
      const candidate = String(current || legacyCode || '').trim();
      const key = candidate.toLowerCase();
      if (candidate && !usedCodes.has(key)) {
        codes[role][name] = candidate;
        usedCodes.add(key);
      } else {
        codes[role][name] = generateUniqueAccessCode(usedCodes);
      }
    });
  });
  return codes;
}
function createInitialAccountCodes(students, adminCode = '12340') {
  const studentCodes = Object.fromEntries(students.map((name, index) => [
    name, String(index + 1).padStart(3, '0')
  ]));
  const reservedCodes = new Set(Object.values(studentCodes));
  const uniqueAdminCode = adminCode && !reservedCodes.has(String(adminCode))
    ? String(adminCode)
    : '12340';
  return { student: studentCodes, admin: { admin: uniqueAdminCode } };
}
function normalizeColumnCount(value) {
  const count = Number(value);
  return Number.isInteger(count) && count > 0
    ? Math.min(count, MAX_DESK_COLUMNS)
    : INITIAL_DESK_COLUMNS;
}
function seatingCapacity(desks) {
  return desks.reduce((total, desk) => total + desk.seats.length, 0);
}
function createDefaultDesks() {
  return Array.from({ length: INITIAL_DESKS_PER_COLUMN * INITIAL_DESK_COLUMNS }, (_, deskIndex) => ({
    number: deskIndex + 1,
    column: Math.floor(deskIndex / INITIAL_DESKS_PER_COLUMN) + 1,
    seats: Array(INITIAL_SEATS_PER_DESK).fill('')
  }));
}
function normalizeDesks(savedDesks, savedSeating, students, columnCount) {
  const desks = Array.isArray(savedDesks) && savedDesks.length
    ? savedDesks.map((value, index) => {
        const desk = value && typeof value === 'object' ? value : {};
        const number = Number(desk.number);
        const column = Number(desk.column);
        const rawSeats = Array.isArray(desk.seats) ? desk.seats : Array(INITIAL_SEATS_PER_DESK).fill('');
        const seatCount = Math.max(1, Math.min(MAX_SEATS_PER_DESK, rawSeats.length));
        return {
          number: Number.isInteger(number) && number > 0 ? number : index + 1,
          column: Number.isInteger(column) && column > 0 ? Math.min(columnCount, column) : index % columnCount + 1,
          seats: Array.from({ length: seatCount }, (_, seatIndex) => String(rawSeats[seatIndex] || '').trim())
        };
      })
    : Array.from({ length: INITIAL_DESKS_PER_COLUMN * INITIAL_DESK_COLUMNS }, (_, deskIndex) => ({
        number: deskIndex + 1,
        column: Math.floor(deskIndex / INITIAL_DESKS_PER_COLUMN) % columnCount + 1,
        seats: Array.from({ length: INITIAL_SEATS_PER_DESK }, (_, seatIndex) =>
          Array.isArray(savedSeating) ? String(savedSeating[deskIndex * INITIAL_SEATS_PER_DESK + seatIndex] || '').trim() : ''
        )
      }));
  const usedNumbers = new Set();
  desks.forEach(desk => {
    while (usedNumbers.has(desk.number)) desk.number += 1;
    usedNumbers.add(desk.number);
  });
  const assigned = new Set();
  desks.forEach(desk => {
    desk.seats = desk.seats.map(name => {
      if (!students.includes(name) || assigned.has(name)) return '';
      assigned.add(name);
      return name;
    });
  });
  return desks;
}
function makeDefaultData() {
  const today = attendanceDateToday();
  const attendance = {};
  const attendanceTimes = {};
  const phones = {};
  DEFAULT_STUDENTS.forEach((name, index) => {
    attendance[name] = index === 8 ? 'Late' : index === 19 ? 'Absent' : 'Present';
    attendanceTimes[name] = attendance[name] === 'Present' ? '07:45' : attendance[name] === 'Late' ? '07:57' : '';
    phones[name] = index !== 7 && index !== 18;
  });
  return {
    students: DEFAULT_STUDENTS.slice(),
    admins: DEFAULT_ADMINS.slice(),
    accountSetupVersion: ACCOUNT_SETUP_VERSION,
    seatingLayoutVersion: SEATING_LAYOUT_VERSION,
    studentInfo: Object.fromEntries(DEFAULT_STUDENTS.map(name => [name, { phoneNumber: '' }])),
    settings: { ...DEFAULT_SETTINGS },
    accountCodes: createInitialAccountCodes(DEFAULT_STUDENTS),
    attendance: { [today]: attendance },
    attendanceTimes: { [today]: attendanceTimes },
    phoneStatus: { [today]: phones },
    activities: DEFAULT_ACTIVITIES.map(activity => ({ ...activity })),
    activityScheduleVersion: ACTIVITY_SCHEDULE_VERSION,
    cleaningRosterVersion: CLEANING_ROSTER_VERSION,
    cleaning: DEFAULT_CLEANING.map(item => ({ ...item, team: item.team.slice() })),
    timetable: TIMETABLE.map(day => ({ day: day.day, lessons: day.lessons.map(lesson => lesson.slice()) })),
    desks: createDefaultDesks(),
    customization: {
      pages: {},
      shell: {
        login: { ...DEFAULT_SHELL_COPY.login },
        sidebar: { ...DEFAULT_SHELL_COPY.sidebar },
        accentColor: DEFAULT_SHELL_COPY.accentColor
      }
    }
  };
}
function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initialData = makeDefaultData();
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData)); } catch (error) {
        console.error('Could not save initial Class 10G data to local storage.', error);
      }
      return initialData;
    }
    const saved = JSON.parse(raw);
    const defaults = makeDefaultData();
    const shouldMigrateAccounts = saved.accountSetupVersion !== ACCOUNT_SETUP_VERSION;
    const savedStudents = Array.isArray(saved.students)
      ? [...new Set(saved.students.map(name => String(name).trim()).filter(Boolean))]
      : [];
    const isLegacyRoster = savedStudents.length === LEGACY_STUDENTS.length
      && LEGACY_STUDENTS.every(name => savedStudents.includes(name));
    const students = isLegacyRoster
      ? defaults.students
      : savedStudents.length ? savedStudents : defaults.students;
    const admins = !shouldMigrateAccounts && Array.isArray(saved.admins) && saved.admins.length
      ? [...new Set(saved.admins.map(name => String(name).trim()).filter(Boolean))]
      : defaults.admins;
    const previousAdminName = Array.isArray(saved.admins)
      ? saved.admins.includes('admin') ? 'admin' : saved.admins[0]
      : '';
    const previousAdminCode = saved.accountCodes && saved.accountCodes.admin
      && saved.accountCodes.admin[previousAdminName];
    const attendance = saved.attendance && typeof saved.attendance === 'object'
      ? { ...saved.attendance } : { ...defaults.attendance };
    const today = attendanceDateToday();
    if (!attendance[today] || typeof attendance[today] !== 'object') attendance[today] = { ...defaults.attendance[today] };
    const attendanceTimes = { ...(saved.attendanceTimes || {}) };
    Object.entries(attendance).forEach(([date, day]) => {
      const defaultsForDay = Object.fromEntries(students.map(name => [
        name, day[name] === 'Present' ? '07:45' : day[name] === 'Late' ? '07:57' : ''
      ]));
      attendanceTimes[date] = { ...defaultsForDay, ...(attendanceTimes[date] || {}) };
    });
    Object.values(attendanceTimes).forEach(dayTimes => {
      Object.keys(dayTimes).forEach(name => {
        if (dayTimes[name] === '08:40') dayTimes[name] = '07:45';
        if (dayTimes[name] === '08:52') dayTimes[name] = '07:57';
      });
    });
    const phoneStatus = saved.phoneStatus && typeof saved.phoneStatus === 'object'
      ? { ...saved.phoneStatus, [today]: { ...defaults.phoneStatus[today], ...(saved.phoneStatus[today] || {}) } }
      : { [today]: { ...defaults.phoneStatus[today], ...(saved.phones || {}) } };
    const studentInfo = Object.fromEntries(students.map(name => {
      const info = saved.studentInfo && saved.studentInfo[name] || {};
      return [name, { phoneNumber: String(info.phoneNumber || info.phone || '').trim() }];
    }));
    const shouldMigrateSeatingLayout = saved.seatingLayoutVersion !== SEATING_LAYOUT_VERSION;
    const seatColumns = shouldMigrateSeatingLayout
      ? INITIAL_DESK_COLUMNS
      : normalizeColumnCount(saved.settings && saved.settings.seatColumns);
    const shouldMigrateActivities = saved.activityScheduleVersion !== ACTIVITY_SCHEDULE_VERSION;
    const savedActivities = Array.isArray(saved.activities) ? saved.activities : [];
    const retainedActivities = savedActivities.filter(activity => !LEGACY_ACTIVITY_TITLES.includes(activity.title));
    const activities = shouldMigrateActivities
      ? [
          ...defaults.activities.map(activity =>
            retainedActivities.find(existing => existing.title === activity.title) || activity
          ),
          ...retainedActivities.filter(activity =>
            !defaults.activities.some(defaultActivity => defaultActivity.title === activity.title)
          )
        ]
      : Array.isArray(saved.activities) ? saved.activities : defaults.activities;
    const shouldMigrateCleaning = saved.cleaningRosterVersion !== CLEANING_ROSTER_VERSION;
    const savedCleaning = Array.isArray(saved.cleaning) ? saved.cleaning : [];
    const retainedCleaning = shouldMigrateCleaning
      ? savedCleaning.filter(item => !LEGACY_CLEANING_TITLES.includes(item.title))
      : savedCleaning;
    const cleaning = (shouldMigrateCleaning
      ? [...defaults.cleaning, ...retainedCleaning]
      : Array.isArray(saved.cleaning) ? saved.cleaning : defaults.cleaning
    ).map(item => ({
      ...item,
      team: Array.isArray(item.team)
        ? item.team.map(name => {
            const index = LEGACY_STUDENTS.indexOf(name);
            return isLegacyRoster && index !== -1 ? DEFAULT_STUDENTS[index] : name;
          })
        : [],
      completed: Array.isArray(item.completed)
        ? item.completed.map(name => {
            const index = LEGACY_STUDENTS.indexOf(name);
            return isLegacyRoster && index !== -1 ? DEFAULT_STUDENTS[index] : name;
          }).filter(name => students.includes(name))
        : []
    }));
    const isPreviousSampleTimetable = Array.isArray(saved.timetable)
      && saved.timetable.length === LEGACY_SAMPLE_SUBJECTS.length
      && saved.timetable.every((day, dayIndex) => {
        const subjects = Array.isArray(day.lessons)
          ? day.lessons.map(lesson => lesson.length >= 5 ? lesson[2] : lesson[1])
          : [];
        const previousSubjects = LEGACY_SAMPLE_SUBJECTS[dayIndex];
        return previousSubjects.every((subject, index) => subjects[index] === subject)
          && subjects.slice(previousSubjects.length).every((subject, index) => subject === `Period ${previousSubjects.length + index + 1}`);
      });
    const loadedData = {
      students,
      admins,
      accountSetupVersion: ACCOUNT_SETUP_VERSION,
      seatingLayoutVersion: SEATING_LAYOUT_VERSION,
      studentInfo,
      settings: { ...defaults.settings, ...(saved.settings || {}), seatColumns },
      accountCodes: shouldMigrateAccounts
        ? createInitialAccountCodes(students, previousAdminCode)
        : createAccountCodes(students, admins, saved.accountCodes || {}, saved.accessCodes || {}),
      attendance,
      attendanceTimes,
      phoneStatus,
      activities: activities.map(activity => ({
        ...activity,
        members: Number(activity.members) || 0,
        sections: Array.isArray(activity.sections)
          ? activity.sections.map(section => ({
              title: String(section.title || '').trim(),
              manager: String(section.manager || '').trim(),
              participants: Array.isArray(section.participants)
                ? section.participants.filter(name => students.includes(name))
                : []
            }))
          : []
      })),
      activityScheduleVersion: ACTIVITY_SCHEDULE_VERSION,
      cleaning,
      cleaningRosterVersion: CLEANING_ROSTER_VERSION,
      timetable: isPreviousSampleTimetable
        ? defaults.timetable
        : Array.isArray(saved.timetable)
        ? saved.timetable.map(day => {
            const lessons = Array.isArray(day.lessons) ? day.lessons.map((lesson, index) => {
              if (lesson.length >= 5) return lesson.slice();
              const [start, end] = PERIOD_TIMES[index] || [lesson[0], lesson[0]];
              return [start, end, lesson[1] || `Period ${index + 1}`, lesson[2] || '', lesson[3] || String(index + 1)];
            }) : [];
            return { ...day, lessons };
          })
        : defaults.timetable,
      desks: shouldMigrateSeatingLayout
        ? createDefaultDesks()
        : normalizeDesks(saved.desks, saved.seating, students, seatColumns),
      customization: {
        pages: saved.customization && saved.customization.pages && typeof saved.customization.pages === 'object'
          ? saved.customization.pages : {},
        shell: {
          login: { ...DEFAULT_SHELL_COPY.login, ...(saved.customization && saved.customization.shell && saved.customization.shell.login || {}) },
          sidebar: { ...DEFAULT_SHELL_COPY.sidebar, ...(saved.customization && saved.customization.shell && saved.customization.shell.sidebar || {}) },
          accentColor: saved.customization && saved.customization.shell
            && /^#[0-9a-f]{6}$/i.test(saved.customization.shell.accentColor || '')
            ? saved.customization.shell.accentColor : DEFAULT_SHELL_COPY.accentColor
        }
      }
    };
    const savedStudentCodes = saved.accountCodes && saved.accountCodes.student || {};
    const savedAdminCodes = saved.accountCodes && saved.accountCodes.admin || {};
    const savedCodeValues = [...Object.values(savedStudentCodes), ...Object.values(savedAdminCodes)]
      .map(code => String(code).trim().toLowerCase()).filter(Boolean);
    const hasUniqueCodes = savedCodeValues.length === students.length + admins.length
      && new Set(savedCodeValues).size === savedCodeValues.length
      && students.every(name => savedStudentCodes[name])
      && admins.every(name => savedAdminCodes[name]);
    const hasStudentInfo = students.every(name => saved.studentInfo && saved.studentInfo[name]);
    const hasNormalizedDesks = Array.isArray(saved.desks) && saved.desks.length > 0
      && saved.desks.every(desk => desk && Number.isInteger(Number(desk.number))
        && Number(desk.number) > 0
        && Number.isInteger(Number(desk.column)) && Number(desk.column) > 0
        && Number(desk.column) <= seatColumns
        && Array.isArray(desk.seats) && desk.seats.length > 0
        && desk.seats.length <= MAX_SEATS_PER_DESK);
    const hasNormalizedTimetable = Array.isArray(saved.timetable)
      && saved.timetable.length === defaults.timetable.length
      && saved.timetable.every(day => Array.isArray(day.lessons)
        && day.lessons.every(lesson => Array.isArray(lesson) && lesson.length >= 5));
    const needsMigration = shouldMigrateAccounts || shouldMigrateSeatingLayout
      || !hasUniqueCodes || !hasStudentInfo || !saved.attendanceTimes
      || !saved.customization || !saved.customization.shell || !saved.customization.pages
      || !hasNormalizedDesks
      || !saved.settings || saved.settings.seatColumns !== seatColumns
      || !hasNormalizedTimetable || isPreviousSampleTimetable
      || shouldMigrateActivities || shouldMigrateCleaning;
    if (needsMigration) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(loadedData)); } catch (error) {
        console.error('Could not save migrated Class 10G data to local storage.', error);
      }
    }
    return loadedData;
  } catch (error) {
    console.error('Could not load Class 10G data from local storage.', error);
    return makeDefaultData();
  }
}
let data = loadData();
STUDENTS = data.students;
ADMINS = data.admins;
let syncChannel = null;
if ('BroadcastChannel' in window) syncChannel = new BroadcastChannel('class10g-data-sync');
let syncSocket = null;
let syncReconnectTimer = null;

async function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    if (syncChannel) syncChannel.postMessage('data-updated');
    const response = await fetch('/api/data', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error(`Server save failed (${response.status})`);
  } catch (error) {
    console.error('Could not save Class 10G data.', error);
    showToast('Could not save your change. The server may be offline.');
  }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
function getAttendance(dateKey = state.attendanceDate) {
  if (dateKey > ATTENDANCE_END_DATE) {
    showToast('Attendance can only be recorded through June 20, 2027.');
    return getAttendance(ATTENDANCE_END_DATE);
  }
  if (!data.attendance[dateKey]) {
    data.attendance[dateKey] = Object.fromEntries(STUDENTS.map(name => [name, 'Present']));
    data.attendanceTimes[dateKey] = Object.fromEntries(STUDENTS.map(name => [name, '07:45']));
    saveData();
  }
  return data.attendance[dateKey];
}
function getAttendanceTimes(dateKey = state.attendanceDate) {
  if (dateKey > ATTENDANCE_END_DATE) return {};
  if (!data.attendanceTimes[dateKey]) {
    const attendance = data.attendance[dateKey] || {};
    data.attendanceTimes[dateKey] = Object.fromEntries(STUDENTS.map(name => [
      name, attendance[name] === 'Present' ? '07:45' : attendance[name] === 'Late' ? '07:57' : ''
    ]));
  }
  return data.attendanceTimes[dateKey];
}
function getPhoneStatus(dateKey = state.phoneDate) {
  if (!data.phoneStatus[dateKey]) {
    data.phoneStatus[dateKey] = Object.fromEntries(STUDENTS.map(name => [name, false]));
    saveData();
  }
  return data.phoneStatus[dateKey];
}
function refreshSharedData() {
  const previousAccount = state.currentUser && state.currentUser.name;
  data = loadData();
  STUDENTS = data.students;
  ADMINS = data.admins;
  updateAccountOptions();
  updateClassChrome();
  if (!state.currentUser) {
    translateTree(document.body);
    return;
  }
  const accounts = isAdmin() ? ADMINS : STUDENTS;
  if (!accounts.includes(previousAccount)) {
    signOut();
    showToast('Your account was removed by an administrator.');
    return;
  }
  state.currentUser.name = previousAccount;
  if (!isAdmin()) state.currentUser.studentName = previousAccount;
  document.getElementById('user-name').textContent = previousAccount;
  document.getElementById('user-avatar').textContent = initials(previousAccount);
  document.getElementById('top-avatar').textContent = initials(previousAccount);
  document.getElementById('top-user-name').textContent = isAdmin() ? previousAccount : previousAccount.split(' ')[0];
  renderPage();
  translateTree(document.body);
}

function applyServerData(nextData) {
  if (!nextData || typeof nextData !== 'object') return;
  const previousAccount = state.currentUser && state.currentUser.name;
  data = {
    ...nextData,
    settings: { ...DEFAULT_SETTINGS, ...(nextData.settings || {}) },
    activities: Array.isArray(nextData.activities)
      ? nextData.activities.map(activity => ({
          ...activity,
          members: Number(activity.members) || 0,
          sections: Array.isArray(activity.sections)
            ? activity.sections.map(section => ({
                title: String(section.title || '').trim(),
                manager: String(section.manager || '').trim(),
                participants: Array.isArray(section.participants) ? section.participants : []
              }))
            : []
        }))
      : [],
    cleaning: Array.isArray(nextData.cleaning)
      ? nextData.cleaning.map(item => ({
          ...item,
          team: Array.isArray(item.team) ? item.team : [],
          completed: Array.isArray(item.completed) ? item.completed : []
        }))
      : []
  };
  STUDENTS = data.students || STUDENTS;
  ADMINS = data.admins || ADMINS;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (error) {
    console.error('Could not cache server data locally.', error);
  }
  updateAccountOptions();
  updateClassChrome();
  if (!state.currentUser) {
    translateTree(document.body);
    return;
  }
  const accounts = isAdmin() ? ADMINS : STUDENTS;
  if (previousAccount && !accounts.includes(previousAccount)) {
    signOut();
    showToast('Your account was removed by an administrator.');
    return;
  }
  state.currentUser.name = previousAccount;
  if (!isAdmin()) state.currentUser.studentName = previousAccount;
  document.getElementById('user-name').textContent = previousAccount;
  document.getElementById('user-avatar').textContent = initials(previousAccount);
  document.getElementById('top-avatar').textContent = initials(previousAccount);
  document.getElementById('top-user-name').textContent = isAdmin() ? previousAccount : previousAccount.split(' ')[0];
  renderPage();
  translateTree(document.body);
}

async function loadServerData() {
  try {
    const response = await fetch('/api/data', { cache: 'no-store', credentials: 'same-origin' });
    if (response.ok) {
      const payload = await response.json();
      applyServerData(payload.data);
    } else if (response.status === 404) {
      await saveData();
    }
  } catch (error) {
    console.warn('Shared server data is unavailable; using local data.', error);
  }
}

function connectSharedSync() {
  if (syncReconnectTimer) clearTimeout(syncReconnectTimer);
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  syncSocket = new WebSocket(`${protocol}//${window.location.host}/ws`);
  syncSocket.addEventListener('message', event => {
    try {
      const message = JSON.parse(event.data);
      if (message.type === 'data' && message.data) applyServerData(message.data);
    } catch (error) {
      console.error('Could not read shared data update.', error);
    }
  });
  syncSocket.addEventListener('close', () => {
    syncReconnectTimer = setTimeout(connectSharedSync, 2000);
  });
  syncSocket.addEventListener('error', () => syncSocket.close());
}

async function restoreServerSession() {
  try {
    const response = await fetch('/api/session', { cache: 'no-store', credentials: 'same-origin' });
    if (!response.ok) return;
    const session = await response.json();
    if (!session.authenticated) return;
    state.currentUser = session.role === 'admin'
      ? { name: session.accountName, role: 'admin', studentName: null }
      : { name: session.accountName, role: 'student', studentName: session.accountName };
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('app-shell').classList.remove('hidden');
    document.getElementById('user-name').textContent = state.currentUser.name;
    document.getElementById('user-role').textContent = isAdmin() ? 'Administrator' : 'Student';
    document.getElementById('user-avatar').textContent = initials(state.currentUser.name);
    document.getElementById('top-avatar').textContent = initials(state.currentUser.name);
    document.getElementById('top-user-name').textContent = isAdmin() ? session.accountName : session.accountName.split(' ')[0];
    document.getElementById('manage-nav-link').classList.toggle('hidden', !isAdmin());
    await loadServerData();
    updateClassChrome();
    updatePhoneBadge();
    renderPage();
    connectSharedSync();
  } catch (error) {
    console.warn('Could not restore server session.', error);
  }
}
function initials(name) {
  return name.split(' ').map(part => part[0]).join('').slice(0, 2);
}
function formattedDate(date = new Date(), options = { weekday: 'long', month: 'long', day: 'numeric' }) {
  if (state.language === 'mn') {
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const year = date.getFullYear();
    const dateText = options.year ? `${year} оны ${month}-р сарын ${day}` : `${month}-р сарын ${day}`;
    const weekdays = ['Ням', 'Даваа', 'Мягмар', 'Лхагва', 'Пүрэв', 'Баасан', 'Бямба'];
    return options.weekday ? `${dateText}, ${weekdays[date.getDay()]} гараг` : dateText;
  }
  return new Intl.DateTimeFormat(state.language === 'mn' ? 'mn-MN' : 'en', options).format(date);
}
function todaySchedule() {
  const day = new Date().getDay();
  return data.timetable[day === 0 ? 0 : day === 6 ? 4 : day - 1];
}
function isAdmin() {
  return state.currentUser && state.currentUser.role === 'admin';
}
function updateAccountOptions() {
  const role = document.getElementById('login-role').value || 'student';
  const accounts = role === 'admin' ? ADMINS : STUDENTS;
  const select = document.getElementById('login-account');
  const selected = select.value;
  select.innerHTML = accounts.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join('');
  if (accounts.includes(selected)) select.value = selected;
}
function updateClassChrome() {
  document.title = state.language === 'mn'
    ? `${data.settings.className} — Ангийн амьдрал, нэг дор.`
    : `${data.settings.className} — Your class, in good order.`;
  const setText = (element, value) => {
    element.textContent = value;
    translateTree(element);
  };
  setText(document.getElementById('class-name-label'), data.settings.className);
  setText(document.getElementById('sidebar-grade'), data.settings.grade);
  setText(document.getElementById('sidebar-year'), `Homeroom · ${data.settings.academicYear}`);
  document.querySelectorAll('.brand-copy strong').forEach(element => setText(element, data.settings.className.toUpperCase()));
  document.querySelectorAll('.brand-mark').forEach(element => {
    const mark = data.settings.className.replace(/^class\s*/i, '').trim();
    element.innerHTML = `${escapeHtml(mark.slice(0, -1))}<span>${escapeHtml(mark.slice(-1))}</span>`;
  });
  updateCustomizableShell();
  document.querySelectorAll('.nav-link[data-page]').forEach(button => {
    const page = button.dataset.page;
    const definition = CUSTOMIZABLE_PAGES[page];
    const customization = getPageCustomization(page);
    const savedCustomization = data.customization.pages[page] || {};
    const icon = button.querySelector('.nav-icon');
    const label = button.querySelector('.nav-label');
    if (!definition || !icon || !label) return;
    icon.textContent = customization && customization.icon || definition.icon;
    label.textContent = customization && customization.label || definition.label;
    if (Object.prototype.hasOwnProperty.call(savedCustomization, 'label') && savedCustomization.label !== definition.label) label.setAttribute('data-user-custom', 'true');
    else label.removeAttribute('data-user-custom');
    button.classList.toggle('custom-nav-hidden', customization.menuVisible === false);
    originalText.delete(icon);
    originalText.delete(label);
    translateTree(icon);
    translateTree(label);
  });
  Object.keys(CUSTOMIZABLE_PAGES)
    .map(page => ({ page, customization: getPageCustomization(page) }))
    .sort((first, second) => {
      const groupOrder = { primary: 0, secondary: 1 };
      return groupOrder[first.customization.menuGroup] - groupOrder[second.customization.menuGroup]
        || Number(first.customization.menuOrder) - Number(second.customization.menuOrder);
    })
    .forEach(({ page, customization }) => {
      const containerId = customization.menuGroup === 'primary' ? 'primary-nav-items' : 'secondary-nav-items';
      const button = document.querySelector(`.nav-link[data-page="${page}"]`);
      const container = document.getElementById(containerId);
      if (button && container) container.appendChild(button);
    });
}
function setCustomText(id, value) {
  const element = document.getElementById(id);
  if (!element) return;
  element.textContent = value;
  const defaultValue = shellDefaultForElement(id);
  if (value === defaultValue) element.removeAttribute('data-user-custom');
  else element.setAttribute('data-user-custom', 'true');
  originalText.delete(element);
  translateTree(element);
}
function shellDefaultForElement(id) {
  const defaults = {
    'login-eyebrow': DEFAULT_SHELL_COPY.login.eyebrow,
    'login-headline': DEFAULT_SHELL_COPY.login.headline,
    'login-emphasis': DEFAULT_SHELL_COPY.login.emphasis,
    'login-description': DEFAULT_SHELL_COPY.login.heroDescription,
    'login-note-icon': DEFAULT_SHELL_COPY.login.noteIcon,
    'login-note-title': DEFAULT_SHELL_COPY.login.noteTitle,
    'login-note-description': DEFAULT_SHELL_COPY.login.noteDescription,
    'login-card-kicker': DEFAULT_SHELL_COPY.login.cardKicker,
    'login-title': DEFAULT_SHELL_COPY.login.title,
    'login-card-description': DEFAULT_SHELL_COPY.login.cardDescription,
    'login-role-label': DEFAULT_SHELL_COPY.login.roleLabel,
    'login-student-option': DEFAULT_SHELL_COPY.login.studentRoleOption,
    'login-admin-option': DEFAULT_SHELL_COPY.login.adminRoleOption,
    'login-account-label': DEFAULT_SHELL_COPY.login.accountLabel,
    'login-code-label': DEFAULT_SHELL_COPY.login.codeLabel,
    'login-continue-label': DEFAULT_SHELL_COPY.login.continueLabel,
    'login-help': DEFAULT_SHELL_COPY.login.helpText,
    'login-footer-left': DEFAULT_SHELL_COPY.login.footerLeft,
    'login-footer-right': DEFAULT_SHELL_COPY.login.footerRight,
    'brand-tagline-login': DEFAULT_SHELL_COPY.sidebar.brandTagline,
    'brand-tagline-sidebar': DEFAULT_SHELL_COPY.sidebar.brandTagline,
    'sidebar-first-group': DEFAULT_SHELL_COPY.sidebar.firstGroup,
    'sidebar-second-group': DEFAULT_SHELL_COPY.sidebar.secondGroup,
    'sidebar-tip-icon': DEFAULT_SHELL_COPY.sidebar.tipIcon,
    'sidebar-reminder-title': DEFAULT_SHELL_COPY.sidebar.reminderTitle,
    'sidebar-reminder-text': DEFAULT_SHELL_COPY.sidebar.reminderText,
    'sidebar-reminder-footer': DEFAULT_SHELL_COPY.sidebar.reminderFooter,
    'app-footer-left': DEFAULT_SHELL_COPY.sidebar.footerLeft,
    'app-footer-right': DEFAULT_SHELL_COPY.sidebar.footerRight
  };
  return defaults[id];
}
function updateCustomizableShell() {
  const shell = data.customization.shell;
  const login = shell.login;
  const sidebar = shell.sidebar;
  const loginElements = {
    'login-eyebrow': login.eyebrow,
    'login-headline': login.headline,
    'login-emphasis': login.emphasis,
    'login-description': login.heroDescription,
    'login-note-icon': login.noteIcon,
    'login-note-title': login.noteTitle,
    'login-note-description': login.noteDescription,
    'login-card-kicker': login.cardKicker,
    'login-title': login.title,
    'login-card-description': login.cardDescription,
    'login-role-label': login.roleLabel,
    'login-student-option': login.studentRoleOption,
    'login-admin-option': login.adminRoleOption,
    'login-account-label': login.accountLabel,
    'login-code-label': login.codeLabel,
    'login-continue-label': login.continueLabel,
    'login-help': login.helpText,
    'login-footer-left': login.footerLeft,
    'login-footer-right': login.footerRight,
    'brand-tagline-login': sidebar.brandTagline,
    'brand-tagline-sidebar': sidebar.brandTagline,
    'sidebar-first-group': sidebar.firstGroup,
    'sidebar-second-group': sidebar.secondGroup,
    'sidebar-tip-icon': sidebar.tipIcon,
    'sidebar-reminder-title': sidebar.reminderTitle,
    'sidebar-reminder-text': sidebar.reminderText,
    'sidebar-reminder-footer': sidebar.reminderFooter,
    'app-footer-left': sidebar.footerLeft,
    'app-footer-right': sidebar.footerRight
  };
  Object.entries(loginElements).forEach(([id, value]) => setCustomText(id, String(value)));
  const codeInput = document.getElementById('access-code');
  codeInput.placeholder = login.codePlaceholder;
  if (login.codePlaceholder === DEFAULT_SHELL_COPY.login.codePlaceholder) codeInput.removeAttribute('data-user-custom');
  else codeInput.setAttribute('data-user-custom', 'true');
  originalAttributes.delete(codeInput);
  translateTree(codeInput);
  applyAccent(data.settings.accent, shell.accentColor);
}
function updateUserChrome() {
  if (!state.currentUser) return;
  const name = state.currentUser.name;
  const values = [
    ['user-name', name],
    ['user-role', isAdmin() ? 'Administrator' : 'Student'],
    ['user-avatar', initials(name)],
    ['top-avatar', initials(name)],
    ['top-user-name', isAdmin() ? name : name.split(' ')[0]]
  ];
  values.forEach(([id, value]) => {
    const element = document.getElementById(id);
    element.textContent = value;
    originalText.delete(element);
    translateTree(element);
  });
}
function renderLogin() {
  document.getElementById('login-screen').classList.remove('hidden');
  document.getElementById('app-shell').classList.add('hidden');
}
async function signIn(role, accessCode, accountName) {
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ role, accountName, password: accessCode })
    });
    if (!response.ok) {
      document.getElementById('login-error').textContent = translateText('The class access code is incorrect. Please check your role and try again.');
      return false;
    }
    const session = await response.json();
    state.currentUser = role === 'admin'
      ? { name: session.accountName, role: 'admin', studentName: null }
      : { name: session.accountName, role: 'student', studentName: session.accountName };
    document.getElementById('access-code').value = '';
    state.activePage = 'overview';
    document.getElementById('login-error').textContent = '';
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('app-shell').classList.remove('hidden');
    document.getElementById('user-name').textContent = state.currentUser.name;
    document.getElementById('user-role').textContent = isAdmin() ? 'Administrator' : 'Student';
    document.getElementById('user-avatar').textContent = initials(state.currentUser.name);
    document.getElementById('top-avatar').textContent = initials(state.currentUser.name);
    document.getElementById('top-user-name').textContent = isAdmin() ? accountName : accountName.split(' ')[0];
    document.getElementById('manage-nav-link').classList.toggle('hidden', !isAdmin());
    await loadServerData();
    updateClassChrome();
    translateTree(document.body);
    updatePhoneBadge();
    renderPage();
    connectSharedSync();
    return true;
  } catch (error) {
    console.error('Could not sign in.', error);
    document.getElementById('login-error').textContent = translateText('Could not connect to the server. Please try again.');
    return false;
  }
}
async function signOut() {
  try {
    await fetch('/api/logout', { method: 'POST', credentials: 'same-origin' });
  } catch (error) {
    console.error('Could not sign out on the server.', error);
  }
  if (syncSocket) {
    syncSocket.close();
    syncSocket = null;
  }
  state.currentUser = null;
  document.getElementById('access-code').value = '';
  document.getElementById('login-role').value = 'student';
  updateAccountOptions();
  document.getElementById('login-error').textContent = '';
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('mobile-backdrop').classList.remove('show');
  renderLogin();
}
function updatePhoneBadge() {
  const count = Object.values(getPhoneStatus(localDateKey())).filter(Boolean).length;
  document.getElementById('phone-nav-badge').textContent = `${count}/${STUDENTS.length}`;
}
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = translateText(message);
  toast.classList.add('show');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}
function statusClass(status) {
  return `status-${status.toLowerCase().replace(/\s+/g, '-')}`;
}
function statusPill(status) {
  return `<span class="status-pill ${statusClass(status)}">${escapeHtml(status)}</span>`;
}
function pageHeading(kicker, title, description, extra = '') {
  const custom = data.customization.pages[state.activePage] || {};
  const defaults = CUSTOMIZABLE_PAGES[state.activePage] || {};
  const hasKicker = custom.kicker && custom.kicker !== defaults.kicker;
  const hasTitle = custom.title && custom.title !== defaults.title;
  const hasDescription = custom.description && custom.description !== defaults.description;
  const pageKicker = hasKicker ? custom.kicker : kicker;
  const pageTitle = hasTitle ? custom.title : title;
  const pageDescription = hasDescription ? escapeHtml(custom.description) : description;
  return `<div class="page-heading"><div><span class="eyebrow"${hasKicker ? ' data-user-custom="true"' : ''}>${escapeHtml(pageKicker)}</span><h1${hasTitle ? ' data-user-custom="true"' : ''}>${escapeHtml(pageTitle)}</h1><p${hasDescription ? ' data-user-custom="true"' : ''}>${pageDescription}</p></div>${extra}</div>`;
}
function renderPageSections(pageKey, sections) {
  const customization = getPageCustomization(pageKey);
  const keys = Object.keys(sections);
  const savedOrder = Array.isArray(customization.sectionOrder) ? customization.sectionOrder : [];
  const order = [...savedOrder.filter(key => keys.includes(key)), ...keys.filter(key => !savedOrder.includes(key))];
  return order
    .filter(key => !customization.sectionVisibility || customization.sectionVisibility[key] !== false)
    .map(key => sections[key])
    .join('');
}
function todayLabel() {
  return `<div class="heading-date"><span>✳</span><strong>${formattedDate()}</strong></div>`;
}
function statCard(label, value, detail, icon) {
  return `<article class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon">${icon}</span></div><div class="stat-value">${value}</div><div class="stat-foot">${detail}</div></article>`;
}
function scheduleItem(lesson, index, compact = false, manage = false) {
  const [start, end, subject, teacher, mark] = lesson;
  const dayIndex = manage ? data.timetable.findIndex(day => day.lessons.includes(lesson)) : -1;
  const details = [teacher, compact ? '' : data.settings.room].filter(Boolean).join(' · ');
  return `<div class="today-class"><div class="time-block">${escapeHtml(start)}<small>– ${escapeHtml(end)}</small></div><span class="subject-mark">${escapeHtml(mark)}</span><div class="today-class-copy"><strong>${escapeHtml(subject)}</strong><small>${escapeHtml(details)}</small></div>${manage ? `<button class="text-link edit-lesson" data-day="${dayIndex}" data-index="${index}">Edit lesson</button><button class="text-link remove-lesson" data-day="${dayIndex}" data-index="${index}" aria-label="Remove ${escapeHtml(subject)}">Remove</button>` : ''}</div>`;
}
function renderOverview() {
  const attendance = getAttendance(attendanceDateToday());
  const present = Object.values(attendance).filter(status => status === 'Present').length;
  const submitted = Object.values(getPhoneStatus(localDateKey())).filter(Boolean).length;
  const nextClean = (!isAdmin() && data.cleaning.find(item => !item.done && item.team.includes(state.currentUser.name)))
    || data.cleaning.find(item => !item.done) || data.cleaning[0] || { title: 'No cleaning scheduled', team: [] };
  const schedule = todaySchedule();
  const isSchoolDay = new Date().getDay() >= 1 && new Date().getDay() <= 5;
  const stats = isAdmin()
    ? `${statCard('Students present', `${present}<small>/ ${STUDENTS.length}</small>`, 'Checked in for today', '◷')}${statCard('Phones collected', `${submitted}<small>/ ${STUDENTS.length}</small>`, 'In the collection box', '▯')}${statCard('Class activities', `${data.activities.length}`, 'Ways to get involved', '✳')}${statCard('Cleaning team', `${nextClean.team.length}<small> students</small>`, 'On the next class rota', '✧')}`
    : `${statCard('Classmates here', `${present}<small>/ ${STUDENTS.length}</small>`, 'Present in homeroom today', '◷')}${statCard('Phones collected', `${submitted}<small>/ ${STUDENTS.length}</small>`, 'In the collection box', '▯')}${statCard('Class activities', `${data.activities.length}`, 'Ways to get involved', '✳')}${statCard('Your next clean', nextClean.done ? 'All set' : 'Coming up', escapeHtml(nextClean.title), '✧')}`;
  const todayLessons = schedule.lessons.slice(0, 3).map((lesson, index) => scheduleItem(lesson, index)).join('');
  const tomorrow = data.timetable[(new Date().getDay() >= 5 || new Date().getDay() === 0) ? 0 : new Date().getDay()];
  const nextLessons = tomorrow.lessons.slice(0, 2).map((lesson, i) => scheduleItem(lesson, i, true)).join('');
  const roleGreeting = isAdmin()
    ? `Welcome back, ${escapeHtml(state.currentUser.name)}.`
    : `Good to see you, ${escapeHtml(state.currentUser.name.split(' ')[0])}.`;
  return `${pageHeading('YOUR CLASS AT A GLANCE', roleGreeting, `A calm little overview of what’s happening in ${escapeHtml(data.settings.className)}.`, todayLabel())}
    ${renderPageSections('overview', {
      stats: `<div class="grid stats-grid">${stats}</div>`,
      dashboard: `<div class="grid dashboard-grid">
        <section class="panel"><div class="panel-heading"><div><h2>${isSchoolDay ? 'Today’s timetable' : 'Next school day'}</h2><p>${escapeHtml(schedule.day)} · ${escapeHtml(data.settings.room)}</p></div><button class="text-link" data-page="timetable">Full timetable ↗</button></div><div class="schedule-list">${todayLessons}<div class="next-day-label">Up next · ${escapeHtml(tomorrow.day)}</div>${nextLessons}</div></section>
        <section class="panel"><div class="panel-heading"><div><h2>Around the classroom</h2><p>Everything you need, right here.</p></div></div><div class="quick-grid">
          <button class="quick-card" data-page="attendance"><span class="quick-card-icon">◷</span><span><strong>Attendance</strong><small>Today’s roll call</small></span></button>
          <button class="quick-card" data-page="seating"><span class="quick-card-icon">⊞</span><span><strong>Find your seat</strong><small>Classroom seating plan</small></span></button>
          <button class="quick-card" data-page="phones"><span class="quick-card-icon">▯</span><span><strong>Phone collection</strong><small>${submitted} phones collected</small></span></button>
          <button class="quick-card" data-page="cleaning"><span class="quick-card-icon">✧</span><span><strong>Cleaning rota</strong><small>Next up: ${escapeHtml(nextClean.title)}</small></span></button>
        </div></section>
      </div>`,
      announcement: `<section class="notice-panel"><span class="notice-mark">✳</span><div><strong>${escapeHtml(data.settings.noticeTitle)}</strong><p>${escapeHtml(data.settings.announcement)}</p></div>${isAdmin() ? '<button class="text-link" id="edit-announcement">Edit ↗</button>' : '<button class="text-link" data-page="activities">Explore activities ↗</button>'}</section>`
    })}`;
}
function renderTimetable() {
  const today = todaySchedule();
  const isSchoolDay = new Date().getDay() >= 1 && new Date().getDay() <= 5;
  const dayIndex = Math.min(Math.max(0, state.timetableDayIndex), data.timetable.length - 1);
  const day = data.timetable[dayIndex];
  const dayButtons = data.timetable.map((item, index) =>
    `<button class="day-tab${index === dayIndex ? ' active' : ''}" type="button" role="tab" aria-selected="${index === dayIndex}" data-timetable-day="${index}">${escapeHtml(item.day)}</button>`
  ).join('');
  return `${pageHeading('FIVE DAYS, ONE CLASS', 'Class timetable', 'A steady rhythm for the week, with a little room to grow.', isAdmin() ? '<button class="button button-primary button-small" id="add-lesson">＋ Add lesson</button>' : todayLabel())}
    ${renderPageSections('timetable', {
      schedule: `<div class="toolbar"><div class="role-note"><span class="status-dot"></span> ${escapeHtml(data.settings.room)} <span>·</span> Monday to Friday</div><span class="role-note">Class periods: 07:45–14:40</span></div>
      <div class="day-tabs" role="tablist" aria-label="Choose a day">${dayButtons}</div>
      <section class="panel timetable-day"><div class="panel-heading"><div><h2>${escapeHtml(day.day)}${isSchoolDay && day.day === today.day ? ' <span class="class-state">Today</span>' : ''}</h2><p>${day.lessons.length} lessons · ${escapeHtml(data.settings.room)}</p></div></div><div class="schedule-list">${day.lessons.map((lesson, index) => scheduleItem(lesson, index, false, isAdmin())).join('')}</div></section>`
    })}`;
}
function renderAttendance() {
  const attendance = getAttendance();
  const attendanceTimes = getAttendanceTimes();
  const rows = STUDENTS.filter(name => state.attendanceFilter === 'all' || attendance[name] === state.attendanceFilter)
    .map(name => {
      const currentStatus = ATTENDANCE_STATUSES.includes(attendance[name]) ? attendance[name] : '';
      const statusOptions = `<option value="" ${currentStatus ? '' : 'selected'}>Not recorded</option>${ATTENDANCE_STATUSES.map(status => `<option value="${status}" ${currentStatus === status ? 'selected' : ''}>${status}</option>`).join('')}`;
      const checkIn = attendanceTimes[name] || '';
      const checkInCell = isAdmin()
        ? `<input class="attendance-time" type="text" inputmode="text" maxlength="5" pattern="(?:[01]?\\d|2[0-3]):[0-5]\\d" placeholder="07:45" value="${escapeHtml(checkIn)}" data-student="${escapeHtml(name)}" aria-label="Check-in time for ${escapeHtml(name)}">`
        : escapeHtml(checkIn || '—');
      return `<tr><td><span class="student-cell"><span class="table-avatar">${initials(name)}</span>${escapeHtml(name)}</span></td><td>${currentStatus ? statusPill(currentStatus) : '<span class="role-note">Not recorded</span>'}</td><td>${checkInCell}</td>${isAdmin() ? `<td><select class="filter-select attendance-select" data-student="${escapeHtml(name)}" aria-label="Attendance status for ${escapeHtml(name)}">${statusOptions}</select></td>` : ''}</tr>`;
    }).join('');
  const ownStatus = ATTENDANCE_STATUSES.includes(attendance[state.currentUser.studentName])
    ? attendance[state.currentUser.studentName] : 'Not recorded';
  return `${pageHeading('HERE, TOGETHER', 'Attendance', 'A simple check-in helps us look out for one another.', isAdmin() ? '<button class="button button-primary button-small" id="download-attendance-pdf">Download report (PDF)</button>' : todayLabel())}
    ${renderPageSections('attendance', {
      controls: isAdmin() ? `<div class="toolbar"><div class="toolbar-left"><input type="date" class="filter-select" id="attendance-date" value="${state.attendanceDate}" max="${ATTENDANCE_END_DATE}" aria-label="Attendance date"><select class="filter-select" id="attendance-filter" aria-label="Filter attendance"><option value="all">Everyone</option>${ATTENDANCE_STATUSES.map(status => `<option value="${status}">${status}</option>`).join('')}</select><span class="role-note">${STUDENTS.length} students</span></div><span class="role-note">Record attendance through June 20, 2027 · Changes save automatically</span></div>` : `<div class="attendance-mark"><div><h3>Your check-in for today</h3><p>You’re marked as ${escapeHtml(ownStatus.toLowerCase())}. Please speak with Ms. Kim if this needs an update.</p></div>${ownStatus === 'Not recorded' ? '<span class="role-note">Not recorded</span>' : statusPill(ownStatus)}</div>`,
      table: `<div class="table-wrap"><table><thead><tr><th>STUDENT</th><th>STATUS</th><th>CHECK-IN</th>${isAdmin() ? '<th>UPDATE STATUS</th>' : ''}</tr></thead><tbody>${rows || `<tr><td colspan="4" class="empty-state">No students match this filter.</td></tr>`}</tbody></table></div>`,
      legend: `<div class="legend">${ATTENDANCE_STATUSES.map(status => `<span>${status} ${statusPill(status)}</span>`).join('')}</div>`
    })}`;
}
function summarizeAttendance(records) {
  const counts = Object.fromEntries(STUDENTS.map(name => [
    name,
    Object.fromEntries(ATTENDANCE_STATUSES.map(status => [status, 0]))
  ]));
  records.forEach(([, day]) => STUDENTS.forEach(name => {
    if (ATTENDANCE_STATUSES.includes(day[name])) counts[name][day[name]] += 1;
  }));
  const classTotals = Object.fromEntries(ATTENDANCE_STATUSES.map(status => [
    status,
    Object.values(counts).reduce((total, student) => total + student[status], 0)
  ]));
  return { counts, classTotals, totalDays: records.length };
}
function attendanceReportPages() {
  const byMonth = new Map();
  const records = Object.entries(data.attendance)
    .filter(([date, day]) => /^\d{4}-\d{2}-\d{2}$/.test(date) && date <= ATTENDANCE_END_DATE && day && typeof day === 'object')
    .sort(([first], [second]) => first.localeCompare(second));
  records.forEach(([date, day]) => {
    const month = date.slice(0, 7);
    if (!byMonth.has(month)) byMonth.set(month, []);
    byMonth.get(month).push([date, day]);
  });
  const pages = [...byMonth.entries()].map(([month, monthRecords]) => {
    const [year, monthNumber] = month.split('-').map(Number);
    const monthLabel = new Intl.DateTimeFormat(state.language === 'mn' ? 'mn-MN' : 'en', {
      month: 'long', year: 'numeric'
    }).format(new Date(year, monthNumber - 1, 1));
    return renderAttendanceReportPage(monthLabel, 'Monthly attendance', summarizeAttendance(monthRecords));
  });
  pages.push(renderAttendanceReportPage(
    `Through June 20, 2027 · ${records.length} recorded days`,
    'Overall attendance totals',
    summarizeAttendance(records)
  ));
  return pages;
}
function renderAttendanceReportPage(period, title, summary) {
  const canvas = document.createElement('canvas');
  canvas.width = 1240;
  canvas.height = 1754;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is unavailable for creating the attendance report.');
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = '#233329';
  context.font = '700 36px Arial, sans-serif';
  context.fillText(data.settings.className, 64, 76);
  context.fillStyle = '#537b66';
  context.font = '600 25px Arial, sans-serif';
  context.fillText(translateText(title), 64, 124);
  context.fillStyle = '#606b63';
  context.font = '20px Arial, sans-serif';
  context.fillText(period, 64, 168);
  context.fillText(`${translateText('Recorded days')}: ${summary.totalDays}`, 64, 208);

  const columnLabels = ['Student', ...ATTENDANCE_STATUSES, 'Days'];
  const widths = [350, 125, 95, 115, 90, 115, 125];
  const tableWidth = widths.reduce((total, width) => total + width, 0);
  const left = Math.round((canvas.width - tableWidth) / 2);
  const top = 260;
  const headerHeight = 38;
  const rowHeight = 29;
  context.fillStyle = '#eaf1ec';
  context.fillRect(left, top, tableWidth, headerHeight);
  context.font = '700 16px Arial, sans-serif';
  context.fillStyle = '#344b3b';
  let x = left;
  columnLabels.forEach((label, index) => {
    context.textAlign = index === 0 ? 'left' : 'center';
    context.fillText(translateText(label), index === 0 ? x + 10 : x + widths[index] / 2, top + 25);
    x += widths[index];
  });
  context.textAlign = 'left';
  STUDENTS.forEach((name, rowIndex) => {
    const y = top + headerHeight + rowIndex * rowHeight;
    if (rowIndex % 2 === 1) {
      context.fillStyle = '#f7f9f7';
      context.fillRect(left, y, tableWidth, rowHeight);
    }
    context.strokeStyle = '#e8ece8';
    context.beginPath();
    context.moveTo(left, y + rowHeight);
    context.lineTo(left + tableWidth, y + rowHeight);
    context.stroke();
    const student = summary.counts[name];
    const values = [name, ...ATTENDANCE_STATUSES.map(status => student[status]), ATTENDANCE_STATUSES.reduce((total, status) => total + student[status], 0)];
    context.font = '16px Arial, sans-serif';
    context.fillStyle = '#28342c';
    x = left;
    values.forEach((value, index) => {
      context.save();
      context.beginPath();
      context.rect(x + 4, y, widths[index] - 8, rowHeight);
      context.clip();
      context.textAlign = index === 0 ? 'left' : 'center';
      context.fillText(String(value), index === 0 ? x + 10 : x + widths[index] / 2, y + 20);
      context.restore();
      x += widths[index];
    });
  });
  const totalsY = top + headerHeight + STUDENTS.length * rowHeight + 34;
  const totalsText = ATTENDANCE_STATUSES.map(status =>
    `${translateText(status)} ${summary.classTotals[status]}`
  ).join('   ·   ');
  context.fillStyle = '#537b66';
  context.font = '600 16px Arial, sans-serif';
  context.textAlign = 'left';
  context.fillText(`${translateText('Class totals')}: ${totalsText}`, left, totalsY);
  context.fillStyle = '#8a938c';
  context.font = '14px Arial, sans-serif';
  context.fillText(`${translateText('Attendance recorded through June 20, 2027')}`, left, canvas.height - 42);
  const encoded = canvas.toDataURL('image/jpeg', 0.9).split(',')[1];
  const binary = atob(encoded);
  const image = Uint8Array.from(binary, character => character.charCodeAt(0));
  return { image, width: canvas.width, height: canvas.height };
}
function bytesFromText(text) {
  return new TextEncoder().encode(text);
}
function concatenateBytes(chunks) {
  const length = chunks.reduce((total, chunk) => total + chunk.length, 0);
  const result = new Uint8Array(length);
  let offset = 0;
  chunks.forEach(chunk => { result.set(chunk, offset); offset += chunk.length; });
  return result;
}
function createAttendancePdf(images) {
  const objects = [];
  const pageIds = images.map((_, index) => 3 + index * 3);
  objects[1] = bytesFromText('<< /Type /Catalog /Pages 2 0 R >>');
  objects[2] = bytesFromText(`<< /Type /Pages /Kids [${pageIds.map(id => `${id} 0 R`).join(' ')}] /Count ${images.length} >>`);
  images.forEach((image, index) => {
    const pageId = pageIds[index];
    const imageId = pageId + 1;
    const contentId = pageId + 2;
    const content = bytesFromText('q\n595 0 0 842 0 0 cm\n/Im0 Do\nQ');
    objects[pageId] = bytesFromText(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 ${imageId} 0 R >> >> /Contents ${contentId} 0 R >>`);
    objects[imageId] = concatenateBytes([
      bytesFromText(`<< /Type /XObject /Subtype /Image /Width ${image.width} /Height ${image.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.image.length} >>\nstream\n`),
      image.image,
      bytesFromText('\nendstream')
    ]);
    objects[contentId] = bytesFromText(`<< /Length ${content.length} >>\nstream\n${new TextDecoder().decode(content)}\nendstream`);
  });
  const chunks = [bytesFromText('%PDF-1.4\n')];
  const offsets = [0];
  let position = chunks[0].length;
  for (let id = 1; id < objects.length; id += 1) {
    const header = bytesFromText(`${id} 0 obj\n`);
    const footer = bytesFromText('\nendobj\n');
    offsets[id] = position;
    chunks.push(header, objects[id], footer);
    position += header.length + objects[id].length + footer.length;
  }
  const xrefOffset = position;
  const xref = `xref\n0 ${objects.length}\n0000000000 65535 f \n${offsets.slice(1).map(offset => `${String(offset).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  chunks.push(bytesFromText(xref));
  return concatenateBytes(chunks);
}
function downloadAttendanceReport() {
  try {
    const pdf = createAttendancePdf(attendanceReportPages());
    const link = document.createElement('a');
    const url = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
    link.href = url;
    link.download = 'class10g-attendance-report.pdf';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Attendance PDF downloaded.');
  } catch (error) {
    console.error('Could not create the attendance PDF report.', error);
    showToast('Could not create the attendance PDF report.');
  }
}
function addDesk() {
  const columnCounts = Array(data.settings.seatColumns).fill(0);
  data.desks.forEach(desk => { columnCounts[desk.column - 1] += 1; });
  const column = columnCounts.indexOf(Math.min(...columnCounts)) + 1;
  const number = Math.max(0, ...data.desks.map(desk => desk.number)) + 1;
  data.desks.push({ number, column, seats: Array(INITIAL_SEATS_PER_DESK).fill('') });
  saveData(); renderPage(); showToast('Desk added.');
}
function removeDesk(index) {
  if (data.desks.length <= 1) {
    window.alert(translateText('At least one desk must remain.'));
    return;
  }
  const removedDesk = data.desks[index];
  if (!removedDesk) return;
  const assignedStudents = removedDesk.seats.filter(Boolean);
  const remainingDesks = data.desks.filter((_, deskIndex) => deskIndex !== index);
  const availableSeats = remainingDesks.reduce((total, desk) => total + desk.seats.filter(name => !name).length, 0);
  if (availableSeats < assignedStudents.length) {
    window.alert(translateText('There is not enough room to move students from this desk. Add seats or another desk first.'));
    return;
  }
  assignedStudents.forEach(name => {
    const emptyDesk = remainingDesks.find(desk => desk.seats.includes(''));
    emptyDesk.seats[emptyDesk.seats.indexOf('')] = name;
  });
  data.desks.splice(index, 1);
  saveData(); renderPage(); showToast('Desk removed.');
}
function updateDeskSeatCount(index, seatCount) {
  const desk = data.desks[index];
  if (!desk || !Number.isInteger(seatCount) || seatCount < 1 || seatCount > MAX_SEATS_PER_DESK) return;
  if (seatCount > desk.seats.length) {
    desk.seats.push(...Array(seatCount - desk.seats.length).fill(''));
  } else if (seatCount < desk.seats.length) {
    const displacedStudents = desk.seats.slice(seatCount).filter(Boolean);
    const retainedSeats = desk.seats.slice(0, seatCount);
    const availableSeats = data.desks.reduce((total, otherDesk, deskIndex) => {
      const seats = deskIndex === index ? retainedSeats : otherDesk.seats;
      return total + seats.filter(name => !name).length;
    }, 0);
    if (availableSeats < displacedStudents.length) {
      window.alert(translateText('There is not enough room to move students from this desk. Add seats or another desk first.'));
      renderPage();
      return;
    }
    desk.seats = retainedSeats;
    displacedStudents.forEach(name => {
      const emptyDesk = data.desks.find((otherDesk, deskIndex) =>
        (deskIndex === index ? desk.seats : otherDesk.seats).includes('')
      );
      const seats = data.desks.indexOf(emptyDesk) === index ? desk.seats : emptyDesk.seats;
      seats[seats.indexOf('')] = name;
    });
  }
  saveData(); renderPage(); showToast('Seat count updated.');
}
function renderSeating() {
  const capacity = seatingCapacity(data.desks);
  const assignedCount = data.desks.reduce((total, desk) => total + desk.seats.filter(Boolean).length, 0);
  const branchRows = new Map();
  const deskRows = new Map();
  data.desks.slice().sort((first, second) => first.number - second.number).forEach(desk => {
    const row = (branchRows.get(desk.column) || 0) + 1;
    branchRows.set(desk.column, row);
    deskRows.set(desk, row);
  });
  const desks = data.desks.map((desk, deskIndex) => {
    const seatSlots = desk.seats.map((name, seatIndex) => {
      const options = `<option value="" ${name ? '' : 'selected'}>Open seat</option>${STUDENTS.map(student => `<option value="${escapeHtml(student)}" ${student === name ? 'selected' : ''}>${escapeHtml(student)}</option>`).join('')}`;
      return `<div class="desk-seat"><span class="seat-number">SEAT ${seatIndex + 1}</span>${name ? `<span class="seat-initial">${escapeHtml(initials(name)[0])}</span>` : '<span class="seat-initial seat-empty">·</span>'}${isAdmin() ? `<select class="seat-select" data-desk-index="${deskIndex}" data-seat-index="${seatIndex}" aria-label="Student at desk ${desk.number}, seat ${seatIndex + 1}">${options}</select>` : `<span class="seat-name">${escapeHtml(name || 'Open seat')}</span>`}</div>`;
    }).join('');
    const columnOptions = Array.from({ length: data.settings.seatColumns }, (_, index) =>
      `<option value="${index + 1}" ${desk.column === index + 1 ? 'selected' : ''}>${index + 1}</option>`
    ).join('');
    const seatCountOptions = Array.from({ length: MAX_SEATS_PER_DESK }, (_, index) =>
      `<option value="${index + 1}" ${desk.seats.length === index + 1 ? 'selected' : ''}>${index + 1}</option>`
    ).join('');
    const deskHeading = isAdmin()
      ? `<div class="desk-admin-heading"><label><span>Desk number</span><input class="desk-number-input" type="number" min="1" value="${desk.number}" data-desk-index="${deskIndex}" aria-label="Desk number"></label><button class="text-link remove-desk" type="button" data-desk-index="${deskIndex}" aria-label="Remove desk ${desk.number}">Remove</button></div><div class="desk-controls"><label>Branch<select class="desk-column-select" data-desk-index="${deskIndex}">${columnOptions}</select></label><label>Seat count<select class="desk-seat-count" data-desk-index="${deskIndex}">${seatCountOptions}</select></label></div>`
      : `<span class="desk-number">DESK ${String(desk.number).padStart(2, '0')}</span>`;
    return `<article class="desk" style="grid-column:${desk.column};grid-row:${deskRows.get(desk)}">${deskHeading}<div class="desk-pair" style="grid-template-columns:repeat(${Math.min(3, desk.seats.length)}, minmax(0, 1fr))">${seatSlots}</div></article>`;
  }).join('');
  const frontLabel = `${data.settings.seatColumns} branches × ${data.desks.length} desks · ${capacity} seats`;
  const seatingActions = isAdmin()
    ? `<div class="seating-admin-actions"><label>Branch count<select id="seat-columns">${Array.from({ length: MAX_DESK_COLUMNS }, (_, index) => `<option value="${index + 1}" ${data.settings.seatColumns === index + 1 ? 'selected' : ''}>${index + 1}</option>`).join('')}</select></label><button class="button button-secondary button-small" id="add-desk" type="button">＋ Add desk</button></div>`
    : todayLabel();
  return `${pageHeading('FIND YOUR PLACE', 'Seating plan', 'A little map of our classroom. Seats are arranged from the front.', seatingActions)}
    ${renderPageSections('seating', {
      plan: `<section class="seat-board"><div class="front-of-class"><div class="classroom-board">${escapeHtml(data.settings.seatingFront)}</div><div class="teacher-desk">${escapeHtml(data.settings.teacherDesk)}</div></div><div class="desk-grid" style="grid-template-columns:repeat(${data.settings.seatColumns}, minmax(0, 1fr))">${desks}</div><div class="seat-legend"><span>${frontLabel}</span><span>${STUDENTS.length} classmates · ${assignedCount}/${capacity} seats assigned</span></div></section>`,
      note: `<section class="notice-panel"><span class="notice-mark">☺</span><div><strong>Good seat, good day.</strong><p>Please keep your area tidy and leave space for everyone to move around comfortably.</p></div></section>`
    })}`;
}
function renderPhones() {
  const search = state.phoneSearch.toLowerCase();
  const names = STUDENTS.filter(name => name.toLowerCase().includes(search));
  const phoneStatus = getPhoneStatus();
  const count = Object.values(phoneStatus).filter(Boolean).length;
  const rows = names.map(name => `<tr><td><span class="student-cell"><span class="table-avatar">${initials(name)}</span>${escapeHtml(name)}${name === state.currentUser.studentName ? ' <span class="role-note">(you)</span>' : ''}</span></td><td>${statusPill(phoneStatus[name] ? 'Submitted' : 'Not submitted')}</td>${isAdmin() ? `<td><button class="button button-secondary button-small phone-toggle" data-student="${escapeHtml(name)}">${phoneStatus[name] ? 'Mark not submitted' : 'Mark submitted'}</button></td>` : ''}</tr>`).join('');
  return `${pageHeading('SAFE & SOUND', 'Phone collection', 'A quick look at phones handed in for the school day.', isAdmin() ? `<input type="date" id="phone-date" class="filter-select" value="${state.phoneDate}" aria-label="Phone collection date">` : todayLabel())}
    ${renderPageSections('phones', {
      summary: `<div class="phone-progress"><div class="progress-ring">${count}/${STUDENTS.length}</div><div><strong>${count} phones in the collection box</strong><p>${STUDENTS.length - count ? `${STUDENTS.length - count} still to hand in. Thank you for keeping phones safe.` : 'All phones are safely collected. Thank you, everyone!'}</p></div></div>`,
      controls: `<div class="toolbar"><div class="toolbar-left"><input id="phone-search" class="search-input" type="search" placeholder="Find a student…" value="${escapeHtml(state.phoneSearch)}" aria-label="Find a student"></div><span class="role-note">${isAdmin() ? 'Admin can update submission status' : 'Status is updated by the class administrator'}</span></div>`,
      roster: `<div class="table-wrap"><table><thead><tr><th>STUDENT</th><th>PHONE STATUS</th>${isAdmin() ? '<th>ADMIN ACTION</th>' : ''}</tr></thead><tbody>${rows || `<tr><td colspan="3" class="empty-state">No students found.</td></tr>`}</tbody></table></div>`
    })}`;
}
function renderActivities() {
  const cards = data.activities.map((activity, index) => {
    const sections = Array.isArray(activity.sections) ? activity.sections : [];
    const participantCount = sections.reduce((total, section) => total + section.participants.length, 0);
    const sectionHtml = sections.length
      ? `<div class="activity-sections">${sections.map((section, sectionIndex) => `
          <div class="activity-section">
            <div class="activity-section-head">
              <strong>${escapeHtml(section.title)}</strong>
              ${isAdmin() ? `<span><button class="text-link edit-activity-section" data-activity="${index}" data-section="${sectionIndex}">Edit</button> <button class="text-link remove-activity-section" data-activity="${index}" data-section="${sectionIndex}">Remove</button></span>` : ''}
            </div>
            <p>Удирдагч: ${escapeHtml(section.manager || 'Сонгогдоогүй')}</p>
            <div class="activity-participants">${section.participants.map(name => `<span>${escapeHtml(initials(name))} ${escapeHtml(name)}</span>`).join('') || '<small>Оролцогч бүртгэгдээгүй</small>'}</div>
          </div>`).join('')}</div>`
      : '<div class="activity-no-sections">Дэд хэсэг байхгүй</div>';
    return `<article class="activity-card"><div class="activity-art"><span class="activity-number">${escapeHtml(data.settings.className)} · ${String(index + 1).padStart(2, '0')}</span><span class="activity-emoji">${escapeHtml(activity.emoji || '✳')}</span></div><div class="activity-body"><div class="activity-meta"><span>${escapeHtml(activity.category)}</span><span>${escapeHtml(activity.date)}</span></div><h3>${escapeHtml(activity.title)}</h3><p>${escapeHtml(activity.description)}</p>${sectionHtml}<div class="activity-footer"><span>${participantCount || Number(activity.members) || 0} оролцогч</span>${isAdmin() ? `<div><button class="text-link add-activity-section" data-index="${index}">＋ Дэд хэсэг</button><button class="text-link edit-activity" data-index="${index}">Засах</button> <button class="text-link remove-activity" data-index="${index}" aria-label="Remove ${escapeHtml(activity.title)}">Remove</button></div>` : ''}</div></div></article>`;
  }).join('');
  return `${pageHeading('MAKE SOMETHING TOGETHER', 'Activities', 'Little passions make the best shared memories.', isAdmin() ? '<button class="button button-primary button-small" id="add-activity">＋ Add activity</button>' : todayLabel())}
    ${renderPageSections('activities', {
      participation: `<div class="toolbar"><span class="role-note"><span class="status-dot"></span> Багш: ${escapeHtml(data.settings.classTeacher || 'Сонгогдоогүй')} · Ангийн дарга: ${escapeHtml(data.settings.classLeaders || 'Сонгогдоогүй')} · Спортын дарга: ${escapeHtml(data.settings.sportsLeader || 'Сонгогдоогүй')} · Урлагийн дарга: ${escapeHtml(data.settings.artsLeader || 'Сонгогдоогүй')}</span></div>`,
      list: `<div class="grid activity-grid">${cards || '<div class="empty-state">No activities yet. Add one to get started.</div>'}</div>`
    })}`;
}
function renderCleaning() {
  const cards = data.cleaning.map((item, index) => {
    const completed = Array.isArray(item.completed) ? item.completed : [];
    const teamChecks = item.team.map(name => {
      const done = completed.includes(name);
      return isAdmin()
        ? `<button class="cleaning-person ${done ? 'completed' : ''}" data-index="${index}" data-student="${escapeHtml(name)}" type="button"><span>${done ? '✓' : '○'}</span>${escapeHtml(name)}</button>`
        : `<span class="cleaning-person ${done ? 'completed' : ''}"><span>${done ? '✓' : '○'}</span>${escapeHtml(name)}</span>`;
    }).join('');
    const completedCount = item.team.filter(name => completed.includes(name)).length;
    return `<article class="rota-card"><div class="rota-day"><strong>${escapeHtml(item.label)}</strong>${item.date ? `<span>${escapeHtml(item.date)}</span>` : ''}</div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p><div class="cleaning-progress"><strong>${completedCount}/${item.team.length}</strong> хүн хийсэн</div><div class="cleaning-team">${teamChecks || '<small>Сурагч сонгогдоогүй</small>'}</div><div class="rota-card-actions">${item.done ? statusPill('Done') : statusPill('Upcoming')}${isAdmin() ? `<button class="text-link cleaning-toggle" data-index="${index}">${item.done ? 'Mark upcoming' : 'Mark complete'}</button><button class="text-link edit-cleaning" data-index="${index}">Edit cleaning task</button><button class="text-link remove-cleaning" data-index="${index}">Remove</button>` : ''}</div></article>`;
  }).join('');
  const current = data.cleaning.find(item => !item.done) || data.cleaning[0] || { title: 'No cleaning scheduled', date: '', description: '', done: true };
  const currentDetails = [current.date, current.description].filter(Boolean).join(' · ');
  return `${pageHeading('A SHARED LITTLE RITUAL', 'Cleaning rota', 'A lovely classroom is something we make together.', isAdmin() ? '<button class="button button-secondary button-small" id="add-cleaning">＋ Add schedule</button>' : todayLabel())}
    ${renderPageSections('cleaning', {
      current: `<section class="cleaning-feature"><div class="cleaning-feature-copy"><span class="cleaning-illustration">✧</span><div><h2>${escapeHtml(current.title)}</h2><p>Next up${currentDetails ? ` · ${escapeHtml(currentDetails)}` : ''}</p></div></div>${statusPill(current.done ? 'Done' : 'Upcoming')}</section>`,
      schedule: `<div class="grid rota-grid">${cards}</div>`
    })}`;
}
function renderManage() {
  const studentRows = STUDENTS.map((name, index) => {
    const info = data.studentInfo[name] || { phoneNumber: '' };
    return `<tr><td>${index + 1}</td><td><span class="student-cell"><span class="table-avatar">${initials(name)}</span>${escapeHtml(name)}</span></td><td>${escapeHtml(info.phoneNumber || '—')}</td><td><code class="account-code">${escapeHtml(data.accountCodes.student[name])}</code></td><td>${statusPill(getPhoneStatus(localDateKey())[name] ? 'Submitted' : 'Not submitted')}</td><td><button class="text-link edit-account" data-kind="student" data-index="${index}">Edit</button><button class="text-link remove-account" data-kind="student" data-index="${index}">Remove</button></td></tr>`;
  }).join('');
  const adminRows = ADMINS.map((name, index) => `<tr><td>${index + 1}</td><td><span class="student-cell"><span class="table-avatar">${initials(name)}</span>${escapeHtml(name)}</span></td><td><code class="account-code">${escapeHtml(data.accountCodes.admin[name])}</code></td><td><button class="text-link edit-account" data-kind="admin" data-index="${index}">Edit</button><button class="text-link remove-account" data-kind="admin" data-index="${index}">Remove</button></td></tr>`).join('');
  const settings = data.settings;
  return `${pageHeading('CLASS MANAGEMENT', 'Manage class', 'Manage students, administrators, class details, and access codes.', `<div class="manage-page-actions">${todayLabel()}<button class="button button-secondary button-small" id="customize-interface">Customize interface</button></div>`)}
    ${renderPageSections('manage', {
      actions: `<div class="manage-toolbar"><button class="button button-secondary button-small" id="edit-class-settings">Edit class details</button><button class="button button-primary button-small" id="add-student">＋ Add student</button><button class="button button-primary button-small" id="add-admin">＋ Add administrator</button></div>`,
      summary: `<div class="grid manage-summary">
      <article class="panel"><span class="section-kicker">Class details</span><h2>${escapeHtml(settings.className)}</h2><p>${escapeHtml(settings.grade)} · ${escapeHtml(settings.academicYear)} · ${escapeHtml(settings.room)}</p></article>
      <article class="panel"><span class="section-kicker">Students</span><div class="manage-count">${STUDENTS.length}</div><p>Student accounts</p></article>
      <article class="panel"><span class="section-kicker">Administrators</span><div class="manage-count">${ADMINS.length}</div><p>Admin accounts</p></article>
      <article class="panel"><span class="section-kicker">Individual access codes</span><div class="code-summary">${STUDENTS.length} student codes<br>${ADMINS.length} administrator codes</div><p>Each account has a unique code, editable in its account details.</p></article>
      </div>`,
      students: `<section class="panel manage-table-panel"><div class="panel-heading"><div><h2>Students · ${STUDENTS.length}</h2><p>Phone numbers and individual access codes</p></div><button class="button button-secondary button-small" id="manage-add-student">＋ Add student</button></div><div class="table-wrap"><table><thead><tr><th>#</th><th>STUDENT</th><th>PHONE NUMBER</th><th>INDIVIDUAL ACCESS CODE</th><th>PHONE STATUS</th><th>ADMIN ACTION</th></tr></thead><tbody>${studentRows}</tbody></table></div></section>`,
      administrators: `<section class="panel manage-table-panel"><div class="panel-heading"><div><h2>Administrators · ${ADMINS.length}</h2><p>Each administrator has a unique access code</p></div><button class="button button-secondary button-small" id="manage-add-admin">＋ Add administrator</button></div><div class="table-wrap"><table><thead><tr><th>#</th><th>Administrator name</th><th>INDIVIDUAL ACCESS CODE</th><th>ADMIN ACTION</th></tr></thead><tbody>${adminRows || `<tr><td colspan="4" class="empty-state">No accounts yet.</td></tr>`}</tbody></table></div></section>`
    })}`;
}
function getPageCustomization(pageKey) {
  const definition = CUSTOMIZABLE_PAGES[pageKey] || { sections: [] };
  const saved = data.customization.pages[pageKey] || {};
  const menuGroup = saved.menuGroup === 'primary' || saved.menuGroup === 'secondary'
    ? saved.menuGroup : definition.menuGroup || 'secondary';
  const menuOrder = Number(saved.menuOrder);
  return {
    ...definition,
    ...saved,
    menuGroup,
    menuOrder: Number.isFinite(menuOrder) && menuOrder > 0 ? menuOrder : definition.menuOrder || 1,
    sectionVisibility: saved.sectionVisibility && typeof saved.sectionVisibility === 'object' ? saved.sectionVisibility : {},
    sectionOrder: Array.isArray(saved.sectionOrder) ? saved.sectionOrder : definition.sections.map(([key]) => key)
  };
}
function renderPageCustomizationForm(pageKey, definition) {
  const customization = getPageCustomization(pageKey);
  const savedCustomization = data.customization.pages[pageKey] || {};
  const sections = definition.sections.map(([key, label]) => {
    const position = customization.sectionOrder.indexOf(key);
    const visible = customization.sectionVisibility[key] === false ? 'hide' : 'show';
    const visibilityOptions = [{ value: 'show', label: 'Shown' }, { value: 'hide', label: 'Hidden' }];
    return `<div class="customize-section-row"><strong>${escapeHtml(label)}</strong>${formField('Visibility', `visible_${key}`, visible, { select: visibilityOptions })}${formField('Order', `order_${key}`, position < 0 ? definition.sections.findIndex(section => section[0] === key) + 1 : position + 1, { type: 'number', maxlength: 2 })}</div>`;
  }).join('');
  const fields = [
    formField('Sidebar page name', 'label', customization.label),
    formField('Menu icon', 'icon', customization.icon, { maxlength: 4 }),
    ...(pageKey !== 'manage' ? [formField('Show in sidebar', 'menuVisible', customization.menuVisible === false ? 'hide' : 'show', { select: [{ value: 'show', label: 'Shown' }, { value: 'hide', label: 'Hidden' }] })] : []),
    formField('Sidebar group', 'menuGroup', customization.menuGroup, { select: [{ value: 'primary', label: 'First group' }, { value: 'secondary', label: 'Second group' }] }),
    formField('Order in sidebar', 'menuOrder', customization.menuOrder, { type: 'number', maxlength: 2 }),
    formField('Page kicker', 'kicker', customization.kicker),
    formField('Page title', 'title', customization.title),
    formField('Page description', 'description', customization.description, { multiline: true, maxlength: 300 })
  ].join('');
  const customLabelAttribute = Object.prototype.hasOwnProperty.call(savedCustomization, 'label')
    && savedCustomization.label !== definition.label ? ' data-user-custom="true"' : '';
  return `<details class="customize-page-card"><summary${customLabelAttribute}>${escapeHtml(customization.label)}</summary><form class="customize-page-form" data-customize-page="${pageKey}">${fields}<h3>Page sections</h3>${sections}<div class="modal-actions"><button class="button button-primary button-small" type="submit">Save page design</button></div></form></details>`;
}
function renderCustomization() {
  const login = data.customization.shell.login;
  const sidebar = data.customization.shell.sidebar;
  const loginFields = [
    formField('Welcome eyebrow', 'eyebrow', login.eyebrow),
    formField('Main headline', 'headline', login.headline),
    formField('Headline emphasis', 'emphasis', login.emphasis),
    formField('Intro paragraph', 'heroDescription', login.heroDescription, { multiline: true, maxlength: 240 }),
    formField('Note icon or text', 'noteIcon', login.noteIcon, { maxlength: 8 }),
    formField('Note title', 'noteTitle', login.noteTitle),
    formField('Note description', 'noteDescription', login.noteDescription),
    formField('Card eyebrow', 'cardKicker', login.cardKicker),
    formField('Login heading', 'title', login.title),
    formField('Login description', 'cardDescription', login.cardDescription, { multiline: true, maxlength: 240 }),
    formField('Role label', 'roleLabel', login.roleLabel),
    formField('Student option', 'studentRoleOption', login.studentRoleOption),
    formField('Admin option', 'adminRoleOption', login.adminRoleOption),
    formField('Account label', 'accountLabel', login.accountLabel),
    formField('Code label', 'codeLabel', login.codeLabel),
    formField('Code placeholder', 'codePlaceholder', login.codePlaceholder),
    formField('Continue button', 'continueLabel', login.continueLabel),
    formField('Login help text', 'helpText', login.helpText, { multiline: true, maxlength: 240 }),
    formField('Login footer left', 'footerLeft', login.footerLeft),
    formField('Login footer right', 'footerRight', login.footerRight)
  ].join('');
  const sidebarFields = [
    formField('First menu group', 'firstGroup', sidebar.firstGroup),
    formField('Second menu group', 'secondGroup', sidebar.secondGroup),
    formField('Reminder icon', 'tipIcon', sidebar.tipIcon, { maxlength: 8 }),
    formField('Reminder title', 'reminderTitle', sidebar.reminderTitle),
    formField('Reminder text', 'reminderText', sidebar.reminderText, { multiline: true, maxlength: 240 }),
    formField('Reminder footer', 'reminderFooter', sidebar.reminderFooter),
    formField('Brand tagline', 'brandTagline', sidebar.brandTagline),
    formField('App footer left', 'footerLeft', sidebar.footerLeft),
    formField('App footer right', 'footerRight', sidebar.footerRight)
  ].join('');
  return `${pageHeading('CLASS CUSTOMIZATION', 'Customize interface', 'Edit page content, navigation, layout, login text, icons, and colors. Changes are shared with students.', todayLabel())}
    <section class="panel customize-shell-panel">
      <form class="customize-shell-form" data-customize-shell>
        <details open><summary>Login page</summary><div class="customize-fields">${loginFields}</div></details>
        <details><summary>Sidebar and footer</summary><div class="customize-fields">${sidebarFields}</div></details>
        <details><summary>Appearance</summary><div class="customize-fields">${formField('Accent color', 'accentColor', data.customization.shell.accentColor, { type: 'color' })}</div></details>
        <div class="modal-actions"><button class="button button-primary button-small" type="submit">Save login and sidebar</button></div>
      </form>
    </section>
    <section class="panel customize-pages-panel"><div class="panel-heading"><div><h2>Pages and sections</h2><p>Edit each page’s menu name, heading, description, icon, section visibility, and order.</p></div></div>${Object.entries(CUSTOMIZABLE_PAGES).map(([key, definition]) => renderPageCustomizationForm(key, definition)).join('')}</section>`;
}
const PAGES = {
  overview: { label: 'Overview', render: renderOverview },
  timetable: { label: 'Timetable', render: renderTimetable },
  attendance: { label: 'Attendance', render: renderAttendance },
  seating: { label: 'Seating plan', render: renderSeating },
  phones: { label: 'Phone collection', render: renderPhones },
  activities: { label: 'Activities', render: renderActivities },
  cleaning: { label: 'Cleaning rota', render: renderCleaning },
  manage: { label: 'Manage class', render: renderManage },
  customize: { label: 'Customize interface', render: renderCustomization }
};
function renderPage() {
  if (!state.currentUser) return;
  if (!isAdmin() && ['manage', 'customize'].includes(state.activePage)) state.activePage = 'overview';
  const page = PAGES[state.activePage] || PAGES.overview;
  applyAccent(data.settings.accent, data.customization.shell.accentColor);
  updateClassChrome();
  updateUserChrome();
  document.getElementById('manage-nav-link').classList.toggle('hidden', !isAdmin());
  const breadcrumb = document.getElementById('breadcrumb-current');
  breadcrumb.textContent = getPageCustomization(state.activePage).label || page.label;
  const savedPageCustomization = data.customization.pages[state.activePage] || {};
  const defaultPageLabel = CUSTOMIZABLE_PAGES[state.activePage] && CUSTOMIZABLE_PAGES[state.activePage].label;
  if (Object.prototype.hasOwnProperty.call(savedPageCustomization, 'label')
    && savedPageCustomization.label !== defaultPageLabel) breadcrumb.setAttribute('data-user-custom', 'true');
  else breadcrumb.removeAttribute('data-user-custom');
  originalText.delete(breadcrumb);
  document.getElementById('page-content').innerHTML = page.render();
  translateTree(document.getElementById('page-content'));
  translateTree(breadcrumb);
  document.querySelectorAll('.nav-link').forEach(button => button.classList.toggle('active', button.dataset.page === state.activePage));
  document.getElementById('topbar-date').textContent = formattedDate(new Date(), { month: 'short', day: 'numeric', year: 'numeric' });
  translateTree(document.getElementById('topbar-date'));
  updatePhoneBadge();
}
function setPage(page) {
  if (!PAGES[page] || (!isAdmin() && ['manage', 'customize'].includes(page))) return;
  state.activePage = page;
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('mobile-backdrop').classList.remove('show');
  renderPage();
  document.getElementById('page-content').focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function openModal(title, description, fields, onSubmit) {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><h2 id="modal-title">${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p></div><button type="button" class="modal-close" aria-label="Close dialog">×</button></div><form class="modal-form">${fields}<div class="modal-actions"><button type="button" class="button button-secondary button-small modal-cancel">Cancel</button><button type="submit" class="button button-primary button-small">Save</button></div></form></section>`;
  const close = () => backdrop.remove();
  backdrop.addEventListener('click', event => { if (event.target === backdrop) close(); });
  backdrop.querySelector('.modal-close').addEventListener('click', close);
  backdrop.querySelector('.modal-cancel').addEventListener('click', close);
  backdrop.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget).entries());
    if (onSubmit(values) === false) return;
    close();
  });
  document.body.appendChild(backdrop);
  translateTree(backdrop);
  backdrop.querySelector('input')?.focus();
}
function handleDynamicSubmit(event) {
  const form = event.target;
  if (form.matches('.customize-shell-form')) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form).entries());
    if (!/^#[0-9a-f]{6}$/i.test(values.accentColor)) {
      window.alert(translateText('Choose a valid accent color.'));
      return;
    }
    data.customization.shell.login = Object.fromEntries(
      Object.keys(DEFAULT_SHELL_COPY.login).map(key => [key, String(values[key] || '').trim()])
    );
    data.customization.shell.sidebar = Object.fromEntries(
      Object.keys(DEFAULT_SHELL_COPY.sidebar).map(key => [key, String(values[key] || '').trim()])
    );
    data.customization.shell.accentColor = values.accentColor;
    saveData();
    renderPage();
    showToast('Login and sidebar customization saved.');
    return;
  }
  if (!form.matches('.customize-page-form')) return;
  event.preventDefault();
  const pageKey = form.dataset.customizePage;
  const definition = CUSTOMIZABLE_PAGES[pageKey];
  if (!definition) return;
  const values = Object.fromEntries(new FormData(form).entries());
  const sectionVisibility = {};
  const sectionOrder = definition.sections.map(([key], index) => ({
    key,
    position: Number(values[`order_${key}`]) || index + 1,
    index
  })).sort((first, second) => first.position - second.position || first.index - second.index)
    .map(section => section.key);
  definition.sections.forEach(([key]) => {
    sectionVisibility[key] = values[`visible_${key}`] !== 'hide';
  });
  data.customization.pages[pageKey] = {
    label: String(values.label).trim(),
    icon: String(values.icon).trim(),
    menuVisible: values.menuVisible !== 'hide',
    menuGroup: values.menuGroup === 'primary' ? 'primary' : 'secondary',
    menuOrder: Math.max(1, Number(values.menuOrder) || 1),
    kicker: String(values.kicker).trim(),
    title: String(values.title).trim(),
    description: String(values.description).trim(),
    sectionVisibility,
    sectionOrder
  };
  saveData();
  renderPage();
  showToast('Page customization saved.');
}
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  applyAccent(data.settings.accent, data.customization.shell.accentColor);
  try { localStorage.setItem('class10g-theme', theme); } catch (error) { console.error('Could not save theme preference.', error); }
  document.querySelectorAll('.theme-glyph').forEach(glyph => { glyph.textContent = theme === 'dark' ? '☼' : '◐'; });
  document.querySelectorAll('.theme-toggle').forEach(button => {
    const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    button.setAttribute('aria-label', state.language === 'mn' ? translateText(label) : label);
    button.title = button.getAttribute('aria-label');
    originalAttributes.delete(button);
  });
}
function applyAccent(accent, customColor = '') {
  const allowed = ['sage', 'ocean', 'lavender'];
  const root = document.documentElement;
  root.dataset.accent = allowed.includes(accent) ? accent : 'sage';
  if (/^#[0-9a-f]{6}$/i.test(customColor)) {
    const dark = root.dataset.theme === 'dark';
    const mix = (amount, target) => {
      const channels = customColor.slice(1).match(/.{2}/g).map(channel => parseInt(channel, 16));
      const adjusted = channels.map(channel => Math.round(channel + (target - channel) * amount));
      return `#${adjusted.map(channel => channel.toString(16).padStart(2, '0')).join('')}`;
    };
    const mainColor = dark ? mix(.5, 255) : customColor;
    root.style.setProperty('--green', mainColor);
    root.style.setProperty('--green-dark', dark ? mix(.62, 255) : mix(.2, 0));
    root.style.setProperty('--green-soft', `color-mix(in srgb, ${mainColor} 12%, var(--surface))`);
    root.style.setProperty('--mint', `color-mix(in srgb, ${mainColor} 20%, var(--surface))`);
  } else {
    ['--green', '--green-dark', '--green-soft', '--mint'].forEach(property => root.style.removeProperty(property));
  }
}
function initialize() {
  if (window.location.search || window.location.hash) {
    try { window.history.replaceState(null, document.title, window.location.pathname); } catch (error) {
      console.error('Could not remove query data from the address bar.', error);
    }
  }
  let theme = 'light';
  try { theme = localStorage.getItem('class10g-theme') || 'light'; } catch (error) { console.error('Could not read theme preference.', error); }
  applyTheme(theme);
  let language = 'mn';
  try { language = localStorage.getItem(LANGUAGE_KEY) || 'mn'; } catch (error) { console.error('Could not read language preference.', error); }
  state.language = language === 'en' ? 'en' : 'mn';
  applyAccent(data.settings.accent);
  updateAccountOptions();
  document.getElementById('login-role').addEventListener('change', updateAccountOptions);
  document.getElementById('login-form').addEventListener('submit', async event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await signIn(String(form.get('role')), String(form.get('accessCode') || '').trim(), String(form.get('account') || ''));
  });
  document.querySelectorAll('.theme-toggle').forEach(button => button.addEventListener('click', () => {
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  }));
  document.querySelectorAll('.language-toggle').forEach(button => button.addEventListener('click', () => {
    applyLanguage(state.language === 'mn' ? 'en' : 'mn');
  }));
  document.querySelectorAll('.nav-link').forEach(button => button.addEventListener('click', () => setPage(button.dataset.page)));
  document.getElementById('sidebar-user').addEventListener('click', signOut);
  document.getElementById('top-user').addEventListener('click', signOut);
  document.getElementById('mobile-menu').addEventListener('click', () => {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('mobile-backdrop').classList.add('show');
  });
  document.getElementById('mobile-backdrop').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('mobile-backdrop').classList.remove('show');
  });
  document.getElementById('page-content').addEventListener('click', handleDynamicClick);
  document.getElementById('page-content').addEventListener('change', handleDynamicChange);
  document.getElementById('page-content').addEventListener('input', handleDynamicInput);
  document.getElementById('page-content').addEventListener('submit', handleDynamicSubmit);
  window.addEventListener('storage', event => {
    if (event.key === STORAGE_KEY) refreshSharedData();
  });
  if (syncChannel) syncChannel.addEventListener('message', refreshSharedData);
  applyLanguage(state.language);
  restoreServerSession();
}
function formField(label, name, value, options = {}) {
  const id = `field-${name}`;
  const required = options.required === false ? '' : ' required';
  const type = options.type || 'text';
  const escaped = escapeHtml(value ?? '');
  if (options.multiline) {
    return `<label for="${id}">${label}</label><textarea id="${id}" name="${name}" maxlength="${options.maxlength || 300}"${required}>${escaped}</textarea>`;
  }
  if (options.select) {
    const choices = options.select.map(choice => `<option value="${escapeHtml(choice.value)}" ${choice.value === value ? 'selected' : ''}>${escapeHtml(choice.label)}</option>`).join('');
    return `<label for="${id}">${label}</label><select id="${id}" name="${name}"${required}>${choices}</select>`;
  }
  const placeholder = options.placeholder ? ` placeholder="${escapeHtml(options.placeholder)}"` : '';
  return `<label for="${id}">${label}</label><input id="${id}" name="${name}" type="${type}" value="${escaped}" maxlength="${options.maxlength || 100}"${placeholder}${required}>`;
}
function accessCodeAvailable(code, role, currentName = '') {
  const normalized = code.toLowerCase();
  return Object.entries(data.accountCodes).every(([accountRole, accounts]) =>
    Object.entries(accounts).every(([name, existingCode]) =>
      (accountRole === role && name === currentName) || existingCode.toLowerCase() !== normalized));
}
function generateAccountAccessCode() {
  const usedCodes = new Set(Object.values(data.accountCodes).flatMap(accounts => Object.values(accounts).map(code => code.toLowerCase())));
  return generateUniqueAccessCode(usedCodes);
}
function saveStudentName(index, name, phoneNumber, accessCode) {
  const previous = STUDENTS[index];
  if (!name || (!previous && STUDENTS.some(student => student.toLowerCase() === name.toLowerCase()))
    || (previous && STUDENTS.some((student, i) => i !== index && student.toLowerCase() === name.toLowerCase()))) {
    window.alert(translateText('Please enter a unique name.'));
    return false;
  }
  if (!accessCode || !accessCodeAvailable(accessCode, 'student', previous || '')) {
    window.alert(translateText('Every account must have a different access code.'));
    return false;
  }
  if (!previous && STUDENTS.length >= seatingCapacity(data.desks)) {
    window.alert(translateText('There is no empty seat. Add a desk or seat to make room.'));
    return false;
  }
  if (previous) {
    STUDENTS[index] = name;
    data.studentInfo[name] = { phoneNumber: phoneNumber.trim() };
    if (previous !== name) delete data.studentInfo[previous];
    data.accountCodes.student[name] = accessCode;
    if (previous !== name) delete data.accountCodes.student[previous];
    for (const day of Object.values(data.attendance)) {
      if (Object.prototype.hasOwnProperty.call(day, previous)) { day[name] = day[previous]; delete day[previous]; }
    }
    for (const day of Object.values(data.attendanceTimes)) {
      if (Object.prototype.hasOwnProperty.call(day, previous)) { day[name] = day[previous]; delete day[previous]; }
    }
    for (const day of Object.values(data.phoneStatus)) {
      if (Object.prototype.hasOwnProperty.call(day, previous)) { day[name] = day[previous]; delete day[previous]; }
    }
    data.desks.forEach(desk => {
      desk.seats = desk.seats.map(student => student === previous ? name : student);
    });
    data.cleaning.forEach(item => {
      item.team = item.team.map(student => student === previous ? name : student);
      item.completed = Array.isArray(item.completed)
        ? item.completed.map(student => student === previous ? name : student)
        : [];
    });
    data.activities.forEach(activity => {
      activity.sections = Array.isArray(activity.sections)
        ? activity.sections.map(section => ({
            ...section,
            manager: section.manager === previous ? name : section.manager,
            participants: (section.participants || []).map(student => student === previous ? name : student)
          }))
        : [];
    });
    if (state.currentUser && state.currentUser.role === 'student' && state.currentUser.name === previous) {
      state.currentUser.name = name;
      state.currentUser.studentName = name;
    }
  } else {
    STUDENTS.push(name);
    data.studentInfo[name] = { phoneNumber: phoneNumber.trim() };
    data.accountCodes.student[name] = accessCode;
    getAttendance(attendanceDateToday())[name] = 'Present';
    Object.values(data.phoneStatus).forEach(day => { day[name] = false; });
  }
  data.students = STUDENTS;
  saveData();
  updateAccountOptions();
  renderPage();
  translateTree(document.body);
  showToast(previous ? 'Student details updated.' : 'Student account added.');
  return true;
}
function saveAdminName(index, name, accessCode) {
  const previous = ADMINS[index];
  if (!name || (!previous && ADMINS.some(admin => admin.toLowerCase() === name.toLowerCase()))
    || (previous && ADMINS.some((admin, i) => i !== index && admin.toLowerCase() === name.toLowerCase()))) {
    window.alert(translateText('Please enter a unique name.'));
    return false;
  }
  if (!accessCode || !accessCodeAvailable(accessCode, 'admin', previous || '')) {
    window.alert(translateText('Every account must have a different access code.'));
    return false;
  }
  if (previous) {
    ADMINS[index] = name;
    data.accountCodes.admin[name] = accessCode;
    if (previous !== name) delete data.accountCodes.admin[previous];
    if (state.currentUser && state.currentUser.role === 'admin' && state.currentUser.name === previous) state.currentUser.name = name;
  } else {
    ADMINS.push(name);
    data.accountCodes.admin[name] = accessCode;
  }
  data.admins = ADMINS;
  saveData();
  updateAccountOptions();
  renderPage();
  translateTree(document.body);
  showToast(previous ? 'Administrator details updated.' : 'Administrator account added.');
  return true;
}
function openAccountEditor(kind, index = -1) {
  const isStudent = kind === 'student';
  const names = isStudent ? STUDENTS : ADMINS;
  const existing = index >= 0 ? names[index] : '';
  const currentCode = existing
    ? data.accountCodes[kind][existing]
    : generateAccountAccessCode();
  const info = isStudent && existing ? data.studentInfo[existing] : { phoneNumber: '' };
  const fields = `${formField(isStudent ? 'Student name' : 'Administrator name', 'name', existing, { maxlength: 60 })}${isStudent ? formField('Phone number', 'phoneNumber', info.phoneNumber, { type: 'tel', required: false, maxlength: 30 }) : ''}${formField('Individual access code', 'accessCode', currentCode, { maxlength: 24 })}`;
  openModal(existing ? (isStudent ? 'Edit student' : 'Edit administrator') : (isStudent ? 'Add student' : 'Add administrator'),
    isStudent ? 'Update this student account.' : 'Update this administrator account.',
    fields,
    values => isStudent
      ? saveStudentName(index, values.name.trim(), values.phoneNumber.trim(), values.accessCode.trim())
      : saveAdminName(index, values.name.trim(), values.accessCode.trim()));
}
function removeAccount(kind, index) {
  const isStudent = kind === 'student';
  const names = isStudent ? STUDENTS : ADMINS;
  if (names.length <= 1) {
    showToast(isStudent ? 'Keep at least one student in the class.' : 'Keep at least one administrator.');
    return;
  }
  const name = names[index];
  if (!name || !window.confirm(translateText(`Remove ${name} from the class?`))) return;
  if (isStudent) {
    STUDENTS.splice(index, 1);
    data.desks.forEach(desk => {
      desk.seats = desk.seats.map(student => student === name ? '' : student);
    });
    delete data.studentInfo[name];
    delete data.accountCodes.student[name];
    Object.values(data.attendance).forEach(day => { delete day[name]; });
    Object.values(data.attendanceTimes).forEach(day => { delete day[name]; });
    Object.values(data.phoneStatus).forEach(day => { delete day[name]; });
    data.cleaning.forEach(item => {
      item.team = item.team.filter(student => student !== name);
      item.completed = Array.isArray(item.completed) ? item.completed.filter(student => student !== name) : [];
    });
    data.activities.forEach(activity => {
      activity.sections = Array.isArray(activity.sections)
        ? activity.sections.map(section => ({
            ...section,
            manager: section.manager === name ? '' : section.manager,
            participants: (section.participants || []).filter(student => student !== name)
          }))
        : [];
    });
  } else {
    ADMINS.splice(index, 1);
    delete data.accountCodes.admin[name];
  }
  data.students = STUDENTS;
  data.admins = ADMINS;
  saveData();
  updateAccountOptions();
  if (state.currentUser && state.currentUser.name === name) { signOut(); }
  else renderPage();
  showToast('Account removed.');
}
function openClassSettingsEditor() {
  const settings = data.settings;
  const fields = [
    formField('Class name', 'className', settings.className),
    formField('Grade', 'grade', settings.grade),
    formField('Academic year', 'academicYear', settings.academicYear),
    formField('Classroom', 'room', settings.room),
    formField('Ангийн багш', 'classTeacher', settings.classTeacher || ''),
    formField('Ангийн дарга (таслалгаар)', 'classLeaders', settings.classLeaders || '', { maxlength: 120 }),
    formField('Спортын дарга', 'sportsLeader', settings.sportsLeader || ''),
    formField('Урлагийн дарга', 'artsLeader', settings.artsLeader || ''),
    formField('Announcement title', 'noticeTitle', settings.noticeTitle),
    formField('Announcement', 'announcement', settings.announcement, { multiline: true, maxlength: 400 }),
    formField('Front of classroom', 'seatingFront', settings.seatingFront),
    formField('Teacher desk label', 'teacherDesk', settings.teacherDesk),
    formField('Accent color', 'accent', settings.accent, { select: [{ value: 'sage', label: 'Sage green' }, { value: 'ocean', label: 'Ocean blue' }, { value: 'lavender', label: 'Lavender' }] })
  ].join('');
  openModal('Edit class details', 'Customize your class identity, classroom, seating, and announcement.', fields, values => {
    data.settings = { ...data.settings, ...values };
    applyAccent(data.settings.accent);
    saveData(); renderPage(); showToast('Class details updated.');
  });
}
function openAnnouncementEditor() {
  const fields = `${formField('Announcement title', 'noticeTitle', data.settings.noticeTitle)}${formField('Announcement', 'announcement', data.settings.announcement, { multiline: true, maxlength: 400 })}`;
  openModal('Edit announcement', 'This note appears on the student overview.', fields, values => {
    data.settings.noticeTitle = values.noticeTitle.trim();
    data.settings.announcement = values.announcement.trim();
    saveData(); renderPage(); showToast('Class announcement updated.');
  });
}
function openLessonEditor(dayIndex, lessonIndex = -1) {
  const dayOptions = data.timetable.map((day, index) => ({ value: String(index), label: day.day }));
  const lesson = lessonIndex >= 0 ? data.timetable[dayIndex].lessons[lessonIndex] : ['15:00', '15:40', '', '', ''];
  const fields = `${formField('Day', 'day', String(dayIndex), { select: dayOptions })}${formField('Start time', 'time', lesson[0], { maxlength: 5, placeholder: '07:45' })}${formField('End time', 'endTime', lesson[1], { maxlength: 5, placeholder: '08:25' })}${formField('Subject or activity', 'subject', lesson[2])}${formField('Teacher or room', 'teacher', lesson[3])}${formField('Short label', 'mark', lesson[4], { maxlength: 2 })}`;
  openModal(lessonIndex < 0 ? 'Add a lesson' : 'Edit lesson', 'Manage the weekly timetable.', fields, values => {
    const targetDay = data.timetable[Number(values.day)];
    const enteredTime = values.time.trim();
    const enteredEndTime = values.endTime.trim();
    const timeMatch = enteredTime.match(/^(\d{1,2}):([0-5]\d)$/);
    const endTimeMatch = enteredEndTime.match(/^(\d{1,2}):([0-5]\d)$/);
    if (!timeMatch || Number(timeMatch[1]) > 23 || !endTimeMatch || Number(endTimeMatch[1]) > 23) {
      window.alert(translateText('Enter a valid time in 24-hour format, such as 07:45.'));
      return false;
    }
    const time = `${String(Number(timeMatch[1])).padStart(2, '0')}:${timeMatch[2]}`;
    const endTime = `${String(Number(endTimeMatch[1])).padStart(2, '0')}:${endTimeMatch[2]}`;
    if (endTime <= time) {
      window.alert(translateText('The end time must be after the start time.'));
      return false;
    }
    const updated = [time, endTime, values.subject.trim(), values.teacher.trim(), values.mark.trim()];
    if (lessonIndex >= 0) data.timetable[dayIndex].lessons.splice(lessonIndex, 1);
    targetDay.lessons.push(updated);
    targetDay.lessons.sort((first, second) => first[0].localeCompare(second[0]));
    saveData(); renderPage(); showToast('Timetable updated.');
  });
}
function openActivityEditor(index = -1) {
  const activity = index >= 0 ? data.activities[index] : { title: '', category: 'COMMUNITY', date: '', description: '', emoji: '✳', members: 0, sections: [] };
  const categories = ['COMMUNITY', 'SPORTS', 'CULTURE', 'ENVIRONMENT', 'ARTS'].map(value => ({ value, label: value }));
  const fields = `${formField('Activity name', 'title', activity.title)}${formField('Category', 'category', activity.category, { select: categories })}${formField('When', 'date', activity.date)}${formField('Activity description', 'description', activity.description, { multiline: true, maxlength: 300 })}${formField('Number of interested students', 'members', activity.members, { type: 'number' })}${formField('Emoji', 'emoji', activity.emoji, { required: false, maxlength: 4 })}`;
  openModal(index < 0 ? 'Add an activity' : 'Edit activity', 'Customize this class activity.', fields, values => {
    const members = Number(values.members);
    if (!Number.isInteger(members) || members < 0 || members > STUDENTS.length) {
      window.alert(translateText('Enter a participant count within the class size.'));
      return false;
    }
    const updated = { title: values.title.trim(), category: values.category, date: values.date.trim(), description: values.description.trim(), emoji: values.emoji.trim() || '✳', members, sections: Array.isArray(activity.sections) ? activity.sections : [] };
    if (index >= 0) data.activities[index] = updated;
    else data.activities.push(updated);
    saveData(); renderPage(); showToast('Activity details saved.');
  });
}
function openActivitySectionEditor(activityIndex, sectionIndex = -1) {
  const activity = data.activities[activityIndex];
  if (!activity) return;
  const section = sectionIndex >= 0 ? (activity.sections || [])[sectionIndex] : { title: '', manager: '', participants: [] };
  if (!section) return;
  const managerOptions = [{ value: '', label: 'Сонгогдоогүй' }, ...STUDENTS.map(name => ({ value: name, label: name }))];
  const fields = `${formField('Дэд хэсгийн нэр', 'title', section.title || '')}${formField('Үйл ажиллагааг удирдагч', 'manager', section.manager || '', { select: managerOptions })}${formField('Оролцогчид (таслалгаар)', 'participants', (section.participants || []).join(', '), { required: false, maxlength: 600 })}`;
  openModal(sectionIndex >= 0 ? 'Дэд хэсэг засах' : 'Дэд хэсэг нэмэх', 'Удирдагч болон оролцогчдыг сонгоно уу.', fields, values => {
    const participants = [...new Set(values.participants.split(',').map(name => name.trim()).filter(Boolean))];
    if (!values.title.trim()) {
      window.alert(translateText('Enter a section name.'));
      return false;
    }
    if (values.manager && !STUDENTS.includes(values.manager)) {
      window.alert(translateText('Choose a manager from the current class roster.'));
      return false;
    }
    if (participants.some(name => !STUDENTS.includes(name))) {
      window.alert(translateText('Choose participants from the current class roster.'));
      return false;
    }
    activity.sections = Array.isArray(activity.sections) ? activity.sections : [];
    const updated = { title: values.title.trim(), manager: values.manager, participants };
    if (sectionIndex >= 0) activity.sections[sectionIndex] = updated;
    else activity.sections.push(updated);
    activity.members = activity.sections.reduce((total, item) => total + item.participants.length, 0);
    saveData(); renderPage(); showToast(sectionIndex >= 0 ? 'Дэд хэсэг шинэчлэгдлээ.' : 'Дэд хэсэг нэмэгдлээ.');
  });
}
function openCleaningEditor(index = -1) {
  const item = index >= 0 ? data.cleaning[index] : { label: 'Coming up', date: '', title: '', description: '', team: [], completed: [], done: false };
  const fields = `${formField('Week label', 'label', item.label)}${formField('Dates', 'date', item.date)}${formField('Cleaning task', 'title', item.title)}${formField('What needs doing?', 'description', item.description, { multiline: true, maxlength: 180 })}${formField('Assigned students (comma separated)', 'team', item.team.join(', '), { required: false, maxlength: 300 })}`;
  openModal(index < 0 ? 'Add a cleaning week' : 'Edit cleaning task', 'Manage this week’s cleaning rota.', fields, values => {
    const team = [...new Set(values.team.split(',').map(name => name.trim()).filter(Boolean))];
    if (team.some(name => !STUDENTS.includes(name))) {
      window.alert(translateText('Choose assigned students from the current class roster.'));
      return false;
    }
    const updated = { label: values.label.trim(), date: values.date.trim(), title: values.title.trim(), description: values.description.trim(), team, completed: Array.isArray(item.completed) ? item.completed.filter(name => team.includes(name)) : [], done: item.done };
    if (index >= 0) data.cleaning[index] = updated;
    else data.cleaning.push(updated);
    saveData(); renderPage(); showToast('Cleaning schedule saved.');
  });
}
function handleDynamicClick(event) {
  const pageButton = event.target.closest('[data-page]');
  if (pageButton && !pageButton.classList.contains('nav-link')) { setPage(pageButton.dataset.page); return; }
  const timetableDay = event.target.closest('[data-timetable-day]');
  if (timetableDay) {
    state.timetableDayIndex = Number(timetableDay.dataset.timetableDay);
    renderPage();
    return;
  }
  const removeLesson = event.target.closest('.remove-lesson');
  if (removeLesson) {
    const day = data.timetable[Number(removeLesson.dataset.day)];
    const index = Number(removeLesson.dataset.index);
    if (day && day.lessons[index] && window.confirm(translateText(`Remove ${day.lessons[index][2]} from ${day.day}?`))) {
      day.lessons.splice(index, 1);
      saveData(); renderPage(); showToast('Lesson removed from the timetable.');
    }
    return;
  }
  const editLesson = event.target.closest('.edit-lesson');
  if (editLesson) { openLessonEditor(Number(editLesson.dataset.day), Number(editLesson.dataset.index)); return; }
  if (event.target.closest('#add-lesson')) { openLessonEditor(state.timetableDayIndex); return; }
  if (event.target.closest('#add-desk')) { addDesk(); return; }
  const removeDeskButton = event.target.closest('.remove-desk');
  if (removeDeskButton) { removeDesk(Number(removeDeskButton.dataset.deskIndex)); return; }
  const phoneButton = event.target.closest('.phone-toggle');
  if (phoneButton) {
    const name = phoneButton.dataset.student;
    const phoneStatus = getPhoneStatus();
    phoneStatus[name] = !phoneStatus[name]; saveData(); renderPage();
    showToast(`${name} marked ${phoneStatus[name] ? 'submitted' : 'not submitted'}.`); return;
  }
  if (event.target.closest('#download-attendance-pdf')) { downloadAttendanceReport(); return; }
  if (event.target.closest('#customize-interface')) { setPage('customize'); return; }
  if (event.target.closest('#add-activity')) { openActivityEditor(); return; }
  const addActivitySection = event.target.closest('.add-activity-section');
  if (addActivitySection) { openActivitySectionEditor(Number(addActivitySection.dataset.index)); return; }
  const editActivitySection = event.target.closest('.edit-activity-section');
  if (editActivitySection) {
    openActivitySectionEditor(Number(editActivitySection.dataset.activity), Number(editActivitySection.dataset.section));
    return;
  }
  const removeActivitySection = event.target.closest('.remove-activity-section');
  if (removeActivitySection) {
    const activityIndex = Number(removeActivitySection.dataset.activity);
    const sectionIndex = Number(removeActivitySection.dataset.section);
    const activity = data.activities[activityIndex];
    if (activity && activity.sections && window.confirm(translateText('Remove this activity section?'))) {
      activity.sections.splice(sectionIndex, 1);
      activity.members = activity.sections.reduce((total, section) => total + (section.participants || []).length, 0);
      saveData(); renderPage(); showToast('Activity section removed.');
    }
    return;
  }
  const editActivity = event.target.closest('.edit-activity');
  if (editActivity) { openActivityEditor(Number(editActivity.dataset.index)); return; }
  const removeActivity = event.target.closest('.remove-activity');
  if (removeActivity) {
    const index = Number(removeActivity.dataset.index);
    const activity = data.activities[index];
    if (activity && window.confirm(translateText(`Remove “${activity.title}” from class activities?`))) {
      data.activities.splice(index, 1); saveData(); renderPage(); showToast('Activity removed.');
    }
    return;
  }
  const cleaningToggle = event.target.closest('.cleaning-toggle');
  if (cleaningToggle) {
    const item = data.cleaning[Number(cleaningToggle.dataset.index)];
    item.done = !item.done; saveData(); renderPage(); showToast(`${item.title} marked ${item.done ? 'complete' : 'upcoming'}.`); return;
  }
  const cleaningPerson = event.target.closest('.cleaning-person');
  if (cleaningPerson && isAdmin()) {
    const item = data.cleaning[Number(cleaningPerson.dataset.index)];
    const name = cleaningPerson.dataset.student;
    if (!item) return;
    item.completed = Array.isArray(item.completed) ? item.completed : [];
    if (item.completed.includes(name)) item.completed = item.completed.filter(student => student !== name);
    else item.completed.push(name);
    item.done = item.team.length > 0 && item.team.every(student => item.completed.includes(student));
    saveData(); renderPage();
    showToast(`${name} ${item.completed.includes(name) ? 'хийсэнээр тэмдэглэгдлээ' : 'хийээгүйээр тэмдэглэгдлээ'}.`);
    return;
  }
  const editCleaning = event.target.closest('.edit-cleaning');
  if (editCleaning) { openCleaningEditor(Number(editCleaning.dataset.index)); return; }
  const removeCleaning = event.target.closest('.remove-cleaning');
  if (removeCleaning) {
    const index = Number(removeCleaning.dataset.index);
    if (data.cleaning[index] && window.confirm(translateText(`Remove ${data.cleaning[index].title} from the cleaning rota?`))) {
      data.cleaning.splice(index, 1); saveData(); renderPage(); showToast('Cleaning task removed.');
    }
    return;
  }
  if (event.target.closest('#add-cleaning')) { openCleaningEditor(); return; }
  if (event.target.closest('#edit-class-settings')) { openClassSettingsEditor(); return; }
  if (event.target.closest('#edit-announcement')) { openAnnouncementEditor(); return; }
  if (event.target.closest('#add-student, #manage-add-student')) { openAccountEditor('student'); return; }
  if (event.target.closest('#add-admin, #manage-add-admin')) { openAccountEditor('admin'); return; }
  const editAccount = event.target.closest('.edit-account');
  if (editAccount) { openAccountEditor(editAccount.dataset.kind, Number(editAccount.dataset.index)); return; }
  const removeAccountButton = event.target.closest('.remove-account');
  if (removeAccountButton) { removeAccount(removeAccountButton.dataset.kind, Number(removeAccountButton.dataset.index)); }
}
function handleDynamicChange(event) {
  if (event.target.id === 'attendance-filter') {
    state.attendanceFilter = event.target.value; renderPage(); return;
  }
  if (event.target.id === 'seat-columns') {
    data.settings.seatColumns = normalizeColumnCount(event.target.value);
    data.desks.forEach(desk => {
      desk.column = Math.min(desk.column, data.settings.seatColumns);
    });
    saveData(); renderPage(); showToast('Seat branches updated.'); return;
  }
  if (event.target.matches('.desk-number-input')) {
    const index = Number(event.target.dataset.deskIndex);
    const number = Number(event.target.value);
    if (!Number.isInteger(number) || number < 1) {
      window.alert(translateText('Please enter a valid desk number.'));
      renderPage();
      return;
    }
    if (data.desks.some((desk, deskIndex) => deskIndex !== index && desk.number === number)) {
      window.alert(translateText('Desk numbers must be unique.'));
      renderPage();
      return;
    }
    data.desks[index].number = number;
    saveData(); renderPage(); showToast('Desk number updated.'); return;
  }
  if (event.target.matches('.desk-column-select')) {
    const index = Number(event.target.dataset.deskIndex);
    const column = Number(event.target.value);
    if (data.desks[index] && Number.isInteger(column) && column >= 1 && column <= data.settings.seatColumns) {
      data.desks[index].column = column;
      saveData(); renderPage(); showToast('Desk branch updated.');
    }
    return;
  }
  if (event.target.matches('.desk-seat-count')) {
    updateDeskSeatCount(Number(event.target.dataset.deskIndex), Number(event.target.value));
    return;
  }
  if (event.target.id === 'attendance-date') {
    const selectedDate = event.target.value || attendanceDateToday();
    if (selectedDate > ATTENDANCE_END_DATE) {
      state.attendanceDate = ATTENDANCE_END_DATE;
      window.alert(translateText('Attendance can only be recorded through June 20, 2027.'));
    } else {
      state.attendanceDate = selectedDate;
    }
    getAttendance();
    renderPage(); return;
  }
  if (event.target.id === 'phone-date') {
    state.phoneDate = event.target.value || localDateKey();
    getPhoneStatus();
    renderPage(); return;
  }
  if (event.target.matches('.attendance-select')) {
    const name = event.target.dataset.student;
    const status = event.target.value;
    if (status && !ATTENDANCE_STATUSES.includes(status)) return;
    const attendance = getAttendance();
    const times = getAttendanceTimes();
    if (status) attendance[name] = status;
    else {
      delete attendance[name];
      delete times[name];
    }
    if (status && !times[name] && status === 'Present') times[name] = '07:45';
    if (status && !times[name] && status === 'Late') times[name] = '07:57';
    saveData(); renderPage();
    showToast(status ? `${name} marked ${status.toLowerCase()}.` : `${name} attendance cleared.`);
    return;
  }
  if (event.target.matches('.attendance-time')) {
    const name = event.target.dataset.student;
    const enteredTime = event.target.value.trim();
    const match = enteredTime.match(/^(\d{1,2}):([0-5]\d)$/);
    if (enteredTime && (!match || Number(match[1]) > 23)) {
      window.alert(translateText('Enter a valid time in 24-hour format, such as 07:45.'));
      renderPage();
      return;
    }
    const time = match ? `${String(Number(match[1])).padStart(2, '0')}:${match[2]}` : '';
    getAttendanceTimes()[name] = time;
    saveData(); renderPage();
    showToast('Attendance time saved.');
    return;
  }
  if (event.target.matches('.seat-select')) {
    const deskIndex = Number(event.target.dataset.deskIndex);
    const seatIndex = Number(event.target.dataset.seatIndex);
    const desk = data.desks[deskIndex];
    if (!desk || seatIndex < 0 || seatIndex >= desk.seats.length) return;
    const previousName = desk.seats[seatIndex];
    const nextName = event.target.value;
    const otherDesk = data.desks.find(item => item.seats.includes(nextName));
    const otherSeatIndex = otherDesk ? otherDesk.seats.indexOf(nextName) : -1;
    if (otherDesk && otherSeatIndex !== -1 && (otherDesk !== desk || otherSeatIndex !== seatIndex)) {
      otherDesk.seats[otherSeatIndex] = previousName;
    }
    desk.seats[seatIndex] = nextName;
    saveData(); renderPage();
    showToast(otherDesk && (otherDesk !== desk || otherSeatIndex !== seatIndex) ? 'Seat assignments swapped.' : `Seat ${seatIndex + 1} updated.`);
  }
}
function handleDynamicInput(event) {
  if (event.target.id !== 'phone-search') return;
  const selection = event.target.selectionStart;
  state.phoneSearch = event.target.value;
  const page = document.getElementById('page-content');
  const scroll = page.scrollTop;
  page.innerHTML = PAGES.phones.render();
  translateTree(page);
  const updated = document.getElementById('phone-search');
  updated.focus();
  updated.setSelectionRange(selection, selection);
  page.scrollTop = scroll;
}
initialize();
