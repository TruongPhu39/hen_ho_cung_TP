import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Clock,
  Heart,
  Plus,
} from 'lucide-react';
import {
  ActivityDetailValues,
  DATE_ACTIVITIES,
  DateActivity,
  ExtraStopPlan,
  InviteConfig,
  SavedDatePlan,
  addHoursToTime,
  formatActivityDetailSummary,
  getActivityPlace,
  getTimePeriodLabel,
} from '../data/dateOptions';
import { ActivityDetailsFields } from './ActivityDetailsFields';
import { SafeImage } from './SafeImage';

interface ExtraStopStepProps {
  config: InviteConfig;
  firstPlan: SavedDatePlan;
  onFinishSingle: () => void;
  onFinishWithExtra: (secondStop: ExtraStopPlan) => void;
  onBack: () => void;
}

const HOUR_OPTIONS = Array.from({ length: 24 }, (_, i) =>
  String(i).padStart(2, '0')
);
const MINUTE_OPTIONS = Array.from({ length: 60 }, (_, i) =>
  String(i).padStart(2, '0')
);

export function ExtraStopStep({
  config,
  firstPlan,
  onFinishSingle,
  onFinishWithExtra,
  onBack,
}: ExtraStopStepProps) {
  const firstActivity =
    DATE_ACTIVITIES.find((a) => a.id === firstPlan.activityId) ??
    DATE_ACTIVITIES[0];
  const firstPlace = getActivityPlace(
    firstActivity,
    firstPlan.details,
    firstPlan.customPlace
  );
  const firstSummary = formatActivityDetailSummary(
    firstActivity,
    firstPlan.details
  );

  const remainingActivities = useMemo(
    () => DATE_ACTIVITIES.filter((a) => a.id !== firstPlan.activityId),
    [firstPlan.activityId]
  );

  const [wantExtra, setWantExtra] = useState<boolean>(
    Boolean(firstPlan.secondStop)
  );
  const [extraActivityId, setExtraActivityId] = useState<DateActivity['id']>(
    firstPlan.secondStop?.activityId ?? remainingActivities[0].id
  );
  const [detailsMap, setDetailsMap] = useState<
    Partial<Record<DateActivity['id'], ActivityDetailValues>>
  >(() =>
    firstPlan.secondStop
      ? { [firstPlan.secondStop.activityId]: firstPlan.secondStop.details }
      : {}
  );

  const suggestedTime =
    firstPlan.secondStop?.timeValue ?? addHoursToTime(firstPlan.timeValue, 2);
  const [initH, initM] = suggestedTime.split(':');
  const [hour, setHour] = useState<string>(initH ?? '20');
  const [minute, setMinute] = useState<string>(initM ?? '30');

  const selectedExtra =
    remainingActivities.find((a) => a.id === extraActivityId) ??
    remainingActivities[0];
  const timeValue = `${hour}:${minute}`;
  const timePeriodLabel = getTimePeriodLabel(timeValue);
  const currentDetails = detailsMap[extraActivityId] ?? {};

  const handleConfirmExtra = (e: React.FormEvent) => {
    e.preventDefault();
    onFinishWithExtra({
      activityId: selectedExtra.id,
      timeValue,
      timeLabel: timePeriodLabel,
      details: currentDetails,
    });
  };

  return (
    <section className="w-full max-w-4xl mx-auto animate-soft-pop pb-6">
      {/* Recap of Stop 1 */}
      <div className="bg-white/95 rounded-[2rem] border border-[#F3D1DC] shadow-[0_14px_40px_-24px_rgba(199,78,118,0.2)] p-5 sm:p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-full sm:w-28 aspect-[4/3] rounded-2xl overflow-hidden bg-[#FFF1F5] border border-[#F6D6E0] shrink-0">
            <SafeImage
              src={firstActivity.image}
              alt={firstActivity.title}
              className={`w-full h-full object-cover ${firstActivity.imageScaleClass}`}
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-[#B32856]">
              Đã chốt chặng 1 · {firstPlan.dateLabel} ·{' '}
              <span className="tabular-nums">{firstPlan.timeValue}</span>
            </p>
            <h2 className="font-display-soft text-2xl font-semibold text-[#421B2A] mt-0.5">
              {firstActivity.title}
            </h2>
            <p className="text-sm text-[#7A4A5B] mt-0.5">{firstPlace}</p>
            {firstSummary.length > 0 && (
              <p className="text-xs text-[#8A5668] mt-1.5 leading-relaxed">
                {firstSummary.map((item) => `${item.label}: ${item.value}`).join(' · ')}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 rounded-xl text-sm font-medium text-[#8A5668] hover:text-[#421B2A] hover:bg-[#FFF0F4] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Sửa chặng 1</span>
          </button>
        </div>
      </div>

      {/* Question Card: Want to go somewhere else after Stop 1? */}
      <div className="bg-white/95 rounded-[2rem] border border-[#F3D1DC] shadow-[0_18px_46px_-24px_rgba(199,78,118,0.22)] p-6 sm:p-8">
        <div className="text-center max-w-xl mx-auto">
          <h1
            className="font-display-soft text-2xl sm:text-3xl font-semibold text-[#421B2A]"
            style={{ textWrap: 'balance' }}
          >
            Xong kèo 1 rồi, {config.recipient} có muốn đi chơi thêm tăng 2 không?
          </h1>
          <p className="text-sm text-[#8A5668] mt-2">
            Nếu thấy nhiêu đó đủ vui rồi thì chốt vé luôn cũng được, không thì tụi mình đi thêm một chỗ nữa nhé.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setWantExtra(true)}
              aria-pressed={wantExtra}
              className={`min-h-[50px] px-6 py-2.5 rounded-2xl border font-semibold text-sm sm:text-[15px] flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                wantExtra
                  ? 'bg-[#E84B7F] border-[#E84B7F] text-white shadow-[0_10px_22px_-10px_rgba(232,75,127,0.55)]'
                  : 'bg-[#FFF0F4] border-[#EA9BB6] text-[#B32856] hover:bg-[#FCE1EA]'
              }`}
            >
              <Plus className="w-4 h-4" strokeWidth={2.4} />
              <span>Có, đi chơi thêm nữa!</span>
            </button>

            <button
              type="button"
              onClick={onFinishSingle}
              className="min-h-[50px] px-6 py-2.5 rounded-2xl bg-white hover:bg-[#FFF7F9] border border-[#F3D1DC] text-[#6E3E4F] font-semibold text-sm sm:text-[15px] flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Heart className="w-4 h-4 text-[#E84B7F] fill-[#FCE1EA]" />
              <span>Không, nhiêu đó đủ rồi</span>
            </button>
          </div>
        </div>

        {/* Expanded Stop 2 Picker */}
        {wantExtra && (
          <form
            onSubmit={handleConfirmExtra}
            className="mt-8 pt-7 border-t border-[#F7E0E7] space-y-6 animate-soft-pop"
          >
            <div>
              <h3 className="font-display-soft text-xl font-semibold text-[#421B2A]">
                Chọn địa điểm tăng 2
              </h3>
              <p className="text-xs text-[#8A5668] mt-0.5">
                Mấy gợi ý khác với chặng 1 để buổi hẹn thêm trọn vẹn nè.
              </p>

              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {remainingActivities.map((activity) => {
                  const selected = activity.id === extraActivityId;
                  return (
                    <button
                      key={activity.id}
                      type="button"
                      onClick={() => setExtraActivityId(activity.id)}
                      aria-pressed={selected}
                      className={`group text-left rounded-[1.15rem] border overflow-hidden transition-all cursor-pointer flex flex-col ${
                        selected
                          ? 'border-[#E84B7F] bg-[#FFF2F6] shadow-[0_8px_20px_-10px_rgba(232,75,127,0.45)]'
                          : 'border-[#F3D1DC] bg-white hover:border-[#EA9BB6]'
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
                            className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#E84B7F] text-white flex items-center justify-center shadow-sm"
                            aria-hidden="true"
                          >
                            <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                          </span>
                        )}
                      </div>
                      <div className="p-2.5">
                        <span className="block font-semibold text-xs sm:text-sm text-[#421B2A] leading-snug">
                          {activity.title}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stop 2 Custom Start Time */}
            <div className="rounded-2xl border border-[#F3D1DC] bg-[#FFF7F9] p-4 max-w-sm">
              <div className="flex items-center gap-2 mb-2.5">
                <Clock className="w-4 h-4 text-[#E84B7F]" strokeWidth={2} />
                <span className="text-sm font-semibold text-[#421B2A]">
                  Bắt đầu tăng 2 lúc mấy giờ?
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="relative flex-1">
                  <select
                    aria-label="Giờ bắt đầu tăng 2"
                    value={hour}
                    onChange={(e) => setHour(e.target.value)}
                    className="w-full min-h-[48px] appearance-none rounded-xl border border-[#EA9BB6] bg-white px-3 pr-8 text-center text-xl font-bold text-[#421B2A] tabular-nums cursor-pointer focus:outline-none focus:border-[#E84B7F] focus:ring-4 focus:ring-[#FCE1EA]"
                  >
                    {HOUR_OPTIONS.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-[#B32856] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                </div>
                <span className="text-xl font-bold text-[#E84B7F]" aria-hidden="true">
                  :
                </span>
                <div className="relative flex-1">
                  <select
                    aria-label="Phút bắt đầu tăng 2"
                    value={minute}
                    onChange={(e) => setMinute(e.target.value)}
                    className="w-full min-h-[48px] appearance-none rounded-xl border border-[#EA9BB6] bg-white px-3 pr-8 text-center text-xl font-bold text-[#421B2A] tabular-nums cursor-pointer focus:outline-none focus:border-[#E84B7F] focus:ring-4 focus:ring-[#FCE1EA]"
                  >
                    {MINUTE_OPTIONS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-[#B32856] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <p className="text-xs text-[#8A5668] mt-2 tabular-nums">
                {timePeriodLabel} · Hẹn tăng 2 lúc <strong className="font-semibold text-[#B32856]">{timeValue}</strong>
              </p>
            </div>

            {/* Realistic details for Stop 2 */}
            <ActivityDetailsFields
              activity={selectedExtra}
              values={currentDetails}
              onChange={(next) =>
                setDetailsMap((prev) => ({ ...prev, [extraActivityId]: next }))
              }
              heading={`Chi tiết tăng 2: ${selectedExtra.title}`}
            />

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <button
                type="submit"
                className="flex-1 min-h-[52px] px-6 py-3 rounded-2xl bg-[#E84B7F] hover:bg-[#D1386B] active:scale-[0.98] text-white font-semibold text-base shadow-[0_12px_24px_-10px_rgba(232,75,127,0.55)] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Heart className="w-[18px] h-[18px] fill-white" strokeWidth={1.8} />
                <span>Chốt vé hẹn hò (2 chặng)</span>
              </button>
              <button
                type="button"
                onClick={onFinishSingle}
                className="sm:w-auto min-h-[52px] px-5 py-3 rounded-2xl bg-[#FFF0F4] hover:bg-[#FCE1EA] text-[#8A5668] font-medium text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                Thôi, đi 1 chặng
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
