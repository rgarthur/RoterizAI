import { SocialNetwork } from '../constants/social-network.constant';

export const SOCIAL_NETWORK_PROMPT_INSTRUCTIONS: Record<SocialNetwork, string> = {
  tiktok:
    'Gere roteiros para videos curtos, com gancho nos 3 primeiros segundos, linguagem direta, ritmo rapido, CTA simples e sugestao de cena.',
  instagram:
    'Sugira posts de feed/carrossel e videos curtos para Reels ou Stories, com tom conversacional, primeira linha forte, prova social quando fizer sentido e CTA para interacao.',
  facebook:
    'Sugira posts de feed e conteudos de comunidade, com contexto claro, beneficios praticos, tom acessivel e chamada para comentario ou mensagem.',
  youtube:
    'Sugira roteiro de video, Shorts quando fizer sentido, abertura, desenvolvimento, pontos principais, titulo e CTA para inscricao ou proximo passo.',
  x_twitter:
    'Sugira post curto ou thread objetiva, com frase inicial provocativa, alta densidade de informacao e CTA leve.',
  pinterest:
    'Sugira pins visuais e descricoes inspiracionais, com foco em descoberta, palavras-chave naturais e promessa clara do conteudo.',
  kwai:
    'Gere roteiros de videos curtos, populares e dinamicos, com gancho imediato, linguagem simples, humor leve se adequado e CTA direto.',
  linkedin:
    'Sugira posts profissionais, serios e centrados, com contexto de negocio, beneficio mensuravel, autoridade e CTA sem exagero promocional.',
};
