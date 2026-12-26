import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  Clock,
} from 'lucide-react';
import {
  ActivityDetailValues,
  DATE_ACTIVITIES,
  DATE_CATEGORIES,
  DateActivity,
  DateCategory,
  HERO_IMAGES,
  InviteConfig,
  QUICK_WISHES,
  SavedDatePlan,
  getTimePeriodLabel,
  getUpcomingDays,
} from '../data/dateOptions';
import { ActivityDetailsFields } from './ActivityDetailsFields';
import { SafeImage } from './SafeImage';

interface DatePlannerProps {
  config: InviteConfig;
  initialPlan?: SavedDatePlan | null;
  onConfirm: (plan: SavedDatePlan) => void;
  onBack: () => void;
}

const HOUR_OPTIONS = Array.from({ length: 24 }, (_, i) =>
  String(i).padStart(2, '0')
);
const MINUTE_OPTIONS = Array.from({ length: 60 }, (_, i) =>
  String(i).padStart(2, '0')
);

function parseInitialTime(value?: string): { hour: string; minute: string } {
  if (value && /^\d{1,2}:\d{2}$/.test(value)) {
    const [h, m] = value.split(':');
    const hh = String(Math.min(Math.max(Number(h), 0), 23)).padStart(2, '0');
    const mm = String(Math.min(Math.max(Number(m), 0), 59)).padStart(2, '0');
    return { hour: hh, minute: mm };
  }
  return { hour: '18', minute: '30' };
}

