import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout() {

    return (

        <>

            <Navbar />

            <main
                style={{
                    minHeight: "calc(100vh - 160px)"
                }}
            >
                <Outlet />
            </main>

            <Footer />

        </>

    );

}

export default MainLayout;