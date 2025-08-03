
import { BrowserRouter, Routes, Route } from 'react-router'

import DoctorsList from './components/DoctorsList'
import DoctorDetails from './components/DoctorDetails'
import BookAppointment from './components/BookAppointment'
import NotFound from './components/NotFound'

import './App.css'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route exact path="/" element={<DoctorsList />} />
          <Route path="/doctor/:id" element={<DoctorDetails />} />
          <Route path="/book-appointment/:id" element={<BookAppointment />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
