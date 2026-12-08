import { useState } from 'react';
import { useScrollReveal } from './hooks/useScrollReveal';
import Navbar from './components/Navbar';
import MobileDrawer from './components/MobileDrawer';
import Hero from './components/Hero';
import OurStory from './components/OurStory';
import SignatureFlan from './components/SignatureFlan';
import Gallery from './components/Gallery';
import OrderCta from './components/OrderCta';
import Footer from './components/Footer';
import GalleryModal from './components/GalleryModal';
import FloatingOrderButton from './components/FloatingOrderButton';

export default function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState(null);

  useScrollReveal();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenDrawer={() => setIsDrawerOpen(true)} />

      <main className="flex-1">
        <Hero />
        <OurStory />
        <SignatureFlan />
        <Gallery onSelectImage={setSelectedGalleryItem} />
        <OrderCta />
      </main>

      <Footer />

      <FloatingOrderButton />

      <GalleryModal
        item={selectedGalleryItem}
        onClose={() => setSelectedGalleryItem(null)}
      />

      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}
