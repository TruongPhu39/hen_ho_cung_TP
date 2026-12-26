import { useState } from 'react';
import {
  Calendar,
  Check,
  Clock,
  Copy,
  Edit3,
  Heart,
  MapPin,
  RotateCcw,
  Share2,
} from 'lucide-react';
import {
  DATE_ACTIVITIES,
  HERO_IMAGES,
  InviteConfig,
  SavedDatePlan,
  formatActivityDetailSummary,
  getActivityPlace,
} from '../data/dateOptions';
import { SafeImage } from './SafeImage';

interface DateTicketProps {
  config: InviteConfig;
  plan: SavedDatePlan;
  onEditPlan: () => void;
  onReplayInvite: () => void;
}

export function DateTicket({
  config,
  plan,
  onEditPlan,
  onReplayInvite,
}: DateTicketProps) {
  const [copied, setCopied] = useState(false);

  const activity =
    DATE_ACTIVITIES.find((a) => a.id === plan.activityId) ?? DATE_ACTIVITIES[0];
  const finalPlace = getActivityPlace(activity, plan.details, plan.customPlace);
  const firstDetails = formatActivityDetailSummary(activity, plan.details);

  const secondActivity = plan.secondStop
    ? DATE_ACTIVITIES.find((a) => a.id === plan.secondStop?.activityId)
    : undefined;
  const secondPlace =
    secondActivity && plan.secondStop
      ? getActivityPlace(secondActivity, plan.secondStop.details)
      : '';
  const secondDetails =
    secondActivity && plan.secondStop
      ? formatActivityDetailSummary(secondActivity, plan.secondStop.details)
      : [];

  const lateNote =
    plan.allowLate === 'yes'
      ? 'Cho đi trễ xíu (+15p)'
      : plan.allowLate === 'no'
      ? 'Nhớ tới đúng giờ nha'
      : null;

  const shareLines: string[] = [
    `Em đồng ý đi chơi với ${config.sender} rồi nè!`,
    `Ngày hẹn: ${plan.dateLabel}`,
    '',
    `Chặng 1 (${plan.timeValue} · ${plan.timeLabel}): ${activity.title}`,
    `Địa điểm: ${finalPlace}`,
    ...firstDetails.map((d) => `- ${d.label}: ${d.value}`),
  ];

  if (lateNote) {
    shareLines.push(`Lưu ý: ${lateNote}`);
  }

  if (secondActivity && plan.secondStop) {
    shareLines.push(
      '',
      `Chặng 2 (${plan.secondStop.timeValue} · ${plan.secondStop.timeLabel}): ${secondActivity.title}`,
      `Địa điểm: ${secondPlace}`,
      ...secondDetails.map((d) => `- ${d.label}: ${d.value}`)
    );
  }

  if (plan.wishNote) {
    shareLines.push('', `Lời nhắn: ${plan.wishNote}`);
  }

  const shareMessage = shareLines.join('\n');

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(shareMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareMessage;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Vé hẹn hò của tụi mình',
          text: shareMessage,
        });
        return;
      } catch {
        // User cancelled or share failed; fall back to copying.
      }
    }
    await copySummary();
  };

  return (
    <section className="w-full max-w-4xl mx-auto animate-soft-pop">
      <div className="text-center mb-6">
        <p className="text-sm font-medium text-[#B32856]">
          Hẹn gặp nhau sớm nhé · {config.sender} &amp; {config.recipient}
        </p>
        <h1
          className="font-display-soft text-3xl sm:text-4xl font-semibold text-[#421B2A] mt-1"
          style={{ textWrap: 'balance' }}
        >
          Vé hẹn hò đã được chốt rồi!
        </h1>
      </div>

      {/* Keepsake Perforated Ticket */}
      <article className="relative bg-white rounded-[2rem] border border-[#F3D1DC] shadow-[0_24px_60px_-28px_rgba(199,78,118,0.28)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left Visual Side */}
        <div className="md:col-span-5 bg-[#FFF1F5] p-6 sm:p-7 flex flex-col justify-between gap-5 relative">
          <div className="space-y-3">
            <div className="aspect-[4/3] w-full rounded-[1.25rem] overflow-hidden border border-[#F6D6E0] bg-white shadow-sm">
              <SafeImage
                src={activity.image}
                alt={activity.title}
                fallbackLabel={activity.title}
                className={`w-full h-full object-cover ${activity.imageScaleClass}`}
              />
            </div>

            {secondActivity && (
              <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/80 border border-[#F6D6E0]">
                <div className="w-16 h-12 rounded-xl overflow-hidden bg-[#FFF1F5] shrink-0">
                  <SafeImage
                    src={secondActivity.image}
                    alt={secondActivity.title}
                    className={`w-full h-full object-cover ${secondActivity.imageScaleClass}`}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#B32856]">
                    Tăng 2 · <span className="tabular-nums">{plan.secondStop?.timeValue}</span>
                  </p>
                  <p className="text-sm font-semibold text-[#421B2A] truncate">
                    {secondActivity.title}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl overflow-hidden border border-[#F4C6D5] bg-white shrink-0">
              <SafeImage
                src={HERO_IMAGES.happy}
                alt="Hai chú thỏ ôm nhau"
                className="w-full h-full object-cover scale-[1.34]"
              />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-[#9C6B7C]">Vé dành riêng cho</p>
              <p className="font-display-soft text-lg font-semibold text-[#421B2A] truncate">
                {config.recipient}
              </p>
            </div>
          </div>

          {/* Perforated divider line + decorative ticket notches */}
          <div
            className="hidden md:block absolute top-6 bottom-6 right-0 border-r-2 border-dashed border-[#EFC3D2]"
            aria-hidden="true"
          />
          <span
            className="hidden md:block absolute -top-3.5 -right-3.5 w-7 h-7 rounded-full bg-[#FFF7F9] border border-[#F3D1DC]"
            aria-hidden="true"
          />
          <span
            className="hidden md:block absolute -bottom-3.5 -right-3.5 w-7 h-7 rounded-full bg-[#FFF7F9] border border-[#F3D1DC]"
            aria-hidden="true"
          />
        </div>

        {/* Mobile horizontal perforation */}
        <div className="relative md:hidden h-0">
          <div className="border-t-2 border-dashed border-[#EFC3D2] mx-6" aria-hidden="true" />
          <span
            className="absolute -top-3.5 -left-3.5 w-7 h-7 rounded-full bg-[#FFF7F9] border border-[#F3D1DC]"
            aria-hidden="true"
          />
          <span
            className="absolute -top-3.5 -right-3.5 w-7 h-7 rounded-full bg-[#FFF7F9] border border-[#F3D1DC]"
            aria-hidden="true"
          />
        </div>

        {/* Right Ticket Details */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#B32856]">
                  {secondActivity ? 'Lịch trình 2 chặng' : 'Cuộc hẹn đặc biệt'}
                </p>
                <h2 className="font-display-soft text-2xl sm:text-[1.75rem] font-semibold text-[#421B2A] mt-0.5 leading-snug">
                  {activity.title}
                </h2>
              </div>
              <Heart
                className="w-6 h-6 text-[#E84B7F] fill-[#FCE1EA] shrink-0 mt-1"
                strokeWidth={1.7}
              />
            </div>

            <div className="pt-4 border-t border-[#F7E0E7] space-y-2.5 text-sm sm:text-[15px]">
              <div className="flex items-center gap-3 text-[#421B2A]">
                <Calendar className="w-4 h-4 text-[#E84B7F] shrink-0" />
                <span className="font-medium">{plan.dateLabel}</span>
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[#421B2A]">
                <Clock className="w-4 h-4 text-[#E84B7F] shrink-0 mr-1" />
                <span className="tabular-nums font-medium">
                  {plan.timeValue}
                </span>
                <span className="text-[#8A5668]">· {plan.timeLabel}</span>
                {lateNote && (
                  <span className="text-[#B32856] text-xs sm:text-sm">
                    · {lateNote}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 text-[#421B2A]">
                <MapPin className="w-4 h-4 text-[#E84B7F] shrink-0" />
                <span>{finalPlace}</span>
              </div>

              {firstDetails.length > 0 && (
                <dl className="pt-2 space-y-1.5 text-xs sm:text-sm">
                  {firstDetails.map((item) => (
                    <div key={item.label} className="flex gap-2">
                      <dt className="text-[#8A5668] shrink-0">{item.label}:</dt>
                      <dd className="text-[#421B2A] font-medium">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            {/* Optional Stop 2 Details */}
            {secondActivity && plan.secondStop && (
              <div className="pt-4 border-t border-[#F7E0E7] space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display-soft text-lg font-semibold text-[#421B2A]">
                    Tăng 2: {secondActivity.title}
                  </h3>
                  <span className="text-xs font-medium text-[#B32856] tabular-nums">
                    {plan.secondStop.timeValue} · {plan.secondStop.timeLabel}
                  </span>
                </div>

                <div className="flex items-center gap-2.5 text-sm text-[#421B2A]">
                  <MapPin className="w-4 h-4 text-[#E84B7F] shrink-0" />
                  <span>{secondPlace}</span>
                </div>

                {secondDetails.length > 0 && (
                  <dl className="pt-1 space-y-1 text-xs sm:text-sm">
                    {secondDetails.map((item) => (
                      <div key={item.label} className="flex gap-2">
                        <dt className="text-[#8A5668] shrink-0">{item.label}:</dt>
                        <dd className="text-[#421B2A] font-medium">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            )}

            <div className="pt-4 border-t border-[#F7E0E7]">
              <p className="text-xs text-[#9C6B7C] mb-1">
                {plan.wishNote ? `Lời nhắn của ${config.recipient}` : `Lời hứa từ ${config.sender}`}
              </p>
              <p className="text-sm leading-relaxed text-[#6E3E4F]">
                “{plan.wishNote || config.note}”
              </p>
            </div>
          </div>

          {/* Primary Ticket Actions */}
          <div className="space-y-2.5 pt-2">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={copySummary}
                className="flex-1 min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#E84B7F] hover:bg-[#D1386B] active:scale-[0.98] text-white font-semibold text-sm shadow-[0_10px_22px_-10px_rgba(232,75,127,0.55)] transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={2.5} />
                    <span>Đã sao chép lời nhắn!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" strokeWidth={2} />
                    <span>Sao chép gửi {config.sender}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="sm:w-auto min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#FFF0F4] hover:bg-[#FCE1EA] text-[#B32856] border border-[#F3D1DC] font-medium text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Share2 className="w-4 h-4" strokeWidth={2} />
                <span>Chia sẻ</span>
              </button>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-5 pt-1">
              <button
                type="button"
                onClick={onEditPlan}
                className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-medium text-[#8A5668] hover:text-[#B32856] transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Đổi lịch hẹn</span>
              </button>
              <button
                type="button"
                onClick={onReplayInvite}
                className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-medium text-[#8A5668] hover:text-[#B32856] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Xem lại thiệp mời</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
