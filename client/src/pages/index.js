import { lazy } from 'react'

const Gallery = lazy(() => import('@/pages/Gallery/Gallery.jsx'))
const Editor = lazy(() => import('@/pages/Editor/Editor.jsx'))
const MemeCreator = lazy(() => import('@/pages/MemeCreator/MemeCreator.jsx'))
const LayoutTemplates = lazy(() => import('@/pages/LayoutTemplates/LayoutTemplates.jsx'))
const PageNotFound = lazy(() => import('@/pages/PageNotFound/PageNotFound.jsx'))

export {
  Gallery,
  Editor,
  MemeCreator,
  LayoutTemplates,
  PageNotFound
}