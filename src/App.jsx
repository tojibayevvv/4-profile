import React from 'react'
import mypic from '/assets/genius.png'

const myData = [
  {
    name: "Abdulloh Tojibayev",
    img: mypic,
    job: "Frontend Engineer",
    des: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sit magni, iste iusto inventore deserunt nostrum expedita placeat alias fugit, quasi mollitia adipisci perspiciatis quaerat corrupti natus labore, incidunt eius aperiam!",
    skills: ["react.js", "Next.js", "TypeScript", "JavaScript", "Git", "GitHub", "styled-components", "tailwind", "",]
  }
]

const App = () => {
  return (
    <>
      <div>
        {myData.map(my => (
          <div key={my.name}>
            <div className="flex justify-center items-center p-4">
            <img className="w-[300px] h-[300px] rounded-full object-cover" src={my.img} alt={my.name} />
            </div>
            <h2 className='text-4xl'>{my.name}</h2>
          </div>
        ))}
      </div>

    </>
  )
}

export default App