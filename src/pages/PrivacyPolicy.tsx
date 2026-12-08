import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import logo from "@/assets/logo.png";
import Footer from "@/components/Footer";

const LAST_UPDATED = "4 de dezembro de 2026";
const EMAIL = "contato@mvozproducoes.com";
const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

const purposes: [string, string][] = [
  ["Responder ao seu pedido e enviar orçamentos", "Diligências pré-contratuais a seu pedido (art. 6.º, n.º 1, al. b)"],
  ["Prestar o serviço contratado e faturar", "Execução de contrato e obrigações legais (art. 6.º, n.º 1, al. b) e c)"],
  ["Contactá-lo por WhatsApp sobre o seu pedido", "Consentimento dado no formulário (art. 6.º, n.º 1, al. a)"],
  ["Enviar novidades e promoções", "Consentimento, que pode retirar a qualquer momento (art. 6.º, n.º 1, al. a)"],
];

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "1. Responsável pelo tratamento",
    body: (
      <ul>
        <li><strong>Entidade:</strong> M Voz Produções</li>
        <li><strong>Responsável:</strong> Morivaldo Argolo Silva</li>
        <li><strong>NIF:</strong> 314559310</li>
        <li><strong>Morada:</strong> Rua da Bela Vista, Agualva-Cacém, Portugal</li>
        <li><strong>Contacto para questões de privacidade:</strong> <Mail /></li>
      </ul>
    ),
  },
  {
    title: "2. Que dados recolhemos",
    body: (
      <>
        <p>Recolhemos apenas os dados que nos dá diretamente:</p>
        <ul>
          <li><strong>Identificação e contacto:</strong> nome, número de telefone, número de WhatsApp e e-mail.</li>
          <li>
            <strong>Informação sobre o seu pedido:</strong> respostas às perguntas dos nossos formulários, como o
            tipo de serviço pretendido (gravação de podcast, clone de IA, cobertura de eventos) e a data prevista.
          </li>
          <li>
            <strong>Mensagens:</strong> o conteúdo das conversas que mantém connosco por WhatsApp, e-mail ou redes
            sociais.
          </li>
        </ul>
        <p>
          Estes dados podem chegar-nos através de formulários de anúncios no Facebook e Instagram (Meta), do nosso
          site, do WhatsApp ou de contacto direto.
        </p>
      </>
    ),
  },
  {
    title: "3. Para que usamos os dados e com que fundamento",
    body: (
      <>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-secondary text-foreground">
              <tr>
                <th className="text-left font-semibold px-4 py-3">Finalidade</th>
                <th className="text-left font-semibold px-4 py-3">Fundamento legal (RGPD)</th>
              </tr>
            </thead>
            <tbody>
              {purposes.map(([purpose, basis]) => (
                <tr key={purpose} className="border-t border-border align-top">
                  <td className="px-4 py-3">{purpose}</td>
                  <td className="px-4 py-3">{basis}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Não usamos os seus dados para decisões automatizadas nem os vendemos a terceiros.</p>
      </>
    ),
  },
  {
    title: "4. Partilha de dados",
    body: (
      <p>
        Os seus dados só são acedidos pela M Voz Produções. Usamos ferramentas de terceiros para os receber e
        guardar, como a Meta (Facebook, Instagram e WhatsApp) e o nosso fornecedor de e-mail, que tratam os dados
        por nossa conta. Só os partilhamos com autoridades quando a lei o exigir.
      </p>
    ),
  },
  {
    title: "5. Durante quanto tempo guardamos os dados",
    body: (
      <ul>
        <li><strong>Pedidos que não resultam em contrato:</strong> até 12 meses após o último contacto.</li>
        <li>
          <strong>Clientes:</strong> durante a prestação do serviço e pelo prazo legal de conservação de documentos
          fiscais (10 anos para faturas).
        </li>
        <li><strong>Consentimento para novidades:</strong> até o retirar.</li>
      </ul>
    ),
  },
  {
    title: "6. Os seus direitos",
    body: (
      <>
        <p>Pode, a qualquer momento e sem custos:</p>
        <ul>
          <li>aceder aos seus dados e pedir uma cópia;</li>
          <li>corrigir dados incorretos;</li>
          <li>pedir que apaguemos os seus dados;</li>
          <li>limitar ou opor-se ao tratamento;</li>
          <li>pedir a portabilidade dos dados;</li>
          <li>retirar o consentimento, sem afetar o tratamento feito antes.</li>
        </ul>
        <p>
          Para exercer estes direitos, escreva para <Mail />. Respondemos no prazo máximo de 30 dias.
        </p>
        <p>
          Se considerar que os seus direitos não foram respeitados, pode apresentar queixa à Comissão Nacional de
          Proteção de Dados (CNPD), em{" "}
          <a href="https://www.cnpd.pt" target="_blank" rel="noopener noreferrer">www.cnpd.pt</a>.
        </p>
      </>
    ),
  },
];

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Política de Privacidade | M Voz Produções";
    return () => {
      document.title = "M Voz Produções | Produção Audiovisual em Portugal";
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-background/95 backdrop-blur-md">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="M Voz Produções" className="h-10 w-auto rounded" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-sans tracking-wider uppercase text-secondary-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft size={16} />
            Voltar ao site
          </Link>
        </div>
      </header>

      <main className="py-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3 font-sans">Privacidade</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Política de <span className="text-gradient-gold">Privacidade</span>
          </h1>
          <p className="text-sm text-muted-foreground font-sans mb-12">Última atualização: {LAST_UPDATED}</p>

          <p className="text-muted-foreground font-sans leading-relaxed mb-12">
            A M Voz Produções trata os seus dados pessoais apenas para responder aos seus pedidos e prestar os nossos
            serviços, de acordo com o Regulamento Geral sobre a Proteção de Dados (RGPD – Regulamento (UE) 2016/679).
          </p>

          <div className="space-y-10">
            {sections.map((s) => (
              <section key={s.title}>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">{s.title}</h2>
                <div className="space-y-4 text-muted-foreground font-sans leading-relaxed [&_a]:text-primary [&_a:hover]:underline [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2">
                  {s.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
