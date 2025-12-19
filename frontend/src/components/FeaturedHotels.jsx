import "./FeaturedHotels.css";
import HotelCard from "./HotelCard";

// Demo hotels data (will be removed after making backend)
import featuredHotels from "../assets/demo_hotels_data";
import { useEffect, useState } from "react";
import api from "../api/api"
function FeaturedHotels() {
    const Base_url = import.meta.env.VITE_API_BASE_URL;
    const [data,setData] = useState([])
    async function getData() {
        const res = await api.get(`${Base_url}/hotels/hotels`)
        console.log(res.data.data)
        setData(res?.data?.data?.hotels || [])
    }
    useEffect(()=>{
        getData()
    },[])
    return (
        <section id="featured-hotels">
            <h1>Featured Hotels</h1>
            <p>Find the best hotels across the world</p>
            <div id="hotels-grid">
                {
                    data?.map((hotelData, index) => {
                        return <HotelCard key={index} data={hotelData} />
                    })
                }
            </div>
        </section>
    )
}

export default FeaturedHotels;