import "./Sidebar.css";

import { useState } from "react";

function Sidebar({ onFilter }) {

    const [title, setTitle] = useState("");

    const [location, setLocation] = useState("");

    const [company, setCompany] = useState("");

    const applyFilters = () => {

        onFilter({
            title,
            location,
            company
        });

    };

    const clearFilters = () => {

        setTitle("");
        setLocation("");
        setCompany("");

        onFilter({
            title: "",
            location: "",
            company: ""
        });

    };

    return (

        <aside className="sidebar">

            <h2>

                Filter Jobs

            </h2>

            <div className="filter-group">

                <label>

                    Job Title

                </label>

                <input
                    type="text"
                    placeholder="Java Developer"
                    value={title}
                    onChange={(e)=>setTitle(e.target.value)}
                />

            </div>

            <div className="filter-group">

                <label>

                    Location

                </label>

                <input
                    type="text"
                    placeholder="Mumbai"
                    value={location}
                    onChange={(e)=>setLocation(e.target.value)}
                />

            </div>

            <div className="filter-group">

                <label>

                    Company

                </label>

                <input
                    type="text"
                    placeholder="Google"
                    value={company}
                    onChange={(e)=>setCompany(e.target.value)}
                />

            </div>

            <button
                className="filter-btn"
                onClick={applyFilters}
            >

                Apply Filters

            </button>

            <button
                className="clear-btn"
                onClick={clearFilters}
            >

                Clear Filters

            </button>

        </aside>

    );

}

export default Sidebar;