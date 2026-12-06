import { useEffect } from 'react';

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Memories of a Nonya` : 'Memories of a Nonya';
  }, [title]);
}
