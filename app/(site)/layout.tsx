import Rastreador from "@/components/site/Rastreador";
import "@/styles/site.css";
import "@/styles/robo.css";
import "@/styles/portugal.css";
import "@/styles/quiz.css";
import "@/styles/radio.css";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Rastreador />
      {children}
    </>
  );
}
