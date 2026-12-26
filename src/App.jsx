import { Route, Routes } from 'react-router-dom'
import Dashboard from './Dashboard'
import FormBuilder from './pages/FormBuilder'
import RespondForm from './pages/RespondForm'
import SubmissionSuccess from './pages/SubmissionSuccess '
import Responses from './pages/Responses'
import Analytics from './pages/Analytics'

const App = () => {
  return (
    <Routes>
        <Route path='/' element={<Dashboard />} />

        <Route path='/forms/:formId/builder' element={<FormBuilder/>} />
        
        <Route path='/forms/:formId/fill' element={<RespondForm/>} />

        <Route path='/forms/:formId/success' element={<SubmissionSuccess/>} />

        <Route path='/forms/:formId/responses' element={<Responses/>} />

        <Route path='/forms/:formId/analytics' element={<Analytics/> } />
    </Routes>
  )
}

export default App
