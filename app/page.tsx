'use client';

import SmoothScroll from '@/components/layout/SmoothScroll';
import Nav from '@/components/layout/Nav';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import VRJourneySection from '@/components/sections/VRJourneySection';
import PresenceSection from '@/components/sections/PresenceSection';
import ImmersionSection from '@/components/sections/ImmersionSection';
import SpatialSection from '@/components/sections/SpatialSection';
import BroadcastSection from '@/components/sections/BroadcastSection';
import AdvertisingSection from '@/components/sections/AdvertisingSection';
import FutureSection from '@/components/sections/FutureSection';
import EmotionalClose from '@/components/sections/EmotionalClose';
import WaitlistSection from '@/components/sections/WaitlistSection';

export default function Home() {
  return (
    <SmoothScroll>
      <Nav />
      <main>
        <HeroSection />
        <VRJourneySection />
        <PresenceSection />
        <ImmersionSection />
        <SpatialSection />
        <BroadcastSection />
        <AdvertisingSection />
        <FutureSection />
        <EmotionalClose />
        <WaitlistSection />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
