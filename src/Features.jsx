import React from 'react'
import './Features.css'
import Img1 from './assets/call-log-ui.svg'
import Img2 from './assets/schedule-ui.svg'

const Features = () => {
  return (
    <section>
      <div className='first-phase'>
        <div> 
            <img src={Img1} alt="" />
        </div>
        <div>
            <h1>Save time and eliminated data entry for you or your team. </h1>
            <p>Too many sales still waste hours every week on low- value tasks like logging calls. WHy not let your tech do more of the lifting and help you reps focus on persuading prospects  instead </p>
            <button>Learn More</button>
        </div>
      </div>
      <div className='first-phase'>
        <div>
            <h1>Save time and eliminated data entry for you or your team. </h1>
            <p>Too many sales still waste hours every week on low- value tasks like logging calls. WHy not let your tech do more of the lifting and help you reps focus on persuading prospects  instead </p>
            <button>Learn More</button>
        </div>
        <div> 
            <img src={Img2} alt="" />
        </div>
      </div>
    </section>
  )
}

export default Features
