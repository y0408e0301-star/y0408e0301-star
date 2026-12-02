import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import '@fontsource-variable/inter/wght.css'
import '@fontsource-variable/jetbrains-mono/wght.css'
// 日本語の字形。使った文字の範囲のファイルだけが読み込まれる（unicode-range）
import '@fontsource-variable/noto-sans-jp/wght.css'
import App from './App.tsx'
import './index.css'

// GitHub Pages は存在しないパスに 404 を返すので、URL の # の後ろで画面を切り替える（再読み込みしても開ける）
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
