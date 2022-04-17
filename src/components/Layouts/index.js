import { lazy } from "react";
import { RiCheckboxBlankLine, RiLayoutGridLine, RiLayoutColumnLine } from 'react-icons/ri'
import './Layout.scss'
export const templates = {
  one: {
    'icon': RiCheckboxBlankLine,
    component: lazy(() => import('./OneCol.jsx'))
  },
  two: {
    'icon': RiLayoutColumnLine,
    component: lazy(() => import('./TwoCol.jsx'))
  },
  four: {
    'icon': RiLayoutGridLine,
    component: lazy(() => import('./FourCol.jsx'))
  }
}