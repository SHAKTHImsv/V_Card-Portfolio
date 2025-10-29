import React from 'react'
import Progress from '../components/Progress'
import CircularProgress from '../components/CircluarProgress'

function Skills() {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
      <div className='fiex  pl-2 sm:pl-10 pt-10'>
          <Progress title="HTML" percentage="90"/>
          <Progress title="CSS" percentage="85"/>
          <Progress title="JAVASCRIPT" percentage="80"/>
          <Progress title="REACT JS" percentage="70"/>
          <Progress title="NODE JS" percentage="60"/>
          <Progress title="EXPRESS JS" percentage="60"/>
          <Progress title="MONGO DB" percentage="70"/>
          <Progress title="React Native" percentage="70"/>
          <Progress title="Flutter" percentage="70"/>
      </div>
      <div className='fiex'>
          <CircularProgress title1="Python" title2="Java" per1="80" per2="70" off1="20" off2="30"/>
          <CircularProgress title1="Figma" title2="NextJS" per1="80" per2="70" off1="20" off2="30"/>
          <CircularProgress title1="Tailwind CSS" title2="MY SQL" per1="80" per2="60" off1="20" off2="20"/>

      </div>
    </div>
  )
}

export default Skills