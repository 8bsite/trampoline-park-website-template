import A from '@/components/sections/A';
import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Zones from '@/components/sections/Zones';
import Airtime from '@/components/sections/Airtime';
import Sessions from '@/components/sections/Sessions';
import Parties from '@/components/sections/Parties';
import Landing from '@/components/sections/Landing';
import League from '@/components/sections/League';
import Rules from '@/components/sections/Rules';
import Prices from '@/components/sections/Prices';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Nav />
      <main id="main">
        <Opening />
        <Zones />
        <Airtime />
        <Sessions />
        <Parties />
        <Landing />
        <League />
        <Rules />
        <Prices />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
