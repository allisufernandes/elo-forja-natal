import { Reveals } from '../components/Reveal';
import { contact } from '../content';

// PENDENTE: revisar com o jurídico antes de publicar. Texto-base de LGPD (Lei 13.709/2018).
export default function Privacidade() {
  return (
    <Reveals as="main" className="legal">
      <div className="wrap legal__wrap">
        <p className="eyebrow" data-reveal><span className="dot" />LGPD</p>
        <h1 className="h2" data-reveal>Política de Privacidade</h1>
        <p className="mono legal__date">Última atualização: dezembro de 2026</p>

        <h2>1. Quem somos</h2>
        <p>A ELO Forja (CNPJ {contact.cnpj}) é a controladora dos dados pessoais coletados por este site, nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p>

        <h2>2. Quais dados coletamos</h2>
        <p>Coletamos apenas os dados que você informa nos formulários: nome, empresa, cargo, e-mail, telefone/WhatsApp, número de colaboradores e a mensagem enviada.</p>

        <h2>3. Para que usamos</h2>
        <p>Usamos esses dados exclusivamente para responder ao seu contato, agendar o Diagnóstico 360° e enviar informações sobre os serviços solicitados. A base legal é o seu consentimento e o procedimento preliminar a um contrato, a seu pedido.</p>

        <h2>4. Compartilhamento</h2>
        <p>Não vendemos nem cedemos seus dados. Eles podem ser processados por fornecedores que nos ajudam a operar o site e o e-mail (hospedagem e envio de formulários), sempre com obrigações de confidencialidade.</p>

        <h2>5. Cookies</h2>
        <p>Este site usa apenas armazenamento essencial para funcionar e lembrar a sua escolha no aviso de cookies. Não usamos cookies de publicidade. Se ferramentas de análise forem adicionadas no futuro, esta política e o aviso serão atualizados.</p>

        <h2>6. Por quanto tempo guardamos</h2>
        <p>Mantemos os dados pelo tempo necessário para atender à sua solicitação e cumprir obrigações legais. Depois disso, eles são excluídos ou anonimizados.</p>

        <h2>7. Seus direitos</h2>
        <p>Você pode, a qualquer momento, pedir confirmação, acesso, correção, anonimização, portabilidade ou exclusão dos seus dados, além de revogar o consentimento. Basta escrever para <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>

        <h2>8. Segurança</h2>
        <p>Adotamos medidas técnicas e administrativas para proteger os dados contra acessos não autorizados, perda ou alteração.</p>

        <h2>9. Contato</h2>
        <p>Dúvidas sobre esta política ou sobre o tratamento dos seus dados: <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
      </div>
    </Reveals>
  );
}
