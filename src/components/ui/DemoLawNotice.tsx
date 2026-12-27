import { Info } from 'lucide-react'

/** The bundled articles are simplified samples: never let them pass for the official text. */
export function DemoLawNotice() {
  return (
    <div
      className="flex items-start gap-2 p-3 rounded-xl"
      style={{ backgroundColor: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)' }}
    >
      <Info size={14} className="shrink-0 mt-0.5" style={{ color: 'var(--color-warning)' }} />
      <p className="text-xs leading-relaxed" style={{ color: 'var(--color-warning)' }}>
        محتوى توضيحي للعرض التجريبي، وليس النص الرسمي. ارجع إلى الجريدة الرسمية أو إلى محامٍ قبل أي قرار.
      </p>
    </div>
  )
}
