import { ActivityDetailValues, DateActivity } from '../data/dateOptions';

interface ActivityDetailsFieldsProps {
  activity: DateActivity;
  values: ActivityDetailValues;
  onChange: (next: ActivityDetailValues) => void;
  heading?: string;
}

export function ActivityDetailsFields({
  activity,
  values,
  onChange,
  heading,
}: ActivityDetailsFieldsProps) {
  const handleTextChange = (key: string, value: string) => {
    onChange({
      ...values,
      [key]: value.slice(0, 80),
    });
  };

  const handleSingleSelect = (key: string, option: string) => {
    const current = values[key];
    onChange({
      ...values,
      [key]: current === option ? '' : option,
    });
  };

  const handleMultiToggle = (key: string, option: string) => {
    const raw = values[key];
    const current = Array.isArray(raw) ? raw : [];
    const noneOption = option === 'Không ăn' || option === 'Không cần' || option === 'Chỉ đi dạo';

    let next: string[];
    if (noneOption) {
      next = current.includes(option) ? [] : [option];
    } else {
      const cleaned = current.filter(
        (item) => item !== 'Không ăn' && item !== 'Không cần' && item !== 'Chỉ đi dạo'
      );
      next = cleaned.includes(option)
        ? cleaned.filter((item) => item !== option)
        : [...cleaned, option];
    }

    onChange({
      ...values,
      [key]: next,
    });
  };

  return (
    <div className="mt-5 pt-5 border-t border-[#F7E0E7] space-y-4">
      <div>
        <h3 className="font-display-soft text-lg font-semibold text-[#421B2A]">
          {heading ?? `Chi tiết cho buổi ${activity.title.toLowerCase()}`}
        </h3>
        <p className="text-xs text-[#8A5668] mt-0.5">
          Chọn nhanh hoặc để trống nếu muốn {activity.placeHint.toLowerCase()} bất kỳ.
        </p>
      </div>

      <div className="space-y-4">
        {activity.detailFields.map((field) => {
          const inputId = `${activity.id}-${field.key}`;
          if (field.type === 'text') {
            const val = typeof values[field.key] === 'string' ? (values[field.key] as string) : '';
            return (
              <div key={field.key}>
                <label
                  htmlFor={inputId}
                  className="block text-sm font-semibold text-[#421B2A] mb-1.5"
                >
                  {field.label}
                </label>
                <input
                  id={inputId}
                  type="text"
                  value={val}
                  onChange={(e) => handleTextChange(field.key, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full min-h-[44px] rounded-2xl border border-[#F3D1DC] bg-[#FFF9FB] px-3.5 text-sm text-[#421B2A] placeholder:text-[#AE8392] focus:outline-none focus:border-[#E84B7F] focus:ring-4 focus:ring-[#FCE1EA]"
                />
              </div>
            );
          }

          if (field.type === 'single') {
            const selected = values[field.key];
            return (
              <div key={field.key}>
                <p className="text-sm font-semibold text-[#421B2A] mb-2">
                  {field.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {field.options.map((opt) => {
                    const active = selected === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSingleSelect(field.key, opt)}
                        aria-pressed={active}
                        className={`min-h-[40px] px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#E84B7F] border-[#E84B7F] text-white shadow-xs'
                            : 'bg-[#FFF9FB] border-[#F3D1DC] text-[#6E3E4F] hover:border-[#EA9BB6]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          }

          const selectedList = Array.isArray(values[field.key])
            ? (values[field.key] as string[])
            : [];
          return (
            <div key={field.key}>
              <p className="text-sm font-semibold text-[#421B2A] mb-2">
                {field.label}{' '}
                <span className="text-xs font-normal text-[#9C6B7C]">(chọn nhiều được)</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {field.options.map((opt) => {
                  const active = selectedList.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleMultiToggle(field.key, opt)}
                      aria-pressed={active}
                      className={`min-h-[40px] px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#E84B7F] border-[#E84B7F] text-white shadow-xs'
                          : 'bg-[#FFF9FB] border-[#F3D1DC] text-[#6E3E4F] hover:border-[#EA9BB6]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
