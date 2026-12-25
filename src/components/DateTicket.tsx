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

  const shareMessage = [
    `Em đồng ý đi chơi với ${config.sender} rồi nè!`,
    `Buổi hẹn: ${activity.title}`,
    `Thời gian: ${plan.timeValue} · ${plan.dateLabel}`,
    plan.wishNote ? `Lời nhắn: ${plan.wishNote}` : null,
  ]
    .filter(Boolean)
    .join('\n');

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
          <div className="aspect-[4/3] w-full rounded-[1.25rem] overflow-hidden border border-[#F6D6E0] bg-white shadow-sm">
            <SafeImage
              src={activity.image}
              alt={activity.title}
              fallbackLabel={activity.title}
              className={`w-full h-full object-cover ${activity.imageScaleClass}`}
            />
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
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#B32856]">
                  Cuộc hẹn đặc biệt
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

            <div className="mt-5 pt-5 border-t border-[#F7E0E7] space-y-3.5 text-sm sm:text-[15px]">
              <div className="flex items-center gap-3 text-[#421B2A]">
                <Calendar className="w-4 h-4 text-[#E84B7F] shrink-0" />
                <span className="font-medium">{plan.dateLabel}</span>
              </div>

              <div className="flex items-center gap-3 text-[#421B2A]">
                <Clock className="w-4 h-4 text-[#E84B7F] shrink-0" />
                <span className="tabular-nums font-medium">
                  {plan.timeValue}
                </span>
                <span className="text-[#8A5668]">· {plan.timeLabel}</span>
              </div>

              <div className="flex items-center gap-3 text-[#421B2A]">
                <MapPin className="w-4 h-4 text-[#E84B7F] shrink-0" />
                <span>{activity.placeHint}</span>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#F7E0E7]">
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
