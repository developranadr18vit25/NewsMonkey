
import './App.css';

import React, { useState } from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import DetailNews from './components/DetailNews';
import InfiniteScroll from 'react-infinite-scroll-component';
import LoadingBar from "react-top-loading-bar";


import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import NewsItem from './components/NewsItem';


const App=()=> {

    const [newstype , setnewstype]=useState("general");
    const [progress , setprogress]=useState(10);
  

  const generalProg=(value)=>{
    setprogress(prev=>prev+value);
  }


  const progEnd=()=>{
    setprogress(0);
  }
  
    return (
      <Router>
        <Navbar />
        <LoadingBar
          color="#f11946"
          progress={progress}
          onLoaderFinished={() => progEnd()}
        />
        <Routes>
          <Route path="/" element={<News newstype="general" generalProg={generalProg} title="NewsMonkey - Top Headlines " />} />
          {/* <Route path="/displaynews" element={<DetailNews />} /> */}
          <Route path="/sports" element={<News key="sports" newstype="sports" title="Sports" generalProg={generalProg} />} />
          <Route path="/business" element={<News key="business" newstype="business" title="Business" generalProg={generalProg} />} />
          <Route path="/health" element={<News key="health" newstype="health" title="Health" generalProg={generalProg} />} />
          <Route path="/entertainment" element={<News key="entertainment" newstype="entertainment" title="Entertainment" generalProg={generalProg} />} />

        </Routes>
      </Router>
    )
}

export default App;

