
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Section } from './components/Section';
import { Card } from './components/Card';
import { StatCard } from './components/StatCard';
import { StyledTable } from './components/StyledTable';
import { SummaryGenerator } from './components/SummaryGenerator';
import { Map } from './components/Map';
import { AnalysisModal } from './components/AnalysisModal';
import { 
  BookOpenIcon, DollarSignIcon, HeartPulseIcon,
  HomeIcon, LightbulbIcon, RssIcon, SmileIcon, UsersIcon, WifiIcon,
} from './components/IconComponents';
import { REPORT_TEXT } from './constants';
import { TableData1, TableData2, TableData3, SdgData } from './constants';
import { analyzeSdgContribution } from './services/geminiService';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [modalTitle, setModalTitle] = useState<string>('');

  const handleSdgAnalysis = useCallback(async (rowData: (string | React.ReactNode)[]) => {
    const [pillar, sdgs] = rowData;
    if (typeof pillar !== 'string' || typeof sdgs !== 'string') return;

    setModalTitle(`AI Analysis: ${pillar}`);
    setAnalysisResult('');
    setAnalysisError(null);
    setIsAnalyzing(true);
    setIsModalOpen(true);

    try {
      const result = await analyzeSdgContribution(pillar, sdgs, rowData[2] as string);
      setAnalysisResult(result);
    } catch (e) {
      setAnalysisError('Failed to generate AI analysis. Please try again.');
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  }, []);


  return (
    <div className="min-h-screen bg-slate-900 text-slate-300">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <Hero />
        
        <SummaryGenerator reportText={REPORT_TEXT} />

        <Section id="vision" title="Strategic Vision: India's High-Impact, Low-Latency Paradigm">
          <p className="mb-4 text-lg">India's social and economic development operates under a fundamental premise of scalability and efficiency. The central government thesis is that the sustainability and universality of services depend on drastically minimizing transaction costs and maximizing reach through digital infrastructure. This architecture aims to achieve high social impact with low bureaucratic and financial latency.</p>
          <h3 className="text-3xl font-semibold text-cyan-400 mb-3 tracking-wide">The Scalable Development Thesis and the "Digital Stack"</h3>
          <p className="mb-4">The primary driver of efficiency is the Direct Benefit Transfer (DBT) system, anchored in the universal biometric identity Aadhaar. Aadhaar has established a unique digital profile for over a billion people, serving as the pillar of governance efficiency. However, this has ignited a debate about centralization vs. transparency. The macroeconomic efficiency must be weighed against the microeconomic risk of exclusion, especially in rural populations.</p>
          <StyledTable headers={["National Program", "Primary Sector", "SDG (Alignment)", "Key Cost Strategy"]} data={TableData1} />
        </Section>
        
        <Section id="digitalization" title="Inclusive Digitalization Pillar: Low Cost, Universal Access">
          <p className="mb-6 text-lg">India's digitalization strategy aims to overcome interconnected systemic barriers: access infrastructure, usability for low-literacy users, and identity efficiency.</p>
          <div className="grid md:grid-cols-2 gap-8">
            <Card
              icon={<WifiIcon />}
              title="Rural Access: The PM-WANI Model"
              description="A crucial government initiative to accelerate affordable internet services through public Wi-Fi Hotspots. Its low-cost feature lies in its decentralization, outsourcing deployment to small entrepreneurs."
            />
            <Card
              icon={<SmileIcon />}
              title="Overcoming Literacy: Conversational AI"
              description="Multilingual Conversational AI agents ensure usability of public services for populations dependent on oral communication, neutralizing the literacy barrier for e-governance."
            />
          </div>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard label="PM-WANI Hotspots Installed" value="333,300" />
            <StatCard label="Total Hotspots Deployed" value="380,112" />
            <StatCard label="Data Provider Aggregators" value="205" />
            <StatCard label="Active Application Providers" value="112" />
          </div>
          <Map />
        </Section>

        <Section id="sanitation" title="Sustainable Sanitation and Waste Management (SBM-G Phase II)">
          <p className="mb-6 text-lg">The Swachh Bharat Mission (SBM) is now in Phase II, focusing on ensuring the sustainability of Open Defecation Free (ODF) status and addressing solid and liquid waste management.</p>
          <StyledTable headers={["Model", "Initial Cost (Relative)", "Maintenance (Complexity)", "Waste Outcome", "Suitability for Indian Context"]} data={TableData2} />
        </Section>

        <Section id="health" title="Preventive Health and Nutrition at the Community Base">
          <p className="mb-6 text-lg">The Indian system leverages two low-cost community cadres to deliver primary care and nutrition: ASHAs and Anganwadi centers.</p>
           <div className="grid md:grid-cols-2 gap-8">
            <Card
              icon={<HeartPulseIcon />}
              title="The ASHA Cadre"
              description="Accredited Social Health Activists are community health workers compensated via performance-based incentives. Their role is expanding from perinatal care to include screening for Non-Communicable Diseases (NCDs)."
            />
            <Card
              icon={<HomeIcon />}
              title="Nutrition and the Anganwadi Model"
              description="Rural childcare centers providing preschool education, health services, and supplementary meals. They now integrate Community Kitchen Gardens for a low-cost, high-impact nutrition solution."
            />
          </div>
        </section>
        
        <Section id="empowerment" title="Education and Local Economic Empowerment">
           <p className="mb-6 text-lg">Inclusive growth requires that digitalization and capacity building translate into real economic opportunities and social upliftment.</p>
           <StyledTable headers={["Indicator", "Key Metric", "Impact on Rural Women", "Strategic Implication"]} data={TableData3} />
           <div className="mt-8 grid md:grid-cols-2 gap-8">
              <Card
                icon={<BookOpenIcon />}
                title="Inclusive Education via Gamification"
                description="Leveraging digital tools and mobile apps with gamification to make learning Indian languages interactive, fun, and culturally relevant for children in rural contexts."
              />
               <Card
                icon={<RssIcon />}
                title="Digital Wave: ONDC and Cooperativism"
                description="The Open Network for Digital Commerce (ONDC) is an open protocol, not a platform, allowing India's 620,000+ cooperatives to digitize and gain global scale without being monopolized by large e-commerce platforms."
              />
           </div>
        </Section>

        <Section id="funding" title="Funding Strategy and Actionable Recommendations">
          <p className="mb-6 text-lg">To ensure sustainability, it's essential to identify funding gaps and strategically mobilize international capital, complementing government subsidies.</p>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card
                icon={<DollarSignIcon />}
                title="Funding Gaps Analysis"
                description="The main challenge is long-term behavioral and operational sustainability, requiring capital for decentralized models and continuous investment in human capital (ASHA training, cooperative capacity building)."
              />
               <Card
                icon={<UsersIcon />}
                title="International Financing and PPPs"
                description="Opportunities exist for direct community funding (e.g., Japan's APC Program) and Public-Private Partnerships with large foundations and corporate entities to test innovative solutions."
              />
              <Card
                icon={<LightbulbIcon />}
                title="Strategic Recommendations"
                description="Prioritize digital interoperability, invest in the circular economy of sanitation, and strengthen community human capital through dedicated funds for training and incentives."
              />
           </div>
        </Section>
        
        <Section id="sdg" title="Strategic Alignment with the 17 Sustainable Development Goals (SDGs)">
          <p className="mb-6 text-lg">The analyzed low-cost, high-impact programs are intrinsically linked to the 17 SDGs of the UN 2030 Agenda, promoting holistic and sustainable development.</p>
          <StyledTable 
            headers={["Low-Cost Policy Pillar", "SDGs", "Direct Contribution", "AI Analysis"]} 
            data={SdgData} 
            isSdgTable={true}
            onAnalyze={handleSdgAnalysis}
          />
        </Section>
        
        <footer className="text-center py-12 mt-12 border-t border-slate-700">
          <p className="text-slate-400">National Strategy 2030: An Interactive Analysis</p>
        </footer>
      </main>

      <AnalysisModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalTitle}
        isLoading={isAnalyzing}
        result={analysisResult}
        error={analysisError}
      />
    </div>
  );
};

export default App;
