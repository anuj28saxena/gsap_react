import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React, { useRef, useState } from 'react'

const App = () => {

  // const gsapRef = useRef();
  
  // useGSAP(()=>{
  //   gsap.to(gsapRef.current,{
  //     x:1500,
  //     duration:2,
  //     delay:1,
  //     rotate:720
  //   })
  // })

  // const boxRef = useRef();

  // useGSAP(()=>{
  //   gsap.from(".box",{
  //     rotate:360,
  //     scale:0,
  //     duration:1,
  //     delay:1.5
  //   })
  // },{scope:".container"})

  // useGSAP(()=>{
  //   gsap.from(boxRef.current,{
  //     y:200,
  //     rotate:360,
  //     duration:2,
  //     delay:1,
  //     opacity:0
  //   })
  // })

  // const [circle, setCircle] = useState(0)

  const randomX = gsap.utils.random(-500,500,100)
  const rotateRandom = gsap.utils.random(-360,360,10)
  const randomY = gsap.utils.random(-200,200,30)

  const [xValue, setXValue] = useState(0)
  const [yValue, setYValue] = useState(0)
  const [rotateValue, setRotateValue] = useState(0)

  const imageRef = useRef();
  
   useGSAP(()=>{
    gsap.to(imageRef.current,{
      x:xValue,
      y:yValue,
      // rotate:rotateValue,
      duration:0.5,
    })
  },[xValue,yValue])

  return (
    <main>
      {/* <div ref={gsapRef} className="box"></div> */}
      {/* <button onClick={()=>{
        setXValue(randomX)
        setYValue(randomY)
        setRotateValue(rotateRandom)
      }}>Animate</button> */}
      {/* <div ref={boxRef} className="box"></div> */}

      <img onClick={()=>{
        setXValue(randomX)
        setYValue(randomY)
        // setRotateValue(rotateRandom)
      }} ref={imageRef} src="https://images.vexels.com/media/users/3/242241/isolated/preview/409d95bf597e130c6c1b1d2ac3f5dbf5-side-fly-geometric-color-stroke.png" alt="" />
      
      {/* <div className="container">
        <div className="circle"></div>
        <div ref={boxRef} className="box"></div>
      </div>

      <div className="kuch">
        <div className="circle"></div>
        <div className="box"></div>
      </div> */}

    </main>
  )
}

export default App