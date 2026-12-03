"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Nav from "../../components/Nav";
import { firstNameOnly } from "../../lib/displayName";
import { styleOptions } from "../../lib/instructorOptions";
import { supabase } from "../../lib/supabase";

type Instructor = {
  id: string;
  name: string;
  country: string | null;
  location: string | null;
  categories: string[] | null;
  bio: string | null;
  hourly_rate: number | null;
  service_areas: string[] | null;
  headshot_url: string | null;
  approved: boolean;
};

function includesText(value: string | null | undefined, query: string) {
  return String(value || "").toLowerCase().includes(query.toLowerCase());
}

function hasMatch(values: string[] | null | undefined, query: string) {
  return (values || []).some((value) => includesText(value, query));
}

function InstructorResults() {
  const searchParams = useSearchParams();
  const [style, setStyle] = useState(searchParams.get("style") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [country,setCountry]=useState(searchParams.get("country") || "");
  const [sortBy, setSortBy] = useState("name");
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadInstructors() {
      const { data, error: requestError } = await supabase
        .from("instructors")
        .select("id,name,country,location,categories,bio,hourly_rate,service_areas,headshot_url,approved")
        .eq("approved", true)
        .order("name", { ascending: true });

      if (requestError) {
        setError(requestError.message);
      } else {
        setInstructors(data || []);
      }

      setLoading(false);
    }

    loadInstructors();
  }, []);

  const filteredInstructors = useMemo(() => {
    const filtered = instructors.filter((instructor) => {
      const styleMatches = style
        ? hasMatch(instructor.categories, style)
        : true;
      const locationMatches = location
        ? [instructor.location,instructor.country,...(instructor.service_areas || [])].some(area=>location.split(",").every(part=>includesText(area,part.trim())))
        : true;

      return styleMatches && locationMatches && (!country || instructor.country === country || (instructor.service_areas || []).some(area=>area.endsWith(", "+country)));
    });

    return [...filtered].sort((left, right) => {
      if (sortBy === "rate" && country && ["Australia","New Zealand"].includes(country)) {
        return (left.hourly_rate || 0) - (right.hourly_rate || 0);
      }

      return left.name.localeCompare(right.name);
    });
  }, [instructors, location, sortBy, style, country]);

  function clearFilters() {
    setStyle("");
    setLocation("");
    setCountry("");
  }

  return (
    <main className="directoryPage">
      <Nav />

      <section className="directorySearch">
        <select
          aria-label="Style"
          value={style}
          onChange={(event) => setStyle(event.target.value)}
        >
          <option value="">Style</option>
          {styleOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <input aria-label="City or region" placeholder="City, region or suburb" value={location} onChange={event=>setLocation(event.target.value)}/> 
        <select aria-label="Country" value={country} onChange={event=>setCountry(event.target.value)}><option value="">All countries</option>{Array.from(new Set(instructors.flatMap(i=>[i.country,...(i.service_areas||[]).filter(a=>a.split(",").length>=3).map(a=>a.split(",").pop()?.trim())]).filter((x):x is string=>Boolean(x)))).sort().map(x=><option key={x} value={x}>{x}</option>)}</select>


      </section>

      <section className="directoryLayout">
        <aside className="filterPanel">
          <label>
            Styles
            <select value={style} onChange={(event) => setStyle(event.target.value)}>
              <option value="">All styles</option>
              {styleOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <button className="btn fullButton" type="button" onClick={clearFilters}>
            Clear filters
          </button>


        </aside>

        <section className="directoryResults">
          <div className="resultsToolbar">
            <span>
              {loading
                ? "Loading instructors"
                : `Showing ${filteredInstructors.length} of ${instructors.length} results`}
            </span>
            <label>
              Sort by
              <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                <option value="name">Name</option>
                {["Australia","New Zealand"].includes(country) && <option value="rate">Rate</option>}
              </select>
            </label>
          </div>

          {error && <p className="formMessage error">{error}</p>}

          {!loading && filteredInstructors.length === 0 && !error && (
            <section className="emptyState">
              <h2>No matching instructors yet</h2>
              <p>
                Try a broader style or location, or post a request and we can help
                find suitable instructors.
              </p>
              <a className="btn" href="/post-job">
                Post a request
              </a>
            </section>
          )}

          <div className="directoryGrid">
            {filteredInstructors.map((instructor) => (
              <a className="directoryCard" href={`/instructors/${instructor.id}`} key={instructor.id}>
                {instructor.headshot_url ? (
                  <img alt={firstNameOnly(instructor.name)} src={instructor.headshot_url} />
                ) : (
                  <div className="directoryAvatar">{firstNameOnly(instructor.name).slice(0, 1)}</div>
                )}

                <h2>{firstNameOnly(instructor.name)}</h2>
                <p className="directoryLocation">
                  {instructor.location || "Location available on request"}
                </p>
                <p>{instructor.categories?.join(", ") || "Instructor"}</p>
                {instructor.hourly_rate && ["Australia","New Zealand"].includes(instructor.country || "") ? <strong>From {instructor.country === "New Zealand" ? "NZD" : "AUD"} {instructor.hourly_rate}/hr</strong> : null}
              </a>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

export default function Instructors() {
  return (
    <Suspense fallback={<main className="container"><Nav /><p>Loading instructors...</p></main>}>
      <InstructorResults />
    </Suspense>
  );
}
