import Footer from "../components/common/Footer";
import Navbar from "../components/common/Navbar";

function MainLayout({ children }) {
    return (
        <>
            <Navbar />

            <main className="pt-20">
                {children}
            </main>

            <Footer />
        </>
    );
}

export default MainLayout;