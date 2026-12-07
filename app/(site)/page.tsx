import ModoPortugal from "@/components/portugal/ModoPortugal";
import Cabecalho from "@/components/site/Cabecalho";
import Ferramentas from "@/components/site/Ferramentas";
import Hero from "@/components/site/Hero";
import Projetos from "@/components/site/Projetos";
import Rodape from "@/components/site/Rodape";
import Sobre from "@/components/site/Sobre";
import Trajetoria from "@/components/site/Trajetoria";
import SecaoQuiz from "@/components/quiz/SecaoQuiz";
import Sons from "@/components/som/Sons";
import Radio from "@/components/radio/Radio";
import Revelador from "@/components/ui/Revelador";
import { getRepos } from "@/lib/github";

export const revalidate = 3600;

export default async function Home() {
  const repos = await getRepos();

  return (
    <>
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo">
        <Hero />
        <Sobre />
        <Ferramentas />
        <Trajetoria />
        <Projetos repos={repos} />
        <SecaoQuiz />
      </main>
      <Rodape />
      <Revelador />
      <ModoPortugal />
      <Sons />
      <Radio />
    </>
  );
}
