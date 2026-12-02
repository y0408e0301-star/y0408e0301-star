import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import App from '../App.tsx'

/** URL（# の後ろ）を指定してサイト全体を表示する */
export function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}
