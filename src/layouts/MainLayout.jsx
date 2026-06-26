import Footer from "../components/common/Footer";
import Navbar from "../components/common/Navbar";
import ScrollToTop from "../components/common/ScrollToTop";

function MainLayout({ children }) {
    return (
        <>
            <Navbar />

            <main className="pt-20">
                {children}
            </main>

            <Footer />

            <ScrollToTop />
        </>
    );
}

export default MainLayout;