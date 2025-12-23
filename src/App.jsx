import { Suspense } from "react";
import "./App.css";
import DaisyNavbar from "./Components/DaisyNav/DaisyNavbar";
import Navbar from "./Components/Navbar/Navbar";
import PricingOptions from "./Components/PricingOptions/PricingOptions";
import ResultChart from "./Components/ResultChart/ResultChart";
import BarCharts from "./Components/BarChart/BarChart";
import axios from "axios";
import MarksChart from "./Components/MarksChart/MarksChart";

const pricingPromise = fetch("PricingData.json").then((res) => res.json());
const marksPromise = axios.get("marksData.json");

function App() {
  return (
    <>
      <header>
        <Navbar></Navbar>
      </header>
      <main>
        <Suspense
          fallback={<span className="loading loading-dots loading-lg "></span>}
        >
          <PricingOptions pricingPromise={pricingPromise}></PricingOptions>
        </Suspense>

        <ResultChart></ResultChart>
        <BarCharts></BarCharts>

        <Suspense
          fallback={<span className="loading loading-dots loading-lg "></span>}
        >
          <MarksChart marksPromise={marksPromise}></MarksChart>
        </Suspense>
      </main>
    </>
  );
}

export default App;
