import { FILE_ACCEPT, leadFileProblem } from "../lib/lead-files";

type LeadFileInputProps = {
 label: string;
 help: string;
 files: File[];
 onFiles: (files: File[], message: string) => void;
 invalid?: boolean;
};

export function LeadFileInput({ label, help, files, onFiles, invalid = false }: LeadFileInputProps) {
 return <label className="upload-field">
  <span>{label}</span>
  <input type="file" multiple accept={FILE_ACCEPT} aria-invalid={invalid} onChange={(event) => {
   const next = Array.from(event.target.files || []);
   const message = leadFileProblem(next);
   if (message) {
    event.target.value = "";
    onFiles([], message);
    return;
   }
   onFiles(next, "");
  }} />
  <small>{help}</small>
  {label === "Your kitchen plan" && <a className="plan-help-link" href="/kitchen-design-help/">No plan yet? Get help with your kitchen design</a>}
  {files.length > 0 && <strong>{files.length} {files.length === 1 ? "file" : "files"} ready: {files.map((file) => file.name).join(", ")}</strong>}
 </label>;
}
