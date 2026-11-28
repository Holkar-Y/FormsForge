import { Route, Routes } from 'react-router-dom'
import Dashboard from './Dashboard'
import FormBuilder from './pages/FormBuilder'

const App = () => {
  return (
    <Routes>
        <Route path='/' element={<Dashboard />} />
        <Route path='/forms/:formId/builder' element={<FormBuilder />} />
    </Routes>
  )
}

export default App
