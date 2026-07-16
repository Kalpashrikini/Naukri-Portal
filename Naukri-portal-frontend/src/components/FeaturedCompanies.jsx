import "./FeaturedCompanies.css";

import google from "../assests/companies/google.png";
import microsoft from "../assests/companies/microsoft.png";
import amazon from "../assests/companies/amazon.png";
import tcs from "../assests/companies/tcs.webp";
import infosys from "../assests/companies/infosys.jpg";
import accenture from "../assests/companies/accenture.webp";

const companies = [

    {
        id: 1,
        name: "Google",
        logo: google,
        jobs: "250+ Jobs"
    },

    {
        id: 2,
        name: "Microsoft",
        logo: microsoft,
        jobs: "180+ Jobs"
    },

    {
        id: 3,
        name: "Amazon",
        logo: amazon,
        jobs: "320+ Jobs"
    },

    {
        id: 4,
        name: "TCS",
        logo: tcs,
        jobs: "500+ Jobs"
    },

    {
        id: 5,
        name: "Infosys",
        logo: infosys,
        jobs: "420+ Jobs"
    },

    {
        id: 6,
        name: "Accenture",
        logo: accenture,
        jobs: "210+ Jobs"
    }

];

function FeaturedCompanies() {

    return (

        <section className="featured-companies">

            <div className="container">

                <div className="section-title">

                    <h2>

                        Top Companies Hiring

                    </h2>

                    <p>

                        Apply to India's leading companies

                    </p>

                </div>

                <div className="company-grid">

                    {

                        companies.map(company => (

                            <div

                                key={company.id}

                                className="company-card"

                            >

                                <img

                                    src={company.logo}

                                    alt={company.name}

                                />

                                <h3>

                                    {company.name}

                                </h3>

                                <p>

                                    {company.jobs}

                                </p>

                            </div>

                        ))

                    }

                </div>

            </div>

        </section>

    );

}

export default FeaturedCompanies;