import './App.css'
import Student from './Student'
import Header from './Header'
import Footer from './Footer'
import Button from './Button'
import { useState } from 'react'

function App() {
  const [students, setStudents] = useState([
    {
      name: 'Dwayne Hinnong',
      course: 'BSIT',
      subjects: ['HumCom', 'Progit1']
    },
    {
      name: 'Hanti Tinah',
      course: 'BSCS',
      subjects: ['NSTP', 'ARTAPP']
    },
    {
      name: 'Mejo Paghod',
      course: 'BSCOE',
      subjects: ['MMW', 'SOCORN']
    },
    {
      name: 'Jep Pidark',
      course: 'BSIS',
      subjects: ['NetCom', 'Ethics']
    }
  ])

  const handleSave = () => {
    alert('Saved!')
  }

  const handleCancel = (index) => {
    alert('Cancelled!')
    setStudents(prev => prev.filter((_, i) => i !== index))
  }

  return (
    <>
      <Header />

      <main>
        {students.map((student, index) => (
          <div className="card" key={index}>
            <Student
              name={student.name}
              course={student.course}
              subjects={student.subjects}
            />
            <Button label="Save" onClick={handleSave} />
            <Button label="Cancel" onClick={() => handleCancel(index)} />
          </div>
        ))}
      </main>

      <p className="total-students">
        Total Students: {students.length}
      </p>

      <Footer />
    </>
  )
}

export default App
