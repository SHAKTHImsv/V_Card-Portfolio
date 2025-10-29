import React from 'react'
import p1 from '../assets/p1.jpg'
import p2 from '../assets/p2.jpg'
import p3 from '../assets/p3.jpg'
import p4 from '../assets/p4.jpg'
import p5 from '../assets/p5.jpg'
import p6 from '../assets/p6.jpg'
import ACard from '../components/ACard'
function Achievements() {
  return (
    <div className='grid sm:grid-cols-2 grid-cols-1 gap-4 p-2' >
        <ACard image={p1} name="2nd Place" content='🏆 Secured 2nd place in the Web Design event at AVS College of Engineering, Salem.'/>
        <ACard image={p2} name="2nd Place" content='🏆 Earned 2nd place in the Web Design event at Dhirajlal Gandhi College of Technology, Salem.'/>
        <ACard image={p3} name="2nd Place" content='🏆 Achieved 2nd place in the Web Vision event at Muthayammal College of Engineering, Salem.'/>
        <ACard image={p4} name="2nd Place" content='🏆 Attained 2nd place in the Web Design event at Sona College of Technology, Salem.'/>
        <ACard image={p5} name="Best Active Member" content='🏅 Recognized as the Best Active Member in Web Development by Google Developer Groups (GDG) for the tenure 2024–2025.'/>
        <ACard image={p6} name="GDG Lead @ 2025 - 26" content='🚀 Selected as the Web Development Lead for Google Developer Groups (GDG) for the tenure 2025–2026.'/>
    </div>
  )
}

export default Achievements