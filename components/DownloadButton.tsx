import { Download } from "lucide-react";
import { URLS } from "@/lib/site";

export function DownloadButton({ className = "" }: { className?: string }) {
  return (
    <a className={`btn ${className}`} href={URLS.download}>
      <Download size={16} strokeWidth={2} aria-hidden="true" />
      Download for Android
    </a>
  );
}
