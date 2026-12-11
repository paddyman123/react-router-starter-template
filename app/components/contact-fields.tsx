type ContactFieldsProps = {
 name: string;
 setName: (value: string) => void;
 email: string;
 setEmail: (value: string) => void;
 postcode: string;
 setPostcode: (value: string) => void;
 invalid: { name: boolean; email: boolean; postcode: boolean };
};

type ConsentFieldProps = {
 consent: boolean;
 setConsent: (value: boolean) => void;
 invalid: boolean;
};

export function FormProgress({ step }: { step: 1 | 2 }) {
 return <p className="form-progress">Step {step} of 2</p>;
}

export function ContactFields({ name, setName, email, setEmail, postcode, setPostcode, invalid }: ContactFieldsProps) {
 return <>
  <div className="form-row">
   <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Smith" autoComplete="name" required aria-invalid={invalid.name} /></label>
   <label>Email<input type="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" autoComplete="email" required aria-invalid={invalid.email} /></label>
  </div>
  <label>Project postcode<input value={postcode} onChange={(e) => setPostcode(e.target.value)} placeholder="e.g. B68 8AB" autoCapitalize="characters" autoComplete="postal-code" required aria-invalid={invalid.postcode} /></label>
 </>;
}

export function ConsentField({ consent, setConsent, invalid }: ConsentFieldProps) {
 return <label className="consent"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-invalid={invalid} /><span>I agree that StoneMatch can use my details to respond to this enquiry and, where needed, share relevant project information with suitable suppliers to obtain options. See the <a href="/privacy/">Privacy Notice</a>.</span></label>;
}
