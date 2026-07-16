import "./SearchBar.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch, FaMapMarkerAlt } from "react-icons/fa";

function SearchBar() {

    const navigate = useNavigate();

    const [title, setTitle] = useState("");

    const [location, setLocation] = useState("");

    const handleSearch = () => {

        const params = new URLSearchParams();

        if (title.trim()) {

            params.append("title", title);

        }

        if (location.trim()) {

            params.append("location", location);

        }

        navigate(`/jobs?${params.toString()}`);

    };

    return (

        <section className="search-section">

            <div className="container">

                <div className="search-card">

                    <div className="search-input">

                        <FaSearch className="search-icon" />

                        <input
                            type="text"
                            placeholder="Job Title (Java Developer, React Developer...)"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />

                    </div>

                    <div className="search-input">

                        <FaMapMarkerAlt className="search-icon" />

                        <input
                            type="text"
                            placeholder="Location"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />

                    </div>

                    <button

                        className="search-btn"

                        onClick={handleSearch}

                    >

                        Search Jobs

                    </button>

                </div>

            </div>

        </section>

    );

}

export default SearchBar;