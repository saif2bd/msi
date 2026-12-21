import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  value: string;
  label: string;
  copiedLabel?: string;
  className?: string;
  variant?: 'default' | 'subtle';
}

export function CopyButton({
  value,
  label,
  copiedLabel = 'Copied',
  className = '',
  variant = 'default',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const baseStyle =
    variant === 'subtle'
      ? 'text-[13px] font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-primary)] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer'
      : 'text-[13px] font-medium text-[var(--ink)] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)] px-3.5 py-2 rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={`${baseStyle} ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-[var(--accent-teal)]" aria-hidden="true" />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
