import React from 'react'
import { Button, Typography} from '@mui/material'
import Header from './components/Header'
import './App.css'
import Courses from './components/Courses'

function App() {
  const coursesList = [
    {
      img:"https://i.ytimg.com/vi/O3BUHwfHf84/maxresdefault.jpg",
      title : "MERN-Stack",
      desc : "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis itaque quae accusamus."
    },
    {
      img:"https://i.pinimg.com/originals/d4/fa/5e/d4fa5e7819cf803731b3c86af30b062e.png",
      title: "Data Analytics",
      desc : "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis itaque quae accusamus."
    },
    {
      img:"https://cdn.futura-sciences.com/buildsv6/images/wide1920/9/5/0/950321c11d_50173256_data-science-1.jpg",
      title:"Data Science",
      desc : "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis itaque quae accusamus."
    }

  ];
  return (
    <div>
      <Header/>
      <div style={{marginTop: '30px'}}>
        <Typography variant="h3" align="center">
          Welcome to the AccioJob
        </Typography>
        <Typography variant="body1" align="center">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quis atque qui blanditiis, quaerat, totam ad soluta tempore, nemo minus corrupti dolore? Voluptatem amet modi aperiam!
        </Typography>
      </div>

      <Typography variant="h4" align="center" style={{marginTop:'16px' , paddingTop:'120px' }}>
        Our Amazing Courses
      </Typography>
      <div style={{display:"flex", gap:'25px', flexWrap : 'wrap' , justifyContent:'center' , marginTop:'20px' , paddingTop:'100px'}}>
        {coursesList.map((course , index)=> <Courses key={index} img={course.img} title={course.title} desc={course.desc}/>)}
      </div>
      <footer align="center">
        Made with ❤️ By Vishal Yadav
      </footer>
    </div>
  )
}

export default App;