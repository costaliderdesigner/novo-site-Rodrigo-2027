import Landing from "@/components/Landing";
import { site } from "@/config/site";

export default function Page() {
  const dados = { "@context": "https://schema.org", "@type": "Person", name: site.nome, jobTitle: "Treinador", url: site.url, sameAs: [site.instagram] };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />
      <Landing />
    </>
  );
}
