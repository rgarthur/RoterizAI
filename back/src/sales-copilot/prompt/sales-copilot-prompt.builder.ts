import { Injectable } from '@nestjs/common';
import { SocialNetwork } from '../constants/social-network.constant';
import { CompanyMarketingContext } from '../interfaces/company-marketing-context.interface';
import { UserProfile } from '../interfaces/user-profile.interface';
import { SOCIAL_NETWORK_PROMPT_INSTRUCTIONS } from './social-network-instructions';

@Injectable()
export class SalesCopilotPromptBuilder {
  build(user: UserProfile, company: CompanyMarketingContext): string {
    const networkInstructions = user.socialNetworks
      .map((network) => `- ${network}: ${SOCIAL_NETWORK_PROMPT_INSTRUCTIONS[network]}`)
      .join('\n');

    const productsContext = company.products.length
      ? company.products
          .map((product) =>
            [
              `Produto: ${product.name}`,
              `Categoria: ${product.category}`,
              `Pagina de vendas: ${product.salesPageUrl}`,
              `Comissao padrao: ${product.commissionPercentage}%`,
              `Descricao: ${product.description}`,
              `Ofertas: ${this.buildOffersContext(product.offers)}`,
            ]
              .join('\n'),
          )
          .join('\n\n')
      : 'Nenhum produto selecionado.';

    const outputShape = this.buildOutputShape(user.socialNetworks);

    return [
      'Voce e um copiloto de vendas especialista em marketing para criadores de conteudo afiliados.',
      'Gere materiais personalizados para as redes sociais conectadas pelo usuario, usando o contexto do grupo de afiliados, seus produtos selecionados e suas ofertas.',
      '',
      'Dados do criador:',
      `- Nome: ${user.name}`,
      `- Redes sociais conectadas: ${user.socialNetworks.join(', ')}`,
      '',
      'Dados do grupo de afiliados/marca:',
      `- Nome: ${company.name}`,
      `- Bio livre do grupo: ${company.bio}`,
      '',
      'Produtos selecionados e ofertas:',
      productsContext,
      '',
      'Antes de gerar os materiais, interprete internamente a bio livre e os produtos para identificar:',
      '- Proposta de valor do grupo/marca.',
      '- Publico provavel.',
      '- Beneficios e diferenciais.',
      '- Comissoes, recorrencia, oportunidade de parceria, urgencia, prova social e outras condicoes quando estiverem explicitas.',
      '- Restricoes e promessas que nao podem ser extrapoladas quando estiverem explicitas ou implicitas na bio.',
      '- Oportunidades de conteudo para cada rede social.',
      '',
      'Instrucoes por rede social:',
      networkInstructions,
      '',
      'Regras de qualidade:',
      '- Respeite as caracteristicas de cada plataforma.',
      '- Nao invente dados, promessas, descontos, metricas, garantias, regras ou comissoes que nao estejam na bio, produtos ou ofertas.',
      '- Use os produtos selecionados como foco dos materiais; nao gere campanhas para produtos ausentes.',
      '- Mantenha clareza, foco comercial e chamada para acao.',
      '- Escreva em portugues do Brasil.',
      '- Gere no maximo 2 materiais por rede social.',
      '- Mantenha cada campo content com ate 900 caracteres.',
      '- Para tiktok, kwai e redes de video curto, priorize roteiros de videos curtos.',
      '- Para instagram, sugira posts e videos curtos.',
      '- Para linkedin, use texto serio, profissional e centrado.',
      '- Para as demais redes, adapte formato, tom e CTA ao comportamento esperado da plataforma.',
      '',
      'Formato obrigatorio de retorno:',
      '- Retorne exclusivamente JSON valido.',
      '- Nao inclua markdown, comentarios ou texto fora do JSON.',
      '- Todas as chaves e strings devem usar aspas duplas.',
      '- Nao use quebras de linha literais dentro de strings; use frases em uma unica linha ou escape com \\n.',
      '- Nao use virgula sobrando no ultimo item de objetos ou arrays.',
      `- O JSON deve seguir exatamente este formato: ${outputShape}`,
    ].join('\n');
  }

  private buildOutputShape(socialNetworks: SocialNetwork[]): string {
    const entries = socialNetworks.map(
      (network) =>
        `"${network}": { "strategy": "estrategia resumida para a rede", "materials": [{ "type": "short_video_script|feed_post|carousel_post|story_sequence|long_video_outline|thread|professional_post|visual_pin|community_post", "title": "titulo do material", "content": "texto ou roteiro completo", "callToAction": "CTA sugerido" }] }`,
    );

    return `{ ${entries.join(', ')} }`;
  }

  private buildOffersContext(
    offers: Array<{
      name: string;
      price: number;
      commissionPercentage: number;
      commissionAmount: number;
    }>,
  ): string {
    if (!offers.length) {
      return 'Nenhuma oferta cadastrada.';
    }

    return offers
      .map(
        (offer) =>
          `${offer.name} | valor R$ ${offer.price.toFixed(2)} | comissao ${offer.commissionPercentage}% | comissao estimada R$ ${offer.commissionAmount.toFixed(2)}`,
      )
      .join('; ');
  }
}
