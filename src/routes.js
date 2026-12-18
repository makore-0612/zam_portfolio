import { lazy } from 'react'

// One loader per page, shared by the router (lazy) and the splash screen,
// which preloads the current page so it is ready when the splash fades.
export const pageLoaders = {
  '/': () => import('./pages/Home'),
  '/projects': () => import('./pages/Projects'),
  '/about': () => import('./pages/About'),
}

export const Home = lazy(pageLoaders['/'])
export const Projects = lazy(pageLoaders['/projects'])
export const About = lazy(pageLoaders['/about'])
