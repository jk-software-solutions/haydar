"use client";

import { useState } from "react";

// Avoid native time dialogs, which can fail in embedded Android WebViews.
export function ShiftTimeField({ name, label, value = "", required = false, locale }: {
  name: string;
  label: string;
  value?: string;
  required?: boolean;
  locale: string;
}) {
  const [hour, setHour] = useState(value.slice(0, 2));
  const [minute, setMinute] = useState(value.slice(3, 5) || "00");
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <fieldset className="shift-time-field">
      <legend>{label}</legend>
      <input type="hidden" name={name} value={hour ? `${hour}:${minute}` : ""} />
      <label>{locale === "ar" ? "الساعة" : "Hour"}
        <select value={hour} required={required} onChange={(e) => setHour(e.target.value)}>
          <option value="">{locale === "ar" ? "اختر" : "Select"}</option>
          {Array.from({ length: 24 }, (_, n) => <option key={n} value={pad(n)}>{pad(n)}</option>)}
        </select>
      </label>
      <label>{locale === "ar" ? "الدقيقة" : "Minute"}
        <select value={minute} disabled={!hour} onChange={(e) => setMinute(e.target.value)}>
          {Array.from({ length: 60 }, (_, n) => <option key={n} value={pad(n)}>{pad(n)}</option>)}
        </select>
      </label>
    </fieldset>
  );
}
