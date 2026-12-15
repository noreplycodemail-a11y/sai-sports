import ClientLogos from "../components/clients/ClientLogos";
import ClientIndustries from "../components/clients/ClientIndustries";
import ClientsCTA from "../components/clients/ClientsCTA";

const Clients = () => {
  return (
    <main className="overflow-hidden">

      <ClientLogos />

      {/* <ClientIndustries /> */}

      <ClientsCTA />

    </main>
  );
};

export default Clients;