import { useEffect, useState } from 'react';
import { Check, Link2, X } from 'lucide-react';
import { InviteConfig, buildShareUrl } from '../data/dateOptions';

interface CustomizeSheetProps {
  open: boolean;
  config: InviteConfig;
  onClose: () => void;
  onSave: (next: InviteConfig) => void;
}

export function CustomizeSheet({
  open,
  config,
  onClose,
  onSave,
}: CustomizeSheetProps) {
  const [sender, setSender] = useState(config.sender);
  const [recipient, setRecipient] = useState(config.recipient);
  const [note, setNote] = useState(config.note);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (open) {
      setSender(config.sender);
      setRecipient(config.recipient);
      setNote(config.note);
      setCopiedLink(false);
    }
  }, [open, config]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const currentDraft: InviteConfig = {
    sender: sender.trim() || 'Anh',
    recipient: recipient.trim() || 'Kim Chi',
    note: note.trim() || config.note,
  };

  const shareUrl = buildShareUrl(currentDraft);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const el = document.createElement('textarea');
      el.value = shareUrl;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    onSave(currentDraft);
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2600);
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(currentDraft);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#421B2A]/35 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-md bg-white rounded-t-[2rem] sm:rounded-[2rem] border border-[#F3D1DC] shadow-2xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] animate-soft-pop">
        {/* Mobile grab handle */}
        <div
          className="w-10 h-1 rounded-full bg-[#EBC6D3] mx-auto mb-4 sm:hidden"
          aria-hidden="true"
        />

        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2
              id="customize-title"
              className="font-display-soft text-2xl font-semibold text-[#421B2A]"
            >
              Tùy chỉnh thiệp mời
            </h2>
            <p className="text-sm text-[#8A5668] mt-0.5">
              Đổi tên hai đứa rồi sao chép link gửi riêng cho người yêu nhé.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="min-w-[40px] min-h-[40px] rounded-full hover:bg-[#FFF0F4] text-[#8A5668] flex items-center justify-center cursor-pointer transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleApply} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="sender-input"
                className="block text-xs font-semibold text-[#421B2A] mb-1.5"
              >
                Tên người gửi
              </label>
              <input
                id="sender-input"
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value.slice(0, 32))}
                placeholder="Anh"
                className="w-full min-h-[44px] rounded-xl border border-[#F3D1DC] bg-[#FFF9FB] px-3 text-sm text-[#421B2A] focus:outline-none focus:border-[#E84B7F] focus:ring-4 focus:ring-[#FCE1EA]"
              />
            </div>

            <div>
              <label
                htmlFor="recipient-input"
                className="block text-xs font-semibold text-[#421B2A] mb-1.5"
              >
                Tên người nhận
              </label>
              <input
                id="recipient-input"
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value.slice(0, 32))}
                placeholder="Kim Chi"
                className="w-full min-h-[44px] rounded-xl border border-[#F3D1DC] bg-[#FFF9FB] px-3 text-sm text-[#421B2A] focus:outline-none focus:border-[#E84B7F] focus:ring-4 focus:ring-[#FCE1EA]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="note-input"
              className="block text-xs font-semibold text-[#421B2A] mb-1.5"
            >
              Lời nhắn trên thiệp
            </label>
            <textarea
              id="note-input"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value.slice(0, 180))}
              className="w-full rounded-xl border border-[#F3D1DC] bg-[#FFF9FB] px-3 py-2.5 text-sm text-[#421B2A] focus:outline-none focus:border-[#E84B7F] focus:ring-4 focus:ring-[#FCE1EA] resize-none"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={handleCopyLink}
              className="flex-1 min-h-[48px] px-4 rounded-2xl bg-[#FFF0F4] hover:bg-[#FCE1EA] text-[#B32856] border border-[#F3D1DC] font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedLink ? (
                <>
                  <Check className="w-4 h-4" strokeWidth={2.5} />
                  <span>Đã sao chép link!</span>
                </>
              ) : (
                <>
                  <Link2 className="w-4 h-4" strokeWidth={2} />
                  <span>Sao chép link gửi em</span>
                </>
              )}
            </button>

            <button
              type="submit"
              className="sm:w-auto min-h-[48px] px-6 rounded-2xl bg-[#E84B7F] hover:bg-[#D1386B] text-white font-semibold text-sm shadow-[0_8px_18px_-8px_rgba(232,75,127,0.5)] transition-colors cursor-pointer whitespace-nowrap"
            >
              Áp dụng
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
