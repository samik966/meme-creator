import { lazy } from "react";
import { RiCheckboxBlankLine, RiLayoutGridLine, RiLayoutColumnLine } from 'react-icons/ri'
import { MdOutlineTableRows } from 'react-icons/md'
import './Layout.scss'

export const templates = {
  one: {
    'icon': RiCheckboxBlankLine,
    component: lazy(() => import('./Layout.jsx'))
  },
  two: {
    'icon': RiLayoutColumnLine,
    component: lazy(() => import('./Layout.jsx'))
  },
  three: {
    'icon': MdOutlineTableRows,
    component: lazy(() => import('./Layout.jsx'))
  },
  four: {
    'icon': RiLayoutGridLine,
    component: lazy(() => import('./Layout.jsx'))
  }
}