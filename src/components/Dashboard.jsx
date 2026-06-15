import React from "react";
import Header from './Header'

import TotalPop from "./TotalPop";
import TotalContriesCount from "./TotalContriesCount";
import AvgPopAllCountries from "./AvgPopAllCountries";
import AvgLifeExpecOfAllCount from "./AvgLifeExpecOfAllCount";
import TotalLanSpoWorld from "./TotalLanSpoWorld";
import TotalNoOfCitiesInDB from "./TotalNoOfCitiesInDB";

import TopTenPop from "./TopTenPop";
import TopTenPopA from "./TopTenPopA";
import TotalPopContinent from "./TotalPopContinent";

import GDPPerCapita from "./GDPPerCapita";
import CounHighLifeExp from "./CounHighLifeExp";
import CounLowLifeExp from "./CounLowLifeExp";
import TopTenSpoLanInWorld from "./TopTenSpoLanInWorld";
import LargeCitiesPop from "./LargeCitiesPop";

import CountriesPopGT from "./CountriesPopGT";
import CountriesPopLT from "./CountriesPopLT";
import PopSpecifisCountry from "./PopSpecifisCountry";
import OfficialLanApoInCoun from "./OfficialLanSpoInCoun";
import InfoAboSpeCity from "./InfoAboSpeCity";

import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">


<div className="dashboard-header">
    <Header />
  </div>


      {/* Stats Cards */}
      <section className="stats-grid">
        <TotalPop />
        <TotalContriesCount />
        <AvgPopAllCountries />
        <AvgLifeExpecOfAllCount />
        <TotalLanSpoWorld />
        <TotalNoOfCitiesInDB />
      </section>

      {/* Charts */}
      <section className="chart-grid">
        <TopTenPop />
        <TopTenPopA />
      </section>

      {/* Continent Population */}
      <section className="full-width">
        <TotalPopContinent />
      </section>

      {/* Tables */}
      <section className="table-grid">
        <GDPPerCapita />
        <CounHighLifeExp />
        <CounLowLifeExp />
        <TopTenSpoLanInWorld />
        <LargeCitiesPop />
      </section>

      {/* Search Tools */}
      <section className="search-grid">
        <CountriesPopGT />
        <CountriesPopLT />
        <PopSpecifisCountry />
        <OfficialLanApoInCoun />
        <InfoAboSpeCity />
      </section>

    </div>
  );
}

export default Dashboard;