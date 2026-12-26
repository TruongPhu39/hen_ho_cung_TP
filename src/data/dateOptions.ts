export type DateCategory = 'all' | 'food' | 'play' | 'chill';

export type ActivityDetailValues = Record<string, string | string[]>;

export interface DetailFieldBase {
  key: string;
  label: string;
}

export interface TextDetailField extends DetailFieldBase {
  type: 'text';
  placeholder: string;
}

export interface SingleDetailField extends DetailFieldBase {
  type: 'single';
  options: string[];
}

export interface MultiDetailField extends DetailFieldBase {
  type: 'multi';
  options: string[];
}

export type DetailField = TextDetailField | SingleDetailField | MultiDetailField;

export interface DateActivity {
  id:
    | 'cafe'
    | 'cinema'
    | 'stroll'
    | 'picnic'
    | 'hotpot'
    | 'photobooth'
    | 'bookstore'
    | 'arcade';
  category: Exclude<DateCategory, 'all'>;
  title: string;
  subtitle: string;
  detail: string;
  image: string;
  imageScaleClass: string;
  placeHint: string;
  detailFields: DetailField[];
}

export interface InviteConfig {
  sender: string;
  recipient: string;
  note: string;
}

export interface ExtraStopPlan {
  activityId: DateActivity['id'];
  timeValue: string;
  timeLabel: string;
  details: ActivityDetailValues;
}

export interface SavedDatePlan {
  activityId: DateActivity['id'];
  dateIso: string;
  dateLabel: string;
  timeId?: string;
  timeLabel: string;
  timeValue: string;
  allowLate?: 'yes' | 'no';
  customPlace?: string;
  details?: ActivityDetailValues;
  secondStop?: ExtraStopPlan;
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

export const DATE_CATEGORIES: { id: DateCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'food', label: 'Ăn uống' },
  { id: 'play', label: 'Đi chơi' },
  { id: 'chill', label: 'Chill nhẹ' },
];

