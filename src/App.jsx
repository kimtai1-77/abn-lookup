
import { Homepage } from '@/components/pages/Homepage.jsx';
import { NavbarModal } from '@/components/modals/NavbarModal.jsx';
import { Footer } from '@/components/modals/Footer.jsx';
import './App.css';
function App() {
  return (
    <>
      <NavbarModal />
      <main id="top">
        <Homepage />
      </main>
      <Footer />
    </>
  );
}

export default App;