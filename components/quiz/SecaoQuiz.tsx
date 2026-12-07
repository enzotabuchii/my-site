import Quiz from "@/components/quiz/Quiz";
import Secao from "@/components/site/Secao";
import { quiz } from "@/data/content";

export default function SecaoQuiz() {
  return (
    <Secao id="quiz" numero={5} titulo="Quiz" subtitulo={`${quiz.length} perguntas sobre o que você acabou de ler.`}>
      <Quiz />
    </Secao>
  );
}
