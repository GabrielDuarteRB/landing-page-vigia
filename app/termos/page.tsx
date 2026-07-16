import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description:
    "Termos de Uso do VIGIA — condições para uso do serviço de monitoramento de uptime para agências.",
};

export default function TermosPage() {
  return (
    <LegalPage title="Termos de Uso — VIGIA" updatedAt="16/07/2026">
      <p>
        Ao usar o VIGIA, você concorda com os termos abaixo. Leia com atenção
        antes de criar uma conta ou contratar o serviço.
      </p>

      <h2>1. O que é o VIGIA</h2>
      <p>
        VIGIA é um serviço de monitoramento de disponibilidade (uptime) de
        sites, que verifica periodicamente se as URLs cadastradas estão
        respondendo e envia alertas via WhatsApp e/ou email em caso de falha
        ou lentidão confirmada.
      </p>

      <h2>2. Cadastro e conta</h2>
      <ul>
        <li>Você deve fornecer informações verdadeiras ao se cadastrar</li>
        <li>
          Você é responsável por manter a confidencialidade do acesso à sua
          conta
        </li>
        <li>
          Você deve ter autorização para monitorar as URLs que cadastrar na
          plataforma
        </li>
      </ul>

      <h2>3. Como o serviço funciona (e suas limitações)</h2>
      <ul>
        <li>
          O intervalo mínimo de checagem é de 5 minutos, configurável pelo
          usuário
        </li>
        <li>
          Alertas são disparados após confirmação por múltiplos checks
          consecutivos, para reduzir falsos positivos
        </li>
        <li>
          <strong>
            O VIGIA não garante detecção 100% precisa ou instantânea de
            indisponibilidade.
          </strong>{" "}
          Fatores fora do nosso controle (ex: instabilidade de rede, bloqueios
          de firewall, configurações específicas do servidor monitorado) podem
          afetar a precisão dos alertas
        </li>
        <li>
          O serviço depende de provedores terceiros (ex: WhatsApp Business API)
          para entrega de notificações, e atrasos ou falhas desses provedores
          estão fora do nosso controle
        </li>
      </ul>

      <h2>4. Cobrança e pagamento</h2>
      <ul>
        <li>
          A cobrança é feita via Pix recorrente ou cartão de crédito
          recorrente, conforme a opção escolhida por você no momento da
          contratação
        </li>
        <li>
          No caso de cartão de crédito, a cobrança é debitada automaticamente a
          cada ciclo. No caso de Pix, a cobrança pode exigir confirmação manual
          do pagamento a cada ciclo, salvo quando disponível a modalidade de
          Pix automático
        </li>
        <li>
          Em caso de recusa ou falha no pagamento (cartão recusado ou Pix não
          confirmado dentro do prazo), poderemos suspender temporariamente o
          acesso ao serviço até a regularização
        </li>
        <li>
          Não há fidelidade: você pode cancelar a qualquer momento
        </li>
        <li>
          O cancelamento interrompe a cobrança a partir do próximo ciclo; não
          há reembolso proporcional de período já pago, salvo disposição em
          contrário informada expressamente
        </li>
        <li>
          Condições de desconto de fundador (early adopter) são válidas pelo
          período especificado no momento da contratação e não são cumulativas
          com outras promoções
        </li>
        <li>
          Dados de cartão de crédito são processados diretamente pelo gateway
          de pagamento parceiro, certificado PCI-DSS; não armazenamos o número
          completo do seu cartão em nossos servidores
        </li>
      </ul>

      <h2>5. White label</h2>
      <ul>
        <li>
          Ao configurar domínio personalizado (CNAME) ou subdomínio próprio,
          você é responsável por garantir que possui os direitos necessários
          sobre a marca, logo e conteúdo exibidos na status page
        </li>
        <li>
          O VIGIA não se responsabiliza pelo conteúdo customizado inserido pelo
          usuário (logo, cores, textos)
        </li>
      </ul>

      <h2>6. Uso aceitável</h2>
      <p>Você concorda em não usar o VIGIA para:</p>
      <ul>
        <li>
          Monitorar sites ou sistemas sem autorização do proprietário
        </li>
        <li>
          Sobrecarregar ou tentar prejudicar a infraestrutura de terceiros
        </li>
        <li>Qualquer atividade ilegal ou que viole direitos de terceiros</li>
      </ul>
      <p>
        Reservamo-nos o direito de suspender contas que violem estas condições.
      </p>

      <h2>7. Limitação de responsabilidade</h2>
      <p>
        Na máxima extensão permitida por lei, o VIGIA não se responsabiliza
        por perdas, danos ou prejuízos indiretos decorrentes de:
      </p>
      <ul>
        <li>Atraso ou falha na entrega de alertas</li>
        <li>Indisponibilidade do próprio serviço VIGIA</li>
        <li>
          Decisões tomadas com base nas informações fornecidas pela plataforma
        </li>
      </ul>
      <p>
        O serviço é fornecido &ldquo;como está&rdquo;, sem garantias implícitas de
        resultado.
      </p>

      <h2>8. Propriedade intelectual</h2>
      <p>
        O código, marca e identidade visual do VIGIA são de nossa propriedade.
        Você não pode copiar, distribuir ou criar produtos derivados sem
        autorização.
      </p>

      <h2>9. Alterações no serviço e nestes termos</h2>
      <p>
        Podemos alterar funcionalidades do serviço ou estes termos a qualquer
        momento. Mudanças relevantes serão comunicadas com antecedência
        razoável.
      </p>

      <h2>10. Cancelamento e encerramento</h2>
      <ul>
        <li>
          Você pode cancelar sua conta a qualquer momento pelo painel ou por
          contato direto
        </li>
        <li>
          Podemos encerrar contas que violem estes termos, com aviso prévio
          quando possível
        </li>
      </ul>

      <h2>11. Legislação aplicável</h2>
      <p>
        Estes termos são regidos pelas leis da República Federativa do Brasil.
        Fica eleito o foro de Rio de Janeiro para dirimir eventuais
        controvérsias.
      </p>

      <h2>12. Contato</h2>
      <p>
        Dúvidas sobre estes termos:{" "}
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
