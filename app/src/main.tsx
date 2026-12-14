import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { applyTheme } from './lib/store'
import { hide } from './eggs'
// 한글 글꼴 Pretendard (OFL). 쓰는 글자 묶음만 그때그때 받아요
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import './app.css'

applyTheme()
hide()
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