export function DatePlanner({
  config,
  initialPlan,
  onConfirm,
  onBack,
}: DatePlannerProps) {
  const days = useMemo(() => getUpcomingDays(7), []);
  const initialTime = parseInitialTime(initialPlan?.timeValue);

  const [category, setCategory] = useState<DateCategory>('all');
  const [activityId, setActivityId] = useState<DateActivity['id']>(
    initialPlan?.activityId ?? 'cinema'
  );
  const [detailsMap, setDetailsMap] = useState<
    Partial<Record<DateActivity['id'], ActivityDetailValues>>
  >(() => {
    if (!initialPlan?.activityId) return {};
    const seed: ActivityDetailValues = { ...(initialPlan.details ?? {}) };
    if (initialPlan.customPlace && !seed.place) {
      seed.place = initialPlan.customPlace;
    }
    return { [initialPlan.activityId]: seed };
  });

  const [selectedDateIso, setSelectedDateIso] = useState<string>(
    initialPlan?.dateIso && days.some((d) => d.iso === initialPlan.dateIso)
      ? initialPlan.dateIso
      : days[1]?.iso ?? days[0].iso
  );
  const [hour, setHour] = useState<string>(initialTime.hour);
  const [minute, setMinute] = useState<string>(initialTime.minute);
  const [allowLate, setAllowLate] = useState<'yes' | 'no' | null>(
    initialPlan?.allowLate ?? null
  );
  const [wishNote, setWishNote] = useState<string>(initialPlan?.wishNote ?? '');

  const visibleActivities = useMemo(() => {
    if (category === 'all') return DATE_ACTIVITIES;
    return DATE_ACTIVITIES.filter((a) => a.category === category);
  }, [category]);

  const selectedActivity =
    DATE_ACTIVITIES.find((a) => a.id === activityId) ?? DATE_ACTIVITIES[0];
  const selectedDay = days.find((d) => d.iso === selectedDateIso) ?? days[0];
  const timeValue = `${hour}:${minute}`;
  const timePeriodLabel = getTimePeriodLabel(timeValue);
  const currentDetails = detailsMap[activityId] ?? {};

  const handleDetailsChange = (next: ActivityDetailValues) => {
    setDetailsMap((prev) => ({
      ...prev,
      [activityId]: next,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const placeValue =
      typeof currentDetails.place === 'string'
        ? currentDetails.place.trim()
        : '';

    onConfirm({
      activityId: selectedActivity.id,
      dateIso: selectedDay.iso,
      dateLabel: selectedDay.fullLabel,
      timeLabel: timePeriodLabel,
      timeValue,
      allowLate: allowLate ?? undefined,
      customPlace: placeValue || undefined,
      details: currentDetails,
      secondStop:
        initialPlan?.secondStop && initialPlan.secondStop.activityId !== selectedActivity.id
          ? initialPlan.secondStop
          : undefined,
      wishNote: wishNote.trim(),
      confirmedAt: new Date().toISOString(),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-5xl mx-auto pb-24 lg:pb-6 animate-soft-pop"
    >
      {/* Joyful Header Banner */}
      <div className="bg-white/95 rounded-[2rem] border border-[#F3D1DC] shadow-[0_14px_40px_-24px_rgba(199,78,118,0.2)] p-5 sm:p-6 mb-6 flex items-center gap-4 sm:gap-6">
        <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-2xl bg-[#FFF1F5] border border-[#F6D6E0] overflow-hidden">
          <SafeImage
            src={HERO_IMAGES.happy}
            alt="Hai chú thỏ ôm nhau hạnh phúc giữa cánh hoa đào"
            className="w-full h-full object-cover scale-[1.32]"
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs sm:text-sm font-medium text-[#B32856]">
            {config.recipient} đồng ý rồi nè · Chặng 1
          </p>
          <h1
            className="font-display-soft text-2xl sm:text-3xl font-semibold text-[#421B2A] leading-tight mt-0.5"
            style={{ textWrap: 'balance' }}
          >
            Lên lịch buổi hẹn của tụi mình
          </h1>
          <p className="text-sm text-[#7A4A5B] mt-1 hidden sm:block">
            Chọn buổi hẹn rồi điền thêm vài chi tiết nhỏ cho thật đúng ý {config.recipient} nhé.
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl text-sm font-medium text-[#8A5668] hover:text-[#421B2A] hover:bg-[#FFF0F4] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Step 1: Activity Picker + Realistic Details */}
        <section className="lg:col-span-7 bg-white/95 rounded-[2rem] border border-[#F3D1DC] shadow-[0_14px_40px_-24px_rgba(199,78,118,0.18)] p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display-soft text-xl font-semibold text-[#421B2A]">
                1. Hôm nay mình đi đâu?
              </h2>
              <p className="text-sm text-[#8A5668] mt-0.5">
                Chọn 1 buổi hẹn, bên dưới sẽ có mục chọn chi tiết nhé.
              </p>
            </div>

            <div
              className="flex items-center gap-1 p-1 rounded-xl bg-[#FFF0F4] border border-[#F6D6E0] overflow-x-auto no-scrollbar shrink-0"
              role="group"
              aria-label="Lọc gợi ý hẹn hò"
            >
              {DATE_CATEGORIES.map((cat) => {
                const active = cat.id === category;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    aria-pressed={active}
                    className={`min-h-[34px] px-3 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#B32856] shadow-xs'
                        : 'text-[#8A5668] hover:text-[#421B2A]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {visibleActivities.map((activity) => {
              const selected = activity.id === activityId;
              return (
                <button
                  key={activity.id}
                  type="button"
                  onClick={() => setActivityId(activity.id)}
                  aria-pressed={selected}
                  className={`group text-left rounded-[1.25rem] border transition-all duration-200 overflow-hidden cursor-pointer flex flex-col focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F4A6BE] ${
                    selected
                      ? 'border-[#E84B7F] bg-[#FFF2F6] shadow-[0_10px_24px_-12px_rgba(232,75,127,0.45)]'
                      : 'border-[#F3D1DC] bg-white hover:border-[#EA9BB6] hover:bg-[#FFF9FB]'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFF1F5]">
                    <SafeImage
                      src={activity.image}
                      alt={activity.title}
                      fallbackLabel={activity.title}
                      className={`w-full h-full object-cover transition-transform duration-300 ${activity.imageScaleClass} group-hover:scale-[1.14]`}
                    />
                    {selected && (
                      <span
                        className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#E84B7F] text-white flex items-center justify-center shadow-sm"
                        aria-hidden="true"
                      >
                        <Check className="w-4 h-4" strokeWidth={2.5} />
                      </span>
                    )}
                  </div>

                  <div className="p-3 sm:p-3.5 flex-1 flex flex-col">
                    <span className="font-semibold text-sm sm:text-[15px] text-[#421B2A] leading-snug">
                      {activity.title}
                    </span>
                    <span className="text-xs text-[#8A5668] mt-0.5 leading-snug">
                      {activity.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <ActivityDetailsFields
            activity={selectedActivity}
            values={currentDetails}
            onChange={handleDetailsChange}
          />
        </section>

        {/* Step 2 & 3: Date, Custom Time Picker & Sweet Note */}
        <section className="lg:col-span-5 lg:sticky lg:top-20 bg-white/95 rounded-[2rem] border border-[#F3D1DC] shadow-[0_14px_40px_-24px_rgba(199,78,118,0.18)] p-5 sm:p-6 space-y-6">
          {/* Date Scroller */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-4 h-4 text-[#E84B7F]" strokeWidth={2} />
              <h2 className="font-display-soft text-xl font-semibold text-[#421B2A]">
                2. Chọn ngày hẹn
              </h2>
            </div>

            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
              {days.map((day) => {
                const active = day.iso === selectedDateIso;
                return (
                  <button
                    key={day.iso}
                    type="button"
                    onClick={() => setSelectedDateIso(day.iso)}
                    aria-pressed={active}
                    className={`min-w-[58px] min-h-[68px] px-2.5 py-2 rounded-2xl border flex flex-col items-center justify-center transition-colors duration-150 cursor-pointer shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F4A6BE] ${
                      active
                        ? 'bg-[#E84B7F] border-[#E84B7F] text-white shadow-[0_8px_18px_-8px_rgba(232,75,127,0.55)]'
                        : 'bg-[#FFF7F9] border-[#F3D1DC] text-[#421B2A] hover:border-[#EA9BB6]'
                    }`}
                  >
                    <span
                      className={`text-[11px] font-medium ${
                        active ? 'text-white/90' : 'text-[#8A5668]'
                      }`}
                    >
                      {day.weekday}
                    </span>
                    <span className="text-lg font-bold leading-tight mt-0.5">
                      {day.dayNumber}
                    </span>
                    <span
                      className={`text-[10px] ${
                        active ? 'text-white/85' : 'text-[#9C6B7C]'
                      }`}
                    >
                      {day.monthLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Free Custom Time Picker */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-[#E84B7F]" strokeWidth={2} />
              <h2 className="font-display-soft text-xl font-semibold text-[#421B2A]">
                3. Mấy giờ anh đón?
              </h2>
            </div>

            <div className="rounded-2xl border border-[#F3D1DC] bg-[#FFF7F9] p-3.5">
              <div className="flex items-center justify-center gap-2.5">
                <div className="flex-1">
                  <label
                    htmlFor="pickup-hour"
                    className="block text-[11px] font-medium text-[#8A5668] text-center mb-1"
                  >
                    Giờ
                  </label>
                  <div className="relative">
                    <select
                      id="pickup-hour"
                      value={hour}
                      onChange={(e) => setHour(e.target.value)}
                      className="w-full min-h-[54px] appearance-none rounded-2xl border border-[#EA9BB6] bg-white px-4 pr-9 text-center text-2xl font-bold text-[#421B2A] tabular-nums cursor-pointer focus:outline-none focus:border-[#E84B7F] focus:ring-4 focus:ring-[#FCE1EA]"
                    >
                      {HOUR_OPTIONS.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="w-4 h-4 text-[#B32856] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <span
                  className="text-2xl font-bold text-[#E84B7F] pt-5 select-none"
                  aria-hidden="true"
                >
                  :
                </span>

                <div className="flex-1">
                  <label
                    htmlFor="pickup-minute"
                    className="block text-[11px] font-medium text-[#8A5668] text-center mb-1"
                  >
                    Phút
                  </label>
                  <div className="relative">
                    <select
                      id="pickup-minute"
                      value={minute}
                      onChange={(e) => setMinute(e.target.value)}
                      className="w-full min-h-[54px] appearance-none rounded-2xl border border-[#EA9BB6] bg-white px-4 pr-9 text-center text-2xl font-bold text-[#421B2A] tabular-nums cursor-pointer focus:outline-none focus:border-[#E84B7F] focus:ring-4 focus:ring-[#FCE1EA]"
                    >
                      {MINUTE_OPTIONS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="w-4 h-4 text-[#B32856] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>

              <p className="text-center text-xs text-[#8A5668] mt-3 tabular-nums">
                {timePeriodLabel} · Hẹn lúc{' '}
                <strong className="font-semibold text-[#B32856]">{timeValue}</strong>
              </p>

              {/* Playful late permission request */}
              <div className="mt-3.5 pt-3.5 border-t border-[#F3D1DC]">
                <p className="text-xs font-medium text-[#6E3E4F] text-center mb-2.5">
                  Cho {config.sender.toLowerCase()} đi trễ xíu được không?
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAllowLate('yes')}
                    aria-pressed={allowLate === 'yes'}
                    className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      allowLate === 'yes'
                        ? 'bg-[#E84B7F] border-[#E84B7F] text-white shadow-xs'
                        : 'bg-white border-[#F3D1DC] text-[#6E3E4F] hover:border-[#EA9BB6]'
                    }`}
                  >
                    Được xíu (+15p)
                  </button>
                  <button
                    type="button"
                    onClick={() => setAllowLate('no')}
                    aria-pressed={allowLate === 'no'}
                    className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      allowLate === 'no'
                        ? 'bg-[#421B2A] border-[#421B2A] text-white shadow-xs'
                        : 'bg-white border-[#F3D1DC] text-[#6E3E4F] hover:border-[#EA9BB6]'
                    }`}
                  >
                    Đúng giờ nha
                  </button>
                </div>
                {allowLate === 'yes' && (
                  <p className="text-center text-[11px] text-[#B32856] mt-2">
                    Cảm ơn {config.recipient} dễ thương nhất, anh sẽ bù trà sữa nhé.
                  </p>
                )}
                {allowLate === 'no' && (
                  <p className="text-center text-[11px] text-[#8A5668] mt-2">
                    Rõ rồi ạ, anh sẽ có mặt trước giờ hẹn luôn.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Optional Wish Note */}
          <div>
            <label
              htmlFor="wish-note"
              className="block text-sm font-semibold text-[#421B2A] mb-2"
            >
              Em có muốn dặn gì thêm không?
            </label>
            <textarea
              id="wish-note"
              value={wishNote}
              onChange={(e) => setWishNote(e.target.value.slice(0, 140))}
              rows={2}
              placeholder="Ví dụ: Em muốn ăn kem dâu trước nha..."
              className="w-full rounded-2xl border border-[#F3D1DC] bg-[#FFF9FB] px-3.5 py-2.5 text-sm text-[#421B2A] placeholder:text-[#AE8392] focus:outline-none focus:border-[#E84B7F] focus:ring-4 focus:ring-[#FCE1EA] resize-none"
            />
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {QUICK_WISHES.map((wish) => (
                <button
                  key={wish}
                  type="button"
                  onClick={() => setWishNote(wish)}
                  className="text-xs px-2.5 py-1.5 rounded-xl bg-[#FFF0F4] hover:bg-[#FCE1EA] text-[#8A5668] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {wish}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop Confirm Stop 1 Button */}
          <div className="hidden lg:block pt-2">
            <button
              type="submit"
              className="w-full min-h-[52px] px-6 py-3 rounded-2xl bg-[#E84B7F] hover:bg-[#D1386B] active:scale-[0.98] text-white font-semibold text-base shadow-[0_12px_24px_-10px_rgba(232,75,127,0.55)] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Chốt kèo đầu tiên</span>
              <ArrowRight className="w-[18px] h-[18px]" strokeWidth={2.2} />
            </button>
          </div>
        </section>
      </div>

      {/* Mobile Sticky Bottom CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-[#FFF7F9] via-[#FFF7F9]/95 to-transparent">
        <div className="max-w-lg mx-auto flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Quay lại lời mời"
            className="min-w-[48px] min-h-[48px] rounded-2xl bg-white border border-[#F3D1DC] text-[#8A5668] flex items-center justify-center shadow-sm active:scale-95 transition-transform cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            type="submit"
            className="flex-1 min-h-[48px] px-5 rounded-2xl bg-[#E84B7F] hover:bg-[#D1386B] active:scale-[0.98] text-white font-semibold text-[15px] shadow-[0_10px_22px_-8px_rgba(232,75,127,0.55)] transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap tabular-nums"
          >
            <span>Chốt kèo 1 · {timeValue}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </form>
  );
}
