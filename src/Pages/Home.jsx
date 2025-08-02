import Layout from "../Components/layout";
import Card from "../Components/ui/card";


export default function Home() {
  return (
    <Layout>
      <div
        className="hero bg-cover bg-center h-fit w-screen
         object-scale-down aspect-video size-0.5 overflow-visible"
        style={{
          backgroundImage:
            "url(/image.png)",
        }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content text-neutral-content text-center">
          <div className="max-w-md">
            <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
            <p className="mb-5">
              Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
              excepturi exercitationem quasi. In deleniti eaque aut repudiandae
              et a id nisi.
            </p>
            <button className="btn btn-primary">Get Started</button>
          </div>
        </div>
      </div>
      <div className="min-h-screen py-8">
      <div class=" flex flex-wrap  justify-around gap-6 mx-auto max-w-screen-2xl transition-all duration-300 ease-in-out px-40">
        <Card img="/model.png"  cardtitle="Protecting the brain requires persistence "/> 
        <Card img="/model1.png" cardtitle="Novel Drug Research"/>
        <Card img="/model2.png" cardtitle="Dental care in remote areas"/>
        <Card img="/model2.png" cardtitle="Reading and attention research"/>
        <Card img="/model2.png" cardtitle=" life-threatening food allergies at risk due to federal cuts"/>
        <Card img="/model2.png" cardtitle="Optic nerve research"/>
      </div>
      </div>
    </Layout>
  );
}
