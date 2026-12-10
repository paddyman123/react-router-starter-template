type PhoneFieldProps = {
 value: string;
 onChange: (value: string) => void;
 invalid?: boolean;
};

export function PhoneField({ value, onChange, invalid = false }: PhoneFieldProps) {
 return <label>
  Phone number
  <input type="tel" inputMode="tel" autoComplete="tel" value={value} onChange={(event) => onChange(event.target.value)} placeholder="07…" required aria-invalid={invalid} />
  <small className="field-help">So your fabricator can arrange a free measure</small>
 </label>;
}
