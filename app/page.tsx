"use client";

import { FormEvent, useState } from "react";
import Footer from "../components/Footer";
import Nav from "../components/Nav";
import { serviceAreaOptions, styleOptions } from "../lib/instructorOptions";
import { organizationJsonLd, websiteJsonLd } from "../lib/seo";

export default function Home() {
  const [style, setStyle] = useState("");
  const [location, setLocation] = useState("");
  const [locationStatus, setLocationStatus] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const params = new URLSearchParams();
    if (style) params.set("style", style);
    if (location) params.set("location", location);

    window.location.href = `/instructors${params.toString() ? `?${params}` : ""}`;
  }

  function useCurrentLocation() {
    if (!navigator.geolocation) {
      setLocationStatus("Location is not available in this browser.");
      return;
    }

    setLocationStatus("Finding your location...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude.toFixed(5);
        const longitude = position.coords.longitude.toFixed(5);
        setLocation(`${latitude}, ${longitude}`);
        setLocationStatus("");
      },
      () => {
        setLocationStatus("Could not access your current location.");
      }
    );
  }

  return (
    <main className="home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([organizationJsonLd, websiteJsonLd]),
        }}
      />
      <Nav />

      <section className="hero">
        <div className="heroText">
          <h1>Find the right instructor.</h1>
          <p>
            An online community connecting clients with a diverse array of
            instructors, trainers, coaches, guides, and teachers.
          </p>
        </div>

        </section>

      <form className="searchBar" onSubmit={onSubmit}>
        <select
          aria-label="Style"
          value={style}
          onChange={(event) => setStyle(event.target.value)}
        >
          <option value="">Style</option>
          {styleOptions.map((style) => (
            <option key={style} value={style}>
              {style}
            </option>
          ))}
        </select>
        <input
          list="home-service-areas"
          placeholder="Location"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
        />
        <datalist id="home-service-areas">
          {serviceAreaOptions.map((suburb) => (
            <option key={suburb} value={suburb} />
          ))}
        </datalist>
        <button
          aria-label="Use current location"
          className="locationIcon"
          type="button"
          onClick={useCurrentLocation}
        >
          ⌖
        </button>
        <button aria-label="Search instructors" className="searchSubmit" type="submit">
          →
        </button>
      </form>
      {locationStatus && <p className="searchStatus">{locationStatus}</p>}
      <section className="journeySection"><h2>Learn something. Experience something.</h2><div className="journeyGrid"><a className="journeyCard" href="/site-preview/lessons.html"><img src="/category-instructors.webp" alt="" /><div><h3>Lessons</h3><p>Learn a new skill or develop your technique.</p><span className="btn">Explore lessons →</span></div></a><a className="journeyCard" href="/site-preview/experiences.html"><img src="/hero-group-experiences.webp" alt="" /><div><h3>Experiences</h3><p>Bring people together for something memorable.</p><span className="btn">Explore experiences →</span></div></a></div></section><Footer />
    </main>
  );
}
