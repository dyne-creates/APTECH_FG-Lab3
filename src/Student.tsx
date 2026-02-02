import './App.css'

type StudentProps = {
    name : string,
    course : string,
    subjects: string[]
}
function Student({name, course, subjects}:StudentProps) {

  return (
    <>
      <div className="information-container">
        <p><span>Name:</span> {name}</p>
        <p><span>Course:</span> {course}</p>
        <p><span>List of Subjects:</span></p>
        <ul>
          {subjects.map((subject, index) => (
            <li key={index}>{subject}</li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default Student