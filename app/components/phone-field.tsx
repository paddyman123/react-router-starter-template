type PhoneFieldProps = {
 value: string;
 onChange: (value: string) => void;
 invalid?: boolean;
 help?: string;
};

export function PhoneField({ value, onChange, invalid = false, help = "So your fabricator can arrange a free measure" }: PhoneFieldProps) {
 return <label>
  Phone number
  <input type="tel" inputMode="tel" autoComplete="tel" value={value} onChange={(event) => onChange(event.target.value)} placeholder="07…" required aria-invalid={invalid} />
  <small className="field-help">{help}</small>
 </label>;
}
