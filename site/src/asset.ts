/** public に置いたファイルの URL。GitHub Pages では /y0408e0301-star/ の下に置かれる（vite.config.ts の base） */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path}`
}
