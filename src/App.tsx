import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PatientToPitchVisualizer from './components/PatientToPitchVisualizer';
import AmbientScribeSimulator from './components/AmbientScribeSimulator';
import WearableSyncMatrix from './components/WearableSyncMatrix';
import DataverseCopilotStudio from './components/DataverseCopilotStudio';
import RoiCalculator from './components/RoiCalculator';
import PricingSection from './components/PricingSection';
import BrandStudio from './components/BrandStudio';
import Footer from './components/Footer';
import DemoBookingModal from './components/DemoBookingModal';
import MasterBlueprintViewer from './components/MasterBlueprintViewer';

export default function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState<boolean>(false);
  const [isBlueprintModalOpen, setIsBlueprintModalOpen] = useState<boolean>(false);
  const [selectedPricingTier, setSelectedPricingTier] = useState<string>('');

  const handleOpenDemo = (tier?: string) => {
    setSelectedPricingTier(tier || '');
    setIsDemoModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#050608] text-slate-100 font-sans antialiased selection:bg-cyan-500/30 selection:text-cyan-200 relative overflow-x-hidden">
      
      {/* AMBIENT BACKGROUND GLOW FX & IMMERSIVE GRID */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[550px] h-[550px] bg-cyan-500/10 rounded-full blur-[160px]" />
        <div className="absolute top-1/4 -left-40 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[160px]" />
        <div className="absolute top-2/3 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[180px]" />
        <div className="absolute bottom-10 left-1/3 w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-[170px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b0f_1px,transparent_1px),linear-gradient(to_bottom,#1e293b0f_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_75%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* TOP NAVIGATION */}
      <Navbar
        onOpenDemo={() => handleOpenDemo()}
        onOpenBlueprint={() => setIsBlueprintModalOpen(true)}
      />

      {/* HERO SECTION */}
      <HeroSection
        onOpenDemo={() => handleOpenDemo()}
        onOpenBlueprint={() => setIsBlueprintModalOpen(true)}
      />

      {/* 5-STAGE PATIENT-TO-PITCH VISUALIZER */}
      <PatientToPitchVisualizer
        onOpenDemo={() => handleOpenDemo()}
      />

      {/* AMBIENT VOICE SCRIBE ENGINE SIMULATOR */}
      <AmbientScribeSimulator />

      {/* WEARABLE & TELEMETRY INTEGRATION MATRIX */}
      <WearableSyncMatrix />

      {/* DATAVERSE TABLES, AZURE AI & COPILOT INTEGRATION HUB */}
      <DataverseCopilotStudio />

      {/* FINANCIAL & CLINIC CAPACITY ROI CALCULATOR */}
      <RoiCalculator
        onOpenDemo={() => handleOpenDemo()}
      />

      {/* SOLUTION PRICING & MANAGED RETAINERS */}
      <PricingSection
        onOpenDemo={(tier) => handleOpenDemo(tier)}
      />

      {/* VECTOR BRAND IDENTITY & DESIGN STUDIO */}
      <BrandStudio />

      {/* FOOTER */}
      <Footer
        onOpenDemo={() => handleOpenDemo()}
        onOpenBlueprint={() => setIsBlueprintModalOpen(true)}
      />

      {/* DEMO BOOKING MODAL */}
      <DemoBookingModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        initialTier={selectedPricingTier}
      />

      {/* MASTER BLUEPRINT & STRATEGY VIEWER */}
      <MasterBlueprintViewer
        isOpen={isBlueprintModalOpen}
        onClose={() => setIsBlueprintModalOpen(false)}
      />

    </div>
  );
}
