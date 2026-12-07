import Hero from './components/Hero.jsx';
import Footer from './components/Footer.jsx';
import {
  ExecutiveSummary,
  Context,
  Pains,
  Competitors,
  Benchmark,
  DeepDive,
} from './sections/Overview.jsx';
import Findings from './sections/Findings.jsx';
import {
  Priorities,
  NextOpportunities,
  Conclusion,
  References,
} from './sections/Recommendations.jsx';

export default function App() {
  return (
    <div className="container">
      <Hero />
      <ExecutiveSummary />
      <Context />
      <Pains />
      <Competitors />
      <Benchmark />
      <DeepDive />
      <Findings />
      <Priorities />
      <NextOpportunities />
      <Conclusion />
      <References />
      <Footer />
    </div>
  );
}
