import Rastreador from "@/components/site/Rastreador";
import "@/styles/site.css";
import "@/styles/robo.css";
import "@/styles/portugal.css";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Rastreador />
      {children}
    </>
  );
}
