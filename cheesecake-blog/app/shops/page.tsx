"use client";

import { useState } from "react";

export default function Shops() {
    // Default to lower manhattan
    const defaultLat = 40.723751;
    const defaultLng = -73.993358;
    const bboxOffset = 0.02; // Roughly a 2-3 mile radius for the view box

    const [lat, setLat] = useState(defaultLat);
    const [lng, setLng] = useState(defaultLng);
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [usingUserLocation, setUsingUserLocation] = useState(false);

    const requestLocation = () => {
        setLoading(true);
        setErrorMsg("");

        if (!navigator.geolocation) {
            setErrorMsg("Geolocation is not supported by your browser.");
            setLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLat(position.coords.latitude);
                setLng(position.coords.longitude);
                setUsingUserLocation(true);
                setLoading(false);
            },
            (error) => {
                console.error("Error getting location: ", error);
                setErrorMsg("Could not detect your location. Please ensure permissions are granted.");
                setLoading(false);
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
        );
    };

    // Calculate the bounding box for the iframe
    const minLon = lng - bboxOffset;
    const maxLon = lng + bboxOffset;
    const minLat = lat - bboxOffset;
    const maxLat = lat + bboxOffset;

    const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${minLon}%2C${minLat}%2C${maxLon}%2C${maxLat}&layer=mapnik&marker=${lat}%2C${lng}`;

    return (
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-32">
            <div className="text-center mb-16">
                <h1 className="font-playfair text-5xl md:text-7xl italic text-gold mb-6">Local Sanctuaries</h1>
                <p className="font-lato text-text/80 text-lg max-w-2xl mx-auto font-light leading-relaxed mb-10">
                    For the days you do not feel like maintaining a water bath. Find nearby establishments that treat cheesecake with the reverence it deserves.
                </p>

                <button
                    onClick={requestLocation}
                    disabled={loading}
                    className="font-lato uppercase tracking-[0.2em] text-xs px-8 py-4 border border-gold text-gold hover:bg-gold hover:text-background transition-all duration-300 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? "Locating..." : "Find Shops Near Me"}
                </button>

                {errorMsg && (
                    <p className="text-red-400 mt-4 font-lato text-sm">{errorMsg}</p>
                )}
            </div>

            <div className="w-full h-[600px] border border-white/10 rounded-lg overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-1000">
                <iframe
                    key={mapSrc} // Force re-render when src changes
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    scrolling="no"
                    marginHeight={0}
                    marginWidth={0}
                    src={mapSrc}
                ></iframe>

                {/* Dark overlay for map to match theme until hover */}
                <div className="absolute inset-0 bg-background/50 mix-blend-color pointer-events-none transition-opacity duration-1000 group-hover:opacity-0"></div>
            </div>

            <div className="mt-12 text-center font-lato text-sm text-text/60 italic">
                {usingUserLocation
                    ? "* Map is centered on your current location."
                    : "* Map defaults to our favorite spots in Lower Manhattan."
                }
            </div>
        </div>
    );
}