export const DATE_ACTIVITIES: DateActivity[] = [
  {
    id: 'cinema',
    category: 'play',
    title: 'Xem phim tối',
    subtitle: 'Bắp rang bơ & ghế đôi',
    detail: 'Em chọn phim em thích, còn bắp nước với nắm tay ấm áp cứ để anh lo.',
    image: '/src/assets/images/date_cinema_1798170940735.jpg',
    imageScaleClass: 'scale-[1.12]',
    placeHint: 'Rạp chiếu phim yêu thích',
    detailFields: [
      {
        key: 'movie',
        type: 'text',
        label: 'Xem phim gì nè?',
        placeholder: 'Ví dụ: Phim hoạt hình, hài, tình cảm...',
      },
      {
        key: 'place',
        type: 'text',
        label: 'Xem ở rạp nào?',
        placeholder: 'Ví dụ: CGV, Lotte, Galaxy, Beta...',
      },
      {
        key: 'snacks',
        type: 'multi',
        label: 'Ăn bắp / nước gì không?',
        options: ['Bắp ngọt', 'Bắp phô mai', 'Bắp caramel', 'Nước ngọt', 'Không ăn'],
      },
      {
        key: 'seat',
        type: 'single',
        label: 'Chọn loại ghế',
        options: ['Ghế đôi', 'Ghế giữa đẹp', 'Sao cũng được'],
      },
    ],
  },
  {
    id: 'cafe',
    category: 'food',
    title: 'Café & bánh ngọt',
    subtitle: 'Trà sữa, bánh kem dâu',
    detail: 'Ngồi góc cửa sổ nắng ấm, chụp ảnh xinh và kể chuyện linh tinh cả buổi.',
    image: '/src/assets/images/date_cafe_1798170939923.jpg',
    imageScaleClass: 'scale-[1.12]',
    placeHint: 'Quán café xinh gần chỗ em',
    detailFields: [
      {
        key: 'place',
        type: 'text',
        label: 'Muốn ghé quán nào?',
        placeholder: 'Tên quán hoặc khu vực em thích...',
      },
      {
        key: 'orders',
        type: 'multi',
        label: 'Em muốn gọi món gì?',
        options: ['Trà sữa', 'Cà phê sữa', 'Trà trái cây', 'Bánh kem dâu', 'Bánh sừng bò'],
      },
      {
        key: 'spot',
        type: 'single',
        label: 'Góc ngồi yêu thích',
        options: ['Gần cửa sổ', 'Ngoài ban công', 'Trong phòng lạnh'],
      },
    ],
  },
  {
    id: 'hotpot',
    category: 'food',
    title: 'Ăn lẩu & nướng',
    subtitle: 'Ấm áp & no nê cùng nhau',
    detail: 'Một bữa tối nóng hổi, anh lo gắp đồ ăn chín và pha nước chấm đúng vị em thích.',
    image: '/src/assets/images/date_hotpot_1798290962366.jpg',
    imageScaleClass: 'scale-[1.08]',
    placeHint: 'Quán lẩu / nướng ấm cúng',
    detailFields: [
      {
        key: 'place',
        type: 'text',
        label: 'Ăn ở quán nào?',
        placeholder: 'Ví dụ: Haidilao, Kichi, Gogi, quán quen...',
      },
      {
        key: 'style',
        type: 'single',
        label: 'Em thích ăn kiểu gì?',
        options: ['Lẩu nóng', 'Thịt nướng', 'Cả hai (Buffet)'],
      },
      {
        key: 'spicy',
        type: 'single',
        label: 'Mức độ cay',
        options: ['Không cay', 'Cay nhẹ', 'Cay vừa'],
      },
    ],
  },
  {
    id: 'photobooth',
    category: 'play',
    title: 'Chụp photobooth',
    subtitle: 'Cài tai thỏ & rinh ảnh in',
    detail: 'Đeo băng đô dễ thương, tạo đủ kiểu nhí nhố rồi giữ mỗi đứa một tấm kỷ niệm.',
    image: '/src/assets/images/date_photobooth_1798290962364.jpg',
    imageScaleClass: 'scale-[1.1]',
    placeHint: 'Tiệm photobooth màu hồng',
    detailFields: [
      {
        key: 'place',
        type: 'text',
        label: 'Chụp ở tiệm nào?',
        placeholder: 'Ví dụ: Photoism, Haru Film, tiệm gần nhà...',
      },
      {
        key: 'layout',
        type: 'single',
        label: 'Chọn kiểu khung ảnh',
        options: ['4 ô dọc', '6 ô vui nhộn', 'Khổ ảnh lớn'],
      },
      {
        key: 'props',
        type: 'multi',
        label: 'Đeo phụ kiện gì?',
        options: ['Tai thỏ', 'Kính râm', 'Nón dễ thương', 'Không cần'],
      },
    ],
  },
  {
    id: 'arcade',
    category: 'play',
    title: 'Gắp thú & chơi game',
    subtitle: 'Rinh gấu bông dễ thương',
    detail: 'Thi nhau chơi game, còn nhiệm vụ gắp một bé thỏ bông xinh mang về để anh thử sức.',
    image: '/src/assets/images/date_arcade_1798290964269.jpg',
    imageScaleClass: 'scale-[1.04]',
    placeHint: 'Khu vui chơi & máy gắp thú',
    detailFields: [
      {
        key: 'place',
        type: 'text',
        label: 'Khu vui chơi nào?',
        placeholder: 'Ví dụ: Timezone, Aeon, Vincom...',
      },
      {
        key: 'games',
        type: 'multi',
        label: 'Muốn chơi trò nào?',
        options: ['Gắp thú bông', 'Đua xe', 'Bắn bóng rổ', 'Trò nhảy nhạc'],
      },
      {
        key: 'prize',
        type: 'single',
        label: 'Thích anh gắp gì?',
        options: ['Thỏ bông', 'Gấu bông', 'Móc khóa xinh'],
      },
    ],
  },
  {
    id: 'bookstore',
    category: 'chill',
    title: 'Nhà sách & tô tượng',
    subtitle: 'Vẽ vời & góc yên tĩnh',
    detail: 'Cùng chọn một cuốn sách hay hoặc ngồi tô tượng gốm, nhâm nhi trà ấm cả buổi.',
    image: '/src/assets/images/date_bookstore_1798290963873.jpg',
    imageScaleClass: 'scale-[1.08]',
    placeHint: 'Tiệm tô tượng / nhà sách',
    detailFields: [
      {
        key: 'place',
        type: 'text',
        label: 'Ghé chỗ nào?',
        placeholder: 'Ví dụ: Fahasa, Nhã Nam, tiệm tô tượng...',
      },
      {
        key: 'mode',
        type: 'single',
        label: 'Hoạt động chính',
        options: ['Tô tượng gốm', 'Lượn nhà sách', 'Cả hai luôn'],
      },
      {
        key: 'drink',
        type: 'single',
        label: 'Gọi nước uống kèm?',
        options: ['Trà ấm', 'Trà sữa', 'Không cần'],
      },
    ],
  },
  {
    id: 'stroll',
    category: 'chill',
    title: 'Dạo phố đêm',
    subtitle: 'Đèn vàng & gió mát',
    detail: 'Nắm tay đi dạo chậm rãi dưới hàng đèn, ghé ăn vặt và chụp vài tấm hình.',
    image: '/src/assets/images/date_stroll_1798170940048.jpg',
    imageScaleClass: 'scale-[1.08]',
    placeHint: 'Con phố lộng gió buổi tối',
    detailFields: [
      {
        key: 'place',
        type: 'text',
        label: 'Dạo ở khu nào?',
        placeholder: 'Ví dụ: Phố đi bộ, ven sông, công viên...',
      },
      {
        key: 'snacks',
        type: 'multi',
        label: 'Có ghé ăn vặt không?',
        options: ['Kem', 'Cá viên chiên', 'Trà chanh', 'Bánh tráng', 'Chỉ đi dạo'],
      },
      {
        key: 'transport',
        type: 'single',
        label: 'Đi kiểu gì?',
        options: ['Xe máy dạo gió', 'Đi bộ nắm tay'],
      },
    ],
  },
  {
    id: 'picnic',
    category: 'chill',
    title: 'Picnic hoàng hôn',
    subtitle: 'Dâu tươi & bánh sừng bò',
    detail: 'Trải khăn caro hồng ngắm trời chiều dịu nhẹ, nghe nhạc và thư giãn cùng nhau.',
    image: '/src/assets/images/date_picnic_1798170940347.jpg',
    imageScaleClass: 'scale-[1.04]',
    placeHint: 'Công viên thoáng mát lúc chiều',
    detailFields: [
      {
        key: 'place',
        type: 'text',
        label: 'Công viên / bãi cỏ nào?',
        placeholder: 'Tên công viên hoặc nơi ngắm hoàng hôn...',
      },
      {
        key: 'items',
        type: 'multi',
        label: 'Chuẩn bị mang theo gì?',
        options: ['Trái cây', 'Bánh ngọt', 'Nước mát', 'Loa nghe nhạc', 'Thảm caro hồng'],
      },
      {
        key: 'photo',
        type: 'single',
        label: 'Chụp ảnh kiểu nào?',
        options: ['Ảnh tự nhiên', 'Chụp hoàng hôn', 'Tự sướng vui'],
      },
    ],
  },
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
  'Cho em chọn nhạc trên xe',
  'Ăn tráng miệng kem dâu',
  'Đi chơi về sớm chút nha',
  'Cho em một bó hoa nhỏ',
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

export function getTimePeriodLabel(timeValue: string): string {
  const [rawHour] = timeValue.split(':');
  const hour = Number.parseInt(rawHour ?? '18', 10);
  if (Number.isNaN(hour)) return 'Giờ hẹn';
  if (hour >= 5 && hour < 11) return 'Buổi sáng';
  if (hour >= 11 && hour < 14) return 'Buổi trưa';
  if (hour >= 14 && hour < 18) return 'Buổi chiều';
  if (hour >= 18 && hour < 22) return 'Buổi tối';
  return 'Tối muộn';
}

export function addHoursToTime(timeValue: string, hoursToAdd: number): string {
  const [rawH, rawM] = timeValue.split(':');
  const h = Number.parseInt(rawH ?? '18', 10);
  const m = Number.parseInt(rawM ?? '30', 10);
  const nextH = (Number.isNaN(h) ? 18 : h + hoursToAdd) % 24;
  const safeM = Number.isNaN(m) ? 30 : Math.min(Math.max(m, 0), 59);
  return `${String(nextH).padStart(2, '0')}:${String(safeM).padStart(2, '0')}`;
}

export function getActivityPlace(
  activity: DateActivity,
  details?: ActivityDetailValues,
  fallbackCustomPlace?: string
): string {
  const fromDetails = typeof details?.place === 'string' ? details.place.trim() : '';
  return fromDetails || fallbackCustomPlace?.trim() || activity.placeHint;
}

export function formatActivityDetailSummary(
  activity: DateActivity,
  details?: ActivityDetailValues
): { label: string; value: string }[] {
  if (!details) return [];
  const items: { label: string; value: string }[] = [];
  for (const field of activity.detailFields) {
    if (field.key === 'place') continue;
    const raw = details[field.key];
    if (typeof raw === 'string' && raw.trim()) {
      items.push({ label: field.label.replace(/\?$/, ''), value: raw.trim() });
    } else if (Array.isArray(raw) && raw.length > 0) {
      items.push({ label: field.label.replace(/\?$/, ''), value: raw.join(', ') });
    }
  }
  return items;
}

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
