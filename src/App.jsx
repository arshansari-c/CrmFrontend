import React from "react";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import HeroSection from "./components/HeroSection";
import ProductDeal from "./components/ProductDeal";
import ProductReel from "./components/ProductReel";

export default function App(){
  return(
    <>
    <Header/>
    <HeroBanner/>
    <HeroSection/>
    <ProductDeal/>
    
    <>
    <ProductReel/>
    </>
    </>
  )
}