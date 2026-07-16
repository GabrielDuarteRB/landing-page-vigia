import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Política de Privacidade do VIGIA — saiba como coletamos, usamos e protegemos seus dados pessoais em conformidade com a LGPD.",
};

export default function PrivacidadePage() {
  return (
    <LegalPage
      title="Política de Privacidade — VIGIA"
      updatedAt="16/07/2026"
    >
      <p>
        Esta política explica como o VIGIA (&ldquo;nós&rdquo;) coleta, usa e protege
        os dados pessoais de quem usa nosso site e serviço, em conformidade com
        a Lei Geral de Proteção de Dados (LGPD — Lei 13.709/2018).
      </p>

      <h2>1. Quem somos</h2>
      <p>
        VIGIA é um serviço de monitoramento de uptime para agências, operado
        por Gabriel, com contato em{" "}
        <a
          href="mailto:vigia.app@outlook.com"
          className="text-vigia-teal underline transition-colors hover:text-vigia-teal-hover"
        >
          vigia.app@outlook.com
        </a>
        .
      </p>

      <h2>2. Quais dados coletamos</h2>

      <h3>Dados fornecidos por você</h3>
      <ul>
        <li>Nome</li>
        <li>Email e/ou número de WhatsApp</li>
        <li>CPF</li>
        <li>
          Informações de pagamento necessárias para processar a cobrança via
          Pix recorrente ou cartão de crédito (dados completos de cartão são
          processados e armazenados diretamente pelo gateway de pagamento
          parceiro, em conformidade com o padrão PCI-DSS — não temos acesso
          nem armazenamos o número completo do seu cartão)
        </li>
      </ul>

      <h3>Dados fornecidos sobre terceiros (sites monitorados)</h3>
      <ul>
        <li>URLs dos sites que você cadastra para monitoramento</li>
        <li>Domínios personalizados configurados para white label</li>
      </ul>

      <h3>Dados coletados automaticamente</h3>
      <ul>
        <li>Dados de navegação no site (cookies, se aplicável)</li>
        <li>Logs de acesso e uso da plataforma</li>
      </ul>

      <h2>3. Para que usamos esses dados</h2>
      <ul>
        <li>
          Fornecer o serviço de monitoramento e envio de alertas
          (WhatsApp/email)
        </li>
        <li>Processar pagamentos via Pix recorrente</li>
        <li>
          Entrar em contato sobre o status da lista de espera, atualizações do
          produto ou suporte
        </li>
        <li>Melhorar o produto com base em feedback e uso</li>
      </ul>
      <p>
        <strong>Não vendemos dados pessoais a terceiros</strong> para fins de
        marketing.
      </p>

      <h2>4. Com quem compartilhamos dados</h2>
      <p>
        Para operar o serviço, compartilhamos dados estritamente necessários
        com:
      </p>
      <ul>
        <li>
          Provedores de envio de mensagem (ex: API de WhatsApp Business,
          provedor de email transacional)
        </li>
        <li>
          Processador de pagamento (Pix recorrente e/ou cartão de crédito, via
          gateway parceiro certificado PCI-DSS)
        </li>
        <li>Provedores de infraestrutura (hospedagem, banco de dados)</li>
      </ul>
      <p>
        Esses terceiros têm acesso apenas ao necessário para prestar o serviço
        contratado.
      </p>

      <h2>5. Seus direitos (LGPD)</h2>
      <p>Você pode, a qualquer momento:</p>
      <ul>
        <li>Solicitar acesso aos seus dados armazenados</li>
        <li>Solicitar correção de dados incorretos</li>
        <li>
          Solicitar a exclusão dos seus dados (exceto quando a retenção for
          exigida por lei, ex: dados fiscais)
        </li>
        <li>
          Revogar consentimento para comunicações (ex: sair da lista de espera)
        </li>
        <li>Solicitar portabilidade dos seus dados</li>
      </ul>
      <p>
        Para exercer esses direitos, envie um email para{" "}
        <a
          href="mailto:vigia.app@outlook.com"
          className="text-vigia-teal underline transition-colors hover:text-vigia-teal-hover"
        >
          vigia.app@outlook.com
        </a>
        .
      </p>

      <h2>6. Retenção de dados</h2>
      <p>
        Mantemos seus dados enquanto sua conta estiver ativa ou enquanto for
        necessário para cumprir obrigações legais (ex: dados fiscais de
        cobrança).
      </p>

      <h2>7. Segurança</h2>
      <p>
        Adotamos medidas técnicas razoáveis para proteger seus dados contra
        acesso não autorizado, mas nenhum sistema é 100% livre de risco. Em
        caso de incidente de segurança relevante, notificaremos os titulares
        afetados conforme exigido pela LGPD.
      </p>

      <h2>8. Alterações nesta política</h2>
      <p>
        Podemos atualizar esta política periodicamente. Mudanças relevantes
        serão comunicadas por email ou aviso no site.
      </p>

      <h2>9. Contato</h2>
      <p>
        Dúvidas sobre esta política ou sobre seus dados:{" "}
        <a
          href="mailto:vigia.app@outlook.com"
          className="text-vigia-teal underline transition-colors hover:text-vigia-teal-hover"
        >
          vigia.app@outlook.com
        </a>
        .
      </p>
    </LegalPage>
  );
}
