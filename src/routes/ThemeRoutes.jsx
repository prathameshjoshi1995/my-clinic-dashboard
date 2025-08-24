//src/routes/ThemeRoutes

//Libraries
import { useRoutes } from 'react-router-dom'

//Scripts
import MinimalRoutes from './MinimalRoutes'
import MainRoutes from './MainRoutes'

function ThemeRoutes() {
  return (
    useRoutes([MainRoutes,MinimalRoutes])
  )
}

export default ThemeRoutes
