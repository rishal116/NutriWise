
interface EditMeetingTitleFieldProps {
  value: string;
  onChange: (value: string) => void;
}

export default function EditMeetingTitleField({
  value,
  onChange,
}: EditMeetingTitleFieldProps) {
  return (
    <div>
      <label
        htmlFor="title"
        className="mb-2 block text-sm font-semibold text-slate-800"
      >
        Meeting title
      </label>

      <input
        id="title"
        name="title"
        type="text"
        required
        minLength={1}
        maxLength={120}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="e.g. Nutrition follow-up"
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10"
      />

      <p className="mt-1.5 text-right text-xs text-slate-400">
        {value.trim().length}/120
      </p>
    </div>
  );
}
