import React from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import Hero from '../components/home/Hero';
import SportCategories from '../components/home/SportCategories';
import ProchainEvenements from '../components/home/ProchainEvenements';
import CarteInteractive from '../components/home/CarteInteractive';
import ClubsPopulaires from '../components/home/ClubsPopulaires';
import Partenaires from '../components/home/Partenaires';
import DownloadCTA from '../components/home/DownloadCTA';
import Temoignages from '../components/home/Temoignages';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <SportCategories />
        <CarteInteractive />
        <ClubsPopulaires />
        <ProchainEvenements />
        <Temoignages />
        <Partenaires />
        <DownloadCTA />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
