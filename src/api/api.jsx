import axios from "axios";
import axiosInstance from "./axiosInstance";

// 1
export async function getTotalPopulation (){
    const res = await axiosInstance.get('/getTotalPopulation')
    console.log(res.data, "In api file")
    if(res.data.success){

      return  res.data.tpoplation
    }
}

// 4
export async function getTotalNumberOfCountries(){
    console.log("#############")
    const res = await axiosInstance.get('/getTotalNumberOfCountries')
    if(res.data.success){
        return res.data.countryCount
    }
}

// 2
export async function getTopMostPopulatedCountry(){
    const res = await axiosInstance.get('/getTopMostPopulatedCountry')
    if(res.data.success){
        return res.data.countries
    }
}

// 3
export async function getTopLeastPopulatedCountry(){
    const res = await axiosInstance.get('/getTopLeastPopulatedCountry')
    if(res.data.success){
        return res.data.countries
    }
}

// 5
export async function getAvgPopulationOfAllCountries(){
    const res = await axiosInstance.get('/getAvgPopulationOfAllCountries')
    if(res.data.success){
        return res.data.averagePopulation
    }
}

// 6
export async function getTotalPopulationByContinent(){
    const res = await axiosInstance.get('/getTotalPopulationByContinent')
    if(res.data.success){
        return res.data.continents
    }
}

// 7
export async function getCountriesWithPopulationGreaterThanx(x) {
    try {
        const res = await axiosInstance.get(
            `/getCountriesWithPopulationGreaterThanx?x=${x}`
        );

        console.log("API Response:", res.data);

        if (res.data.success) {
            return res.data.countries;
        }

        return [];
    } catch (error) {
        console.log("API Error:", error);
        throw error;
    }
}

// 8
export async function getCountriesWithPopulationLessThanx(x) {
    try {
        const res = await axiosInstance.get(
            `/getCountriesWithPopulationLessThanx?x=${x}`
        );

        console.log("Response:", res.data);

        if (res.data.success) {
            return res.data.countries;
        }

        return [];
    } catch (error) {
        console.log("Error:", error.response?.data || error);
        return [];
    }
}

// 9
export async function getPopulationOfSepCountry(countryName) {
    try {
        const res = await axiosInstance.get(
            `/getPopulationOfSepCountry?countryName=${countryName}`
        );

        console.log("Response:", res.data);

        if (res.data.success) {
            return res.data.countries;
        }

        return [];
    } catch (error) {
        console.log("API Error:", error.response?.data || error);
        return [];
    }
}

// 10
export async function getOfficialLangSpokenCountry(countryName) {
    try {
        const res = await axiosInstance.get(
            `/getOfficialLangSpokenCountry?countryName=${countryName}`
        );

        if (res.data.success) {
            return res.data.languages;
        }

        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
}

// 11
export async function getTotalNoOfLangSpokenWorldwide() {
    try {
        const res = await axiosInstance.get(
            "/getTotalNoOfLangSpokenWorldwide"
        );

        if (res.data.success) {
            return res.data.totallanguages;
        }

        return 0;
    } catch (error) {
        console.log(error);
        return 0;
    }
}

// 12
export async function getTopMostSpokenLangWordwide() {
    try {
        const res = await axiosInstance.get(
            "/getTopMostSpokenLangWordwide"
        );

        if (res.data.success) {
            return res.data.data;
        }

        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
}

// 13
export async function getCountriesGDPPerCapita() {
    try {
        const res = await axiosInstance.get(
            "/getCountriesGDPPerCapita"
        );

        if (res.data.success) {
            return res.data.data;
        }

        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
}

// 14
export async function getAveLifeOfAllCountries() {
    try {
        const res = await axiosInstance.get(
            "/getAveLifeOfAllCountries"
        );

        if (res.data.success) {
            return res.data.averagelifeexpectancy;
        }

        return null;
    } catch (error) {
        console.log(error);
        return null;
    }
}

// 15
export async function getCounteriesHighestLifeExpectancy() {
    try {
        const res = await axiosInstance.get(
            "/getCounteriesHighestLifeExpectancy"
        );

        if (res.data.success) {
            return res.data.data;
        }

        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
}

// 16
export async function getCountriesLowestLifeExpectancy() {
    try {
        const res = await axiosInstance.get(
            "/getCountriesLowestLifeExpectancy"
        );

        if (res.data.success) {
            return res.data.data;
        }

        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
}

// 17
export async function getInfoAboutSpecificCity(cityName) {
    try {
        const res = await axiosInstance.get(
            `/getInfoAboutSpecificCity/${cityName}`
        );

        if (res.data.success) {
            return res.data.data;
        }

        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
}

// 18
export async function getLargestCitiesByPopulation() {
    try {
        const res = await axiosInstance.get(
            "/getLargestCitiesByPopulation"
        );

        if (res.data.success) {
            return res.data.data;
        }

        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
}

// 19
export async function getTotalNoOfCitiesInDatabase() {
    try {
        const res = await axiosInstance.get(
            "/getTotalNoOfCitiesInDatabase"
        );

        if (res.data.success) {
            return res.data.totalCities;
        }

        return 0;
    } catch (error) {
        console.log(error);
        return 0;
    }
}