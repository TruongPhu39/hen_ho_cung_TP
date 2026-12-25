import { useMemo, useState } from 'react';
import { ArrowLeft, Calendar, Check, Clock, Heart } from 'lucide-react';
import {
  DATE_ACTIVITIES,
  DateActivity,
  HERO_IMAGES,
  InviteConfig,
  QUICK_WISHES,
  SavedDatePlan,
  TIME_SLOTS,
  getUpcomingDays,
} from '../data/dateOptions';
import { SafeImage } from './SafeImage';

interface DatePlannerProps {
  config: InviteConfig;
  initialPlan?: SavedDatePlan | null;
  onConfirm: (plan: SavedDatePlan) => void;
  onBack: () => void;
}

export function DatePlanner({
  config,
  initialPlan,
  onConfirm,
  onBack,
}: DatePlannerProps) {
  const days = useMemo(() => getUpcomingDays(7), []);

  const [activityId, setActivityId] = useState<DateActivity['id']>(
    initialPlan?.activityId ?? 'cafe'
  );
  const [selectedDateIso, setSelectedDateIso] = useState<string>(
    initialPlan?.dateIso && days.some((d) => d.iso === initialPlan.dateIso)
      ? initialPlan.dateIso
      : days[1]?.iso ?? days[0].iso
  );
  const [timeId, setTimeId] = useState<string>(
    initialPlan?.timeId ?? 'evening'
  );
  const [wishNote, setWishNote] = useState<string>(initialPlan?.wishNote ?? '');

  const selectedActivity =
    DATE_ACTIVITIES.find((a) => a.id === activityId) ?? DATE_ACTIVITIES[0];
  const selectedDay = days.find((d) => d.iso === selectedDateIso) ?? days[0];
  const selectedTime =
    TIME_SLOTS.find((t) => t.id === timeId) ?? TIME_SLOTS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm({
      activityId: selectedActivity.id,
      dateIso: selectedDay.iso,
      dateLabel: selectedDay.fullLabel,
      timeId: selectedTime.id,
      timeLabel: selectedTime.label,
      timeValue: selectedTime.time,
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
            {config.recipient} đồng ý rồi nè
          </p>
          <h1
            className="font-display-soft text-2xl sm:text-3xl font-semibold text-[#421B2A] leading-tight mt-0.5"
            style={{ textWrap: 'balance' }}
          >
            Lên lịch buổi hẹn của tụi mình
          </h1>
          <p className="text-sm text-[#7A4A5B] mt-1 hidden sm:block">
            Chọn nơi {config.recipient} muốn đến và giờ rảnh, mọi thứ còn lại để {config.sender.toLowerCase()} chuẩn bị nhé.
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
        {/* Step 1: Activity Picker */}
        <section className="lg:col-span-7 bg-white/95 rounded-[2rem] border border-[#F3D1DC] shadow-[0_14px_40px_-24px_rgba(199,78,118,0.18)] p-5 sm:p-6">
          <div className="mb-4">
            <h2 className="font-display-soft text-xl font-semibold text-[#421B2A]">
              1. Hôm nay mình đi đâu?
            </h2>
            <p className="text-sm text-[#8A5668] mt-0.5">
              Chạm chọn một buổi hẹn khiến em thấy thích nhất.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {DATE_ACTIVITIES.map((activity) => {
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
                      className={`w-full h-full object-cover transition-transform duration-300 ${activity.imageScaleClass} group-hover:scale-[1.15]`}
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

          <p className="mt-4 pt-3.5 border-t border-[#F7E0E7] text-sm text-[#7A4A5B] leading-relaxed">
            {selectedActivity.detail}
          </p>
        </section>

        {/* Step 2: Date, Time & Sweet Note */}
        <section className="lg:col-span-5 bg-white/95 rounded-[2rem] border border-[#F3D1DC] shadow-[0_14px_40px_-24px_rgba(199,78,118,0.18)] p-5 sm:p-6 space-y-6">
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

          {/* Time Slots */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-[#E84B7F]" strokeWidth={2} />
              <h2 className="font-display-soft text-xl font-semibold text-[#421B2A]">
                3. Mấy giờ anh đón?
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {TIME_SLOTS.map((slot) => {
                const active = slot.id === timeId;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => setTimeId(slot.id)}
                    aria-pressed={active}
                    className={`min-h-[54px] px-3.5 py-2.5 rounded-2xl border text-left transition-colors duration-150 cursor-pointer flex flex-col justify-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F4A6BE] ${
                      active
                        ? 'bg-[#FFF0F4] border-[#E84B7F] text-[#B32856]'
                        : 'bg-[#FFF9FB] border-[#F3D1DC] text-[#421B2A] hover:border-[#EA9BB6]'
                    }`}
                  >
                    <span className="text-[15px] font-semibold tabular-nums leading-tight">
                      {slot.time}
                    </span>
                    <span className="text-xs text-[#8A5668] leading-tight mt-0.5">
                      {slot.label}
                    </span>
                  </button>
                );
              })}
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

          {/* Desktop Confirm Button */}
          <div className="hidden lg:block pt-2">
            <button
              type="submit"
              className="w-full min-h-[52px] px-6 py-3 rounded-2xl bg-[#E84B7F] hover:bg-[#D1386B] active:scale-[0.98] text-white font-semibold text-base shadow-[0_12px_24px_-10px_rgba(232,75,127,0.55)] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Heart className="w-[18px] h-[18px] fill-white" strokeWidth={1.8} />
              <span>Chốt vé hẹn hò</span>
            </button>
          </div>
        </section>
      </div>

      {/* Mobile Sticky Bottom CTA (compact < 15% viewport height) */}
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
            className="flex-1 min-h-[48px] px-5 rounded-2xl bg-[#E84B7F] hover:bg-[#D1386B] active:scale-[0.98] text-white font-semibold text-[15px] shadow-[0_10px_22px_-8px_rgba(232,75,127,0.55)] transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Heart className="w-4 h-4 fill-white" strokeWidth={1.8} />
            <span>Chốt vé · {selectedDay.weekday} {selectedTime.time}</span>
          </button>
        </div>
      </div>
    </form>
  );
}
