import { useState } from 'react'
import toast from 'react-hot-toast'

const KEY = 'hokoki:bookmarks'

const toastStyle = { background: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }

export function readBookmarks(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(saved) ? saved.filter((id): id is string => typeof id === 'string') : []
  } catch {
    return []
  }
}

/** Saved article ids, kept in this browser. */
export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState(readBookmarks)

  const save = (next: string[]): boolean => {
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      toast.error('تعذّر الحفظ في هذا المتصفح', { style: toastStyle })
      return false
    }
    setBookmarks(next)
    return true
  }

  const toggle = (id: string) => {
    const isSaved = bookmarks.includes(id)
    if (save(isSaved ? bookmarks.filter((b) => b !== id) : [...bookmarks, id])) {
      toast.success(isSaved ? 'تم حذف المادة من المحفوظات' : 'تمت إضافة المادة للمحفوظات', { style: toastStyle })
    }
  }

  const clear = () => {
    if (save([])) toast.success('تم مسح جميع المحفوظات', { style: toastStyle })
  }

  return { bookmarks, toggle, clear }
}
