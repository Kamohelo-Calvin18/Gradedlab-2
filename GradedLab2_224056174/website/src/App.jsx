import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Profile from './Profile'
import Picture from './employee.jpg'
import Header from './Header'


function App() {
  const [count, setCount] = useState(0)

    const person1 = {employeeImage: Picture,
                     employeeName: 'Kamohelo - Senior Development', 
                     employeeBio: 'i am super passionate about constantly upskilling myself \n while in the workplace. That is how i grow and evolve \nas a developer :)'};
    
    const person2 = {employeeImage: Picture,
                     employeeName: 'Modise - Junior Development', 
                     employeeBio: `i started coding when i was 11 years old, \n that is why i am this skilled at the young age i am in`};

  return (
    <>
      <Header/>
      <Profile  image={person1.employeeImage} name={person1.employeeName} bio={person1.employeeBio} />
      <Profile  image={person2.employeeImage} name={person2.employeeName} bio={person2.employeeBio} />
    </>
  )
}

export default App
