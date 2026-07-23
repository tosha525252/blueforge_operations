import ProductCard from '../components/ProductCard'
import SectionHeader from '../components/SectionHeader'

export default function Solutions() {
  return (
    <section className="page-section">
      <SectionHeader
        eyebrow="Solutions"
        title="Intelligence for the work behind the work."
        text="BlueForge products automate operational friction while keeping people informed, accountable, and in control."
      />
      <div className="product-grid">
        <ProductCard number="01" label="Orchestrate" name="Operations Center" description="The central intake, classification, routing, execution, and monitoring layer." to="/solutions/operations-center" />
        <ProductCard number="02" label="Prepare" name="BlueForge 8AM" description="Daily executive intelligence gathered from every connected business system." to="/solutions/8am" />
        <ProductCard number="03" label="Design" name="BlueForge Architect" description="AI-assisted discovery, architecture, planning, and implementation design." to="/solutions/architect" />
        <ProductCard number="04" label="Guide" name="BlueForge Beacon" description="Planning and workflow intelligence designed for educators." to="/solutions/beacon" />
      </div>
    </section>
  )
}
