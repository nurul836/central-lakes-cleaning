import { useState, useEffect } from "react";
import { services, towns, business } from "./data.ts";
export function Quote() {
  const [status, set] = useState("");
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    for (const key of ["service", "area"]) {
      let val = params.get(key);
      let el = document.getElementById(key) as HTMLSelectElement;
      if (val && Array.from(el.options).some((o) => o.value === val))
        el.value = val;
    }
    const d = document.getElementById("date") as HTMLInputElement;
    d.min = new Date().toLocaleDateString("sv-SE", {
      timeZone: "Pacific/Auckland",
    });
  }, []);
  return (
    <form
      className="wrap section"
      onChange={() => set("")}
      onSubmit={(e) => {
        e.preventDefault();
        set(
          "Details checked. This preview has not sent your request. Call " +
            business.phone +
            " for a real quote.",
        );
      }}
    >
      <p>
        Preview only. Use sample details. Nothing is sent or saved. All fields
        are required except additional requirements.
      </p>
      <label>
        Full name
        <input
          required
          autoComplete="name"
          pattern=".*\S.*"
          title="Enter your name"
        />
      </label>
      <label>
        Email
        <input type="email" required autoComplete="email" />
      </label>
      <label>
        Phone number
        <input
          type="tel"
          required
          autoComplete="tel"
          pattern="(?=(?:[^0-9]*[0-9]){7,15}[^0-9]*$)[0-9 +\(\)\-]+"
          title="Enter a phone number with 7 to 15 digits"
        />
      </label>
      <label>
        Service
        <select required id="service">
          <option value="">Choose a service</option>
          {services.map((x) => (
            <option key={x.path} value={x.path}>
              {x.title}
            </option>
          ))}
        </select>
      </label>
      <label>
        Property location
        <select required id="area">
          <option value="">Choose a location</option>
          {towns.map((x, i) => (
            <option key={x} value={i}>
              {x}
            </option>
          ))}
        </select>
      </label>
      <label>
        Property type
        <select required>
          <option value="">Choose a type</option>
          {[
            "House",
            "Apartment",
            "Holiday rental",
            "Workplace",
            "Building site",
            "Other",
          ].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      {["Bedrooms", "Bathrooms"].map((x) => (
        <label key={x}>
          {x}
          <input required type="number" min="0" placeholder="0 if none" />
        </label>
      ))}
      <label>
        Preferred cleaning date
        <input required type="date" id="date" />
      </label>
      <label className="full">
        Additional requirements
        <textarea rows={4} />
      </label>
      <button className="btn">Check quote details</button>
      <p role="status">{status}</p>
    </form>
  );
}
