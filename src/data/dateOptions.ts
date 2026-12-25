export interface DateActivity {
  id: 'cafe' | 'cinema' | 'stroll' | 'picnic';
  title: string;
  subtitle: string;
  detail: string;
  image: string;
  imageScaleClass: string;
  placeHint: string;
}

export interface TimeSlot {
  id: string;
  time: string;
  label: string;
}

export interface InviteConfig {
  sender: string;
  recipient: string;
  note: string;
}

export interface SavedDatePlan {
  activityId: DateActivity['id'];
  dateIso: string;
  dateLabel: string;
  timeId: string;
  timeLabel: string;
  timeValue: string;
  wishNote: string;
  confirmedAt: string;
}

export interface UpcomingDay {
  iso: string;
  weekday: string;
  dayNumber: string;
  monthLabel: string;
  fullLabel: string;
}

export const HERO_IMAGES = {
  invite: '/src/assets/images/hero_bunny_invite_1798170939407.jpg',
  happy: '/src/assets/images/hero_bunny_happy_1798170935937.jpg',
};

export const DATE_ACTIVITIES: DateActivity[] = [
  {
    id: 'cafe',
    title: 'Café & bánh ngọt',
    subtitle: 'Trà sữa, bánh kem dâu',
    detail: 'Ngồi góc cửa sổ nắng ấm, chụp ảnh xinh và kể chuyện linh tinh cả buổi.',
    image: '/src/assets/images/date_cafe_1798170939923.jpg',
    imageScaleClass: 'scale-[1.12]',
    placeHint: 'Quán café xinh gần chỗ em',
  },
  {
    id: 'cinema',
    title: 'Xem phim tối',
    subtitle: 'Bắp rang bơ & ghế đôi',
    detail: 'Em chọn phim em thích, còn bắp nước với nắm tay ấm áp cứ để anh lo.',
    image: '/src/assets/images/date_cinema_1798170940735.jpg',
    imageScaleClass: 'scale-[1.12]',
    placeHint: 'Rạp chiếu phim yêu thích',
  },
  {
    id: 'stroll',
    title: 'Dạo phố đêm',
    subtitle: 'Đèn vàng & gió mát',
    detail: 'Nắm tay đi dạo chậm rãi dưới hàng đèn, ghé ăn vặt và chụp vài tấm hình.',
    image: '/src/assets/images/date_stroll_1798170940048.jpg',
    imageScaleClass: 'scale-[1.08]',
    placeHint: 'Con phố lộng gió buổi tối',
  },
  {
    id: 'picnic',
    title: 'Picnic hoàng hôn',
    subtitle: 'Dâu tươi & bánh sừng bò',
    detail: 'Trải khăn caro hồng ngắm trời chiều dịu nhẹ, nghe nhạc và thư giãn cùng nhau.',
    image: '/src/assets/images/date_picnic_1798170940347.jpg',
    imageScaleClass: 'scale-[1.04]',
    placeHint: 'Công viên thoáng mát lúc chiều',
  },
];

export const TIME_SLOTS: TimeSlot[] = [
  { id: 'morning', time: '09:30', label: 'Sáng nhẹ nhàng' },
  { id: 'afternoon', time: '15:00', label: 'Chiều nắng êm' },
  { id: 'evening', time: '18:30', label: 'Tối hẹn hò' },
  { id: 'late', time: '20:00', label: 'Tối dạo gió' },
];

export const DODGE_MESSAGES: string[] = [
  'Ơ kìa, sao em lại né nút này thế?',
  'Nút Không đang chạy trốn mất tiêu rồi nè!',
  'Đừng đuổi nữa mà, bấm nút Có cho nhanh nha.',
  'Anh hứa bao trà sữa full topping luôn đó!',
  'Năn nỉ em đó, một buổi đi chơi thôi mà.',
  'Hết chỗ trốn rồi, chỉ còn nút Có đợi em thôi.',
  'Em bấm hụt hoài là anh xem như đồng ý nhé!',
];

export const NO_BUTTON_LABELS: string[] = [
  'Không',
  'Không đâu',
  'Khoan đã',
  'Suýt trúng',
  'Né nè',
  'Đố bắt được',
  'Chịu thua đi',
];

export const QUICK_WISHES: string[] = [
  'Đón em đúng giờ nha',
  'Thèm trà sữa lắm luôn',
  'Mặc đồ đôi với em',
  'Chụp thật nhiều ảnh xinh',
];

export const DEFAULT_INVITE_CONFIG: InviteConfig = {
  sender: 'Anh',
  recipient: 'Kim Chi',
  note: 'Anh hứa sẽ đón Kim Chi đúng giờ, mua món em thích nhất và lắng nghe em kể hết mọi chuyện.',
};

const WEEKDAY_SHORT = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const WEEKDAY_FULL = [
  'Chủ nhật',
  'Thứ hai',
  'Thứ ba',
  'Thứ tư',
  'Thứ năm',
  'Thứ sáu',
  'Thứ bảy',
];

export function getUpcomingDays(count = 7): UpcomingDay[] {
  const days: UpcomingDay[] = [];
  const base = new Date();
  for (let i = 0; i < count; i += 1) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const weekday = i === 0 ? 'Nay' : i === 1 ? 'Mai' : WEEKDAY_SHORT[d.getDay()];
    const fullPrefix =
      i === 0 ? 'Hôm nay' : i === 1 ? 'Ngày mai' : WEEKDAY_FULL[d.getDay()];
    days.push({
      iso: `${yyyy}-${mm}-${dd}`,
      weekday,
      dayNumber: dd,
      monthLabel: `Th${d.getMonth() + 1}`,
      fullLabel: `${fullPrefix}, ${dd}/${mm}`,
    });
  }
  return days;
}

export function readInviteFromUrl(): InviteConfig {
  if (typeof window === 'undefined') {
    return DEFAULT_INVITE_CONFIG;
  }
  const params = new URLSearchParams(window.location.search);
  const from = params.get('from')?.trim();
  const to = params.get('to')?.trim();
  const msg = params.get('msg')?.trim();
  return {
    sender: from ? from.slice(0, 32) : DEFAULT_INVITE_CONFIG.sender,
    recipient: to ? to.slice(0, 32) : DEFAULT_INVITE_CONFIG.recipient,
    note: msg ? msg.slice(0, 180) : DEFAULT_INVITE_CONFIG.note,
  };
}

export function buildShareUrl(config: InviteConfig): string {
  if (typeof window === 'undefined') {
    return '';
  }
  const url = new URL(window.location.origin + window.location.pathname);
  if (config.sender && config.sender !== DEFAULT_INVITE_CONFIG.sender) {
    url.searchParams.set('from', config.sender.trim());
  }
  if (config.recipient && config.recipient !== DEFAULT_INVITE_CONFIG.recipient) {
    url.searchParams.set('to', config.recipient.trim());
  }
  if (config.note && config.note !== DEFAULT_INVITE_CONFIG.note) {
    url.searchParams.set('msg', config.note.trim());
  }
  return url.toString();
}
