import Hero from '../components/Hero';
import ProductShowcase from '../components/ProductShowcase';
import NewArrivals from '../components/NewArrivals';
import Features from '../components/Features';
import MaterialDetail from '../components/MaterialDetail';
import ManufacturingProcess from '../components/ManufacturingProcess';

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <ProductShowcase />
      <NewArrivals />
      <ManufacturingProcess />
      <MaterialDetail />
    </>
  );
}
