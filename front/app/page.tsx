'use client';

import {
  ArrowLeft,
  BadgeDollarSign,
  Bot,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Loader2,
  Megaphone,
  MousePointerClick,
  PackageCheck,
  RefreshCcw,
  Search,
  Sparkles,
  SlidersHorizontal,
  UserRound,
  X,
} from 'lucide-react';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';

type ProductOffer = {
  name: string;
  price: number;
  commissionPercentage: number;
  commissionAmount: number;
};

type Product = {
  id: string;
  name: string;
  category: string;
  salesPageUrl: string;
  commissionPercentage: number;
  description: string;
  offers: ProductOffer[];
};

type Brand = {
  id: string;
  name: string;
  handle: string;
  bio: string;
  accent: string;
  image: string;
  products: Product[];
};

type SalesMaterial = {
  type: string;
  title: string;
  content: string;
  callToAction: string;
};

type SocialNetworkMaterials = {
  strategy: string;
  materials: SalesMaterial[];
};

type CopilotResponse = Record<string, SocialNetworkMaterials>;

type UserProfile = {
  id: string;
  name: string;
  initials: string;
};

const userProfiles: UserProfile[] = [
  {
    id: '33333333-3333-4333-8333-333333333333',
    name: 'Arthur Rocha Gaspar',
    initials: 'AR',
  },
  {
    id: '11111111-1111-4111-8111-111111111111',
    name: 'Jonas da Silva',
    initials: 'JS',
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    name: 'Kaique Souza Silva',
    initials: 'KS',
  },
];

const defaultUserId = userProfiles[0].id;

const brands: Brand[] = [
  {
    id: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    name: 'Astro Foodz Creators',
    handle: 'CHEFFOTTO',
    image: '/astro-foodz.svg',
    accent: '#fb923c',
    bio: 'Seja Creator da Astro Foodz. Voce vai divulgar a pimenta mais famosa do Brasil, criada pelo @cheffotto, um produto que ja virou febre e todo mundo quer provar. Aqui, voce nao so posta: transforma sua influencia em renda e crescimento.',
    products: [
      {
        id: 'a1111111-1111-4111-8111-111111111111',
        name: 'Pimenta Astro Original',
        category: 'Alimentos e condimentos',
        salesPageUrl: 'https://astrofoodz.com.br/pimenta-original',
        commissionPercentage: 30,
        description:
          'Pimenta artesanal de sabor intenso, criada para conteudos com reacao real, desafios gastronomicos e comida marcante.',
        offers: [
          {
            name: 'Kit 2 Pimentas Astro Original',
            price: 129.9,
            commissionPercentage: 30,
            commissionAmount: 38.97,
          },
          {
            name: 'Kit 4 Pimentas Astro Original',
            price: 219.9,
            commissionPercentage: 30,
            commissionAmount: 65.97,
          },
        ],
      },
      {
        id: 'a2222222-2222-4222-8222-222222222222',
        name: 'Molho Defumado Astro',
        category: 'Alimentos e condimentos',
        salesPageUrl: 'https://astrofoodz.com.br/molho-defumado',
        commissionPercentage: 30,
        description:
          'Molho picante com perfil defumado para hamburguer, churrasco, snacks e receitas rapidas com alto apelo visual.',
        offers: [
          {
            name: 'Combo 3 Molhos Defumados Astro',
            price: 149.9,
            commissionPercentage: 30,
            commissionAmount: 44.97,
          },
          {
            name: 'Combo Churrasco Astro 5 unidades',
            price: 239.9,
            commissionPercentage: 30,
            commissionAmount: 71.97,
          },
        ],
      },
    ],
  },
  {
    id: 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb',
    name: 'Lushe Creators',
    handle: 'LUSHE',
    image: '/lushe-creators.svg',
    accent: '#06b6d4',
    bio: 'Bem-vindos ao Lushe Creators! Esse e o espaco exclusivo para criadores que transformam criatividade em renda, com produtos de beleza e bem-estar para divulgar com comissoes elevadas.',
    products: [
      {
        id: 'b1111111-1111-4111-8111-111111111111',
        name: 'Femini',
        category: 'Saude, beleza e bem-estar',
        salesPageUrl: 'https://lushecosmetics.com/femini',
        commissionPercentage: 30,
        description:
          'Suplemento feminino em frasco de 60 capsulas, posicionado para rotina de beleza, bem-estar e autocuidado.',
        offers: [
          {
            name: 'Pague 1 leve 2 frascos - Femini',
            price: 199.95,
            commissionPercentage: 30,
            commissionAmount: 59.99,
          },
          {
            name: 'Pague 3 leve 8 frascos - Femini',
            price: 498.72,
            commissionPercentage: 30,
            commissionAmount: 149.62,
          },
        ],
      },
      {
        id: 'b2222222-2222-4222-8222-222222222222',
        name: 'Telomeri Plus',
        category: 'Saude, beleza e bem-estar',
        salesPageUrl: 'https://telomeriplus.com',
        commissionPercentage: 30,
        description:
          'Suplemento de beleza e longevidade percebida, com visual premium e foco em rotina de cuidado diario.',
        offers: [
          {
            name: 'Telomeri Plus 1 Frasco Frete Gratis',
            price: 197,
            commissionPercentage: 30,
            commissionAmount: 59.1,
          },
          {
            name: 'Telomeri Plus 6 Frascos Frete Gratis',
            price: 591,
            commissionPercentage: 30,
            commissionAmount: 177.3,
          },
        ],
      },
    ],
  },
  {
    id: 'cccccccc-cccc-4ccc-8ccc-cccccccccccc',
    name: 'Amiguitos Partners',
    handle: 'AMIGUITOS',
    image: '/amiguitos.svg',
    accent: '#3b82f6',
    bio: 'Produto pet com forte apelo emocional em um mercado que nao para de crescer. Amiguitos transforma cuidado diario em uma rotina simples, gostosa e recorrente.',
    products: [
      {
        id: 'c1111111-1111-4111-8111-111111111111',
        name: 'Suplemento Pet Pele e Pelos Amiguitos',
        category: 'Animais de estimacao',
        salesPageUrl: 'https://amiguitos.com.br/',
        commissionPercentage: 30,
        description:
          'Suplemento funcional para caes em formato de biscoito, com foco em pelos brilhantes, pele saudavel e apoio a imunidade.',
        offers: [
          {
            name: '1 Pote Suplemento Pet Pele e Pelos',
            price: 79.9,
            commissionPercentage: 30,
            commissionAmount: 23.97,
          },
          {
            name: '3 Potes Suplemento Pele e Pelos',
            price: 199.91,
            commissionPercentage: 30,
            commissionAmount: 59.97,
          },
        ],
      },
      {
        id: 'c2222222-2222-4222-8222-222222222222',
        name: 'Amiguitos Snack Daily Care',
        category: 'Animais de estimacao',
        salesPageUrl: 'https://amiguitos.com.br/daily-care',
        commissionPercentage: 30,
        description:
          'Biscoito funcional de uso diario para tutores que querem transformar o cuidado do pet em um habito simples.',
        offers: [
          {
            name: '2 Potes Snack Daily Care',
            price: 149.91,
            commissionPercentage: 30,
            commissionAmount: 44.97,
          },
          {
            name: '4 Potes Snack Daily Care',
            price: 249.9,
            commissionPercentage: 30,
            commissionAmount: 74.97,
          },
        ],
      },
    ],
  },
  {
    id: 'dddddddd-dddd-4ddd-8ddd-dddddddddddd',
    name: 'Vitalle Club Afiliados',
    handle: 'VITALLE',
    image: '/vitalle-club.svg',
    accent: '#22c55e',
    bio: 'Grupo para criadores que querem divulgar produtos de saude, beleza e bem-estar com comunicacao leve, educativa e comercial. O foco e vender kits de cuidado diario com beneficios percebidos.',
    products: [
      {
        id: 'd1111111-1111-4111-8111-111111111111',
        name: 'Vitalle Colageno Glow',
        category: 'Saude, beleza e bem-estar',
        salesPageUrl: 'https://vitalleclub.com/colageno-glow',
        commissionPercentage: 30,
        description:
          'Suplemento de colageno para rotina de pele, unhas e cabelo, pensado para conteudos de autocuidado e beleza diaria.',
        offers: [
          {
            name: 'Vitalle Colageno Glow 2 potes',
            price: 189.9,
            commissionPercentage: 30,
            commissionAmount: 56.97,
          },
          {
            name: 'Vitalle Colageno Glow 4 potes',
            price: 329.9,
            commissionPercentage: 30,
            commissionAmount: 98.97,
          },
        ],
      },
      {
        id: 'd2222222-2222-4222-8222-222222222222',
        name: 'Vitalle Sleep Gummies',
        category: 'Saude, beleza e bem-estar',
        salesPageUrl: 'https://vitalleclub.com/sleep-gummies',
        commissionPercentage: 25,
        description:
          'Gomas de apoio a rotina noturna, com comunicacao focada em ritual de descanso, bem-estar e organizacao da noite.',
        offers: [
          {
            name: 'Vitalle Sleep Gummies 1 pote',
            price: 119.9,
            commissionPercentage: 25,
            commissionAmount: 29.98,
          },
          {
            name: 'Vitalle Sleep Gummies 3 potes',
            price: 299.9,
            commissionPercentage: 25,
            commissionAmount: 74.98,
          },
        ],
      },
    ],
  },
  {
    id: 'eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee',
    name: 'YouShop',
    handle: 'YOUSHOP',
    image: '/youshop.svg',
    accent: '#6366f1',
    bio: 'A YouShop conecta creators a marcas e produtores digitais, oferecendo links rastreaveis, cupons personalizados, gestao de comissoes, checkout otimizado e recursos para acompanhar vendas de ponta a ponta.',
    products: [
      {
        id: '33333333-3333-4333-8333-333333333333',
        name: 'RoterizAI',
        category: 'IA de Sugestao de conteudos',
        salesPageUrl: 'https://app.youshop.com.br/',
        commissionPercentage: 0,
        description: 'Projeto de integracao de uma IA em nosso site.',
        offers: [],
      },
    ],
  },
];

const networkLabels: Record<string, string> = {
  tiktok: 'TikTok',
  instagram: 'Instagram',
  facebook: 'Facebook',
  youtube: 'YouTube',
  x_twitter: 'X/Twitter',
  pinterest: 'Pinterest',
  kwai: 'Kwai',
  linkedin: 'LinkedIn',
};

const materialLabels: Record<string, string> = {
  short_video_script: 'Video curto',
  feed_post: 'Post de feed',
  carousel_post: 'Carrossel',
  story_sequence: 'Sequencia de stories',
  long_video_outline: 'Video longo',
  thread: 'Thread',
  professional_post: 'Post profissional',
  visual_pin: 'Pin visual',
  community_post: 'Comunidade',
};

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export default function Home() {
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string>('');
  const [selectedUserId, setSelectedUserId] = useState<string>(defaultUserId);
  const [showRequestDetails, setShowRequestDetails] = useState(false);
  const [response, setResponse] = useState<CopilotResponse | null>(null);
  const [activeNetwork, setActiveNetwork] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showJson, setShowJson] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedProduct = useMemo(() => {
    return selectedBrand?.products.find((product) => product.id === selectedProductId);
  }, [selectedBrand, selectedProductId]);

  const selectedUser = useMemo(() => {
    return userProfiles.find((user) => user.id.toLowerCase() === selectedUserId.toLowerCase());
  }, [selectedUserId]);

  const displayedUserName = selectedUser?.name ?? 'Usuario personalizado';
  const displayedUserInitials =
    selectedUser?.initials ??
    displayedUserName
      .split(' ')
      .slice(0, 2)
      .map((part) => part.charAt(0))
      .join('')
      .toUpperCase();
  const isUserIdValid = isUuid(selectedUserId);

  const responseNetworks = useMemo(() => Object.keys(response ?? {}), [response]);
  const activeMaterials = response && activeNetwork ? response[activeNetwork] : null;

  useEffect(() => {
    if (!selectedBrand) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedBrand]);

  function openBrand(brand: Brand) {
    setSelectedBrand(brand);
    setSelectedProductId(brand.products[0]?.id ?? '');
    setResponse(null);
    setActiveNetwork('');
    setError(null);
    setShowJson(false);
    setCopied(false);
    setShowRequestDetails(false);
  }

  function closeModal() {
    setSelectedBrand(null);
    setResponse(null);
    setActiveNetwork('');
    setError(null);
    setShowJson(false);
    setCopied(false);
  }

  async function generateMaterials() {
    if (!selectedBrand || !selectedProduct || !isUserIdValid) {
      if (!isUserIdValid) {
        setError('Informe um userID valido em formato UUID antes de gerar os materiais.');
      }

      return;
    }

    setIsGenerating(true);
    setError(null);
    setResponse(null);
    setActiveNetwork('');
    setShowJson(false);

    try {
      const apiResponse = await fetch('/api/materials', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: selectedUserId,
          companyId: selectedBrand.id,
          productIds: [selectedProduct.id],
        }),
      });

      const data = await apiResponse.json();

      if (!apiResponse.ok) {
        throw new Error(data?.message ?? 'Nao foi possivel gerar os materiais.');
      }

      setResponse(data);
      setActiveNetwork(Object.keys(data)[0] ?? '');
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : 'Algo saiu do trilho ao gerar os materiais.',
      );
    } finally {
      setIsGenerating(false);
    }
  }

  async function copyJson() {
    if (!response) {
      return;
    }

    await navigator.clipboard.writeText(JSON.stringify(response, null, 2));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <main className="min-h-screen">
      <aside className="fixed left-0 top-0 z-20 hidden h-screen w-[70px] flex-col items-center bg-[#0d2038] py-7 text-white shadow-xl lg:flex">
        <div className="mb-10 grid h-11 w-11 place-items-center rounded-lg bg-[#9aef0f] text-xl font-black text-[#0d2038]">
          R
        </div>
        <nav className="flex flex-1 flex-col items-center gap-6 text-slate-300">
          <PackageCheck size={21} />
          <Megaphone size={21} />
          <BadgeDollarSign size={21} />
          <Bot size={21} />
        </nav>
        <div className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#9aef0f] text-sm font-bold">
          AI
        </div>
      </aside>

      <section className="lg:pl-[70px]">
        <header className="border-b border-slate-200 bg-white/82 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-8">
            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-label="Voltar"
                className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-700 transition hover:border-[#9aef0f] hover:bg-lime-50"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <p className="text-sm text-slate-500">RoterizAI</p>
                <h1 className="text-xl font-bold text-slate-900 md:text-2xl">Grupos de afiliados</h1>
              </div>
            </div>
            <div className="hidden items-center gap-3 md:flex">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  className="h-11 w-64 rounded-md border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[#9aef0f] focus:ring-4 focus:ring-lime-100"
                  placeholder="Buscar"
                />
              </div>
              <div className="grid h-11 w-11 place-items-center rounded-full bg-[#9aef0f] font-black text-[#0d2038]">
                D
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-5 py-6 md:px-8">
          <div className="mb-8 flex items-start gap-4 rounded-md border border-amber-100 bg-amber-50 px-5 py-4 text-slate-700">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-amber-400 font-bold text-white">
              i
            </div>
            <div>
              <p className="font-semibold text-slate-900">Voce ja pode se afiliar e comecar a vender.</p>
              <p className="mt-1 text-sm">
                Escolha uma marca, veja os produtos e gere roteiros de venda usando o endpoint do back-end.
              </p>
            </div>
          </div>

          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-500">Site oficial do projeto</p>
              <h2 className="text-2xl font-bold text-slate-900">Marcas parceiras</h2>
            </div>
            <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 md:flex">
              <Sparkles size={17} className="text-[#7ccc00]" />
              {brands.length} grupos ativos
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {brands.map((brand) => (
              <button
                key={brand.id}
                type="button"
                onClick={() => openBrand(brand)}
                className="group overflow-hidden rounded-lg border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:border-lime-300 hover:shadow-lift focus:outline-none focus:ring-4 focus:ring-lime-100"
              >
                <Image
                  src={brand.image}
                  alt=""
                  width={720}
                  height={420}
                  className="h-40 w-full object-cover"
                />
                <div className="p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <p className="text-xs font-bold text-slate-500">{brand.handle}</p>
                    <span
                      className="rounded-full px-2.5 py-1 text-xs font-bold text-slate-900"
                      style={{ backgroundColor: `${brand.accent}33` }}
                    >
                      {brand.products.length} produtos
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-950">{brand.name}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{brand.bio}</p>
                  <div className="mt-4 flex items-center gap-2 text-sm font-bold text-slate-900">
                    <MousePointerClick size={17} className="text-[#7ccc00]" />
                    Ver afiliacao
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedBrand && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 p-0 backdrop-blur-md md:p-6"
          role="presentation"
          onClick={closeModal}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label={`Afiliacao ${selectedBrand.name}`}
            className="modal-scrollbar relative mx-auto flex h-full max-w-6xl flex-col overflow-y-auto bg-white shadow-lift md:h-[calc(100vh-48px)] md:rounded-lg"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 h-2 shrink-0" style={{ backgroundColor: selectedBrand.accent }} />
            <div className="sticky top-2 z-10 flex items-center justify-between gap-3 border-b border-slate-200 bg-white/92 px-5 py-4 backdrop-blur md:px-7">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Fechar"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-slate-700 transition hover:bg-slate-100"
                >
                  <ArrowLeft size={22} />
                </button>
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#9aef0f] text-lg font-black text-[#0d2038]">
                  {selectedBrand.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm text-slate-500">Ola, afiliado</p>
                  <h2 className="truncate text-lg font-black text-slate-950 md:text-2xl">
                    {selectedBrand.name}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Fechar modal"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid gap-0 lg:grid-cols-[minmax(0,0.95fr)_minmax(440px,1.05fr)]">
              <div className="border-b border-slate-200 p-5 md:p-7 lg:border-b-0 lg:border-r">
                <Image
                  src={selectedBrand.image}
                  alt=""
                  width={720}
                  height={420}
                  className="mb-6 h-52 w-full rounded-lg object-cover"
                />

                <p className="text-sm font-bold text-slate-400">{selectedBrand.handle}</p>
                <h3 className="mt-2 text-2xl font-black text-slate-950">Ver afiliacao</h3>
                <p className="mt-4 text-base leading-8 text-slate-600">{selectedBrand.bio}</p>

                <div className="mt-7 rounded-md border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-bold text-slate-900">Produto selecionado</p>
                    <ChevronDown size={18} className="text-slate-400" />
                  </div>
                  <div className="mt-4 grid gap-3">
                    {selectedBrand.products.map((product) => {
                      const isSelected = product.id === selectedProductId;

                      return (
                        <button
                          key={product.id}
                          type="button"
                          onClick={() => setSelectedProductId(product.id)}
                          className={`rounded-md border bg-white p-4 text-left transition ${
                            isSelected
                              ? 'border-lime-400 ring-4 ring-lime-100'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-bold text-slate-950">{product.name}</p>
                              <p className="mt-1 text-sm text-slate-500">{product.category}</p>
                            </div>
                            <span className="shrink-0 rounded-md bg-slate-100 px-2.5 py-1 text-sm font-bold text-slate-700">
                              {product.commissionPercentage}% de comissao
                            </span>
                          </div>
                          <p className="mt-3 text-sm leading-6 text-slate-600">{product.description}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {selectedProduct && (
                  <div className="mt-7">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <h4 className="text-lg font-black text-slate-950">Ofertas</h4>
                      <a
                        href={selectedProduct.salesPageUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-slate-950"
                      >
                        Pagina de vendas
                        <ExternalLink size={15} />
                      </a>
                    </div>
                    {selectedProduct.offers.length > 0 ? (
                      <div className="divide-y divide-slate-200 rounded-md border border-slate-200">
                        {selectedProduct.offers.map((offer) => (
                          <div key={offer.name} className="p-4">
                            <p className="font-semibold text-slate-800">{offer.name}</p>
                            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                              <Metric label="Valor da oferta" value={currencyFormatter.format(offer.price)} />
                              <Metric label="Comissao" value={`${offer.commissionPercentage}%`} />
                              <Metric
                                label="Valor da comissao"
                                value={`ate ${currencyFormatter.format(offer.commissionAmount)}`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-md border border-dashed border-slate-300 bg-slate-50 p-5 text-sm leading-6 text-slate-500">
                        Este produto ainda nao tem ofertas cadastradas no banco, mas ja pode ser usado para gerar materiais com a IA.
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="p-5 md:p-7">
                <div className="rounded-lg border border-slate-200 bg-white p-5">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-500">Solicitacao para o back-end</p>
                      <div className="mt-3 flex items-center gap-3">
                        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#0d2038] text-sm font-black text-white">
                          {displayedUserInitials}
                        </div>
                        <div className="min-w-0">
                          <h3 className="truncate text-xl font-black text-slate-950">{displayedUserName}</h3>
                          <p className="mt-1 truncate text-sm text-slate-500">
                            {selectedProduct?.name ?? 'Selecione um produto'}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setShowRequestDetails((current) => !current)}
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-slate-200 bg-white px-4 font-bold text-slate-700 transition hover:bg-slate-50"
                      >
                        <SlidersHorizontal size={18} />
                        Dados
                      </button>
                      <button
                        type="button"
                        onClick={generateMaterials}
                        disabled={isGenerating || !selectedProduct || !isUserIdValid}
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#9aef0f] px-5 font-black text-[#0d2038] transition hover:bg-[#8bdd0d] disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {isGenerating ? <Loader2 size={19} className="animate-spin" /> : <Sparkles size={19} />}
                        {isGenerating ? 'Gerando...' : 'Gerar com IA'}
                      </button>
                    </div>
                  </div>

                  {showRequestDetails && (
                    <div className="mt-5 rounded-md border border-slate-200 bg-slate-50 p-4">
                      <div className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-700">
                        <UserRound size={17} className="text-[#7ccc00]" />
                        Payload da requisicao
                      </div>

                      <div className="grid gap-3">
                        <label className="grid gap-1.5">
                          <span className="text-xs font-bold text-slate-500">userID</span>
                          <input
                            value={selectedUserId}
                            onChange={(event) => setSelectedUserId(event.target.value.trim())}
                            className={`h-11 rounded-md border bg-white px-3 font-mono text-xs text-slate-700 outline-none transition focus:ring-4 ${
                              isUserIdValid
                                ? 'border-slate-200 focus:border-[#9aef0f] focus:ring-lime-100'
                                : 'border-red-300 focus:border-red-400 focus:ring-red-100'
                            }`}
                          />
                          <span className={`text-xs ${isUserIdValid ? 'text-slate-500' : 'text-red-600'}`}>
                            {isUserIdValid
                              ? `Nome exibido: ${displayedUserName}`
                              : 'Use um UUID valido para habilitar a geracao.'}
                          </span>
                        </label>

                        <PayloadLine label="companyID" value={selectedBrand.id} />
                        <PayloadLine label="productID" value={selectedProduct?.id ?? ''} />
                      </div>
                    </div>
                  )}
                </div>

                {error && (
                  <div className="mt-5 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                    <p className="mt-2 text-red-600">
                      Confirme se o Nest esta rodando em <strong>http://localhost:3000</strong>.
                    </p>
                  </div>
                )}

                {isGenerating && (
                  <div className="mt-5 space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-5">
                    <div className="h-5 w-44 animate-pulse rounded bg-slate-200" />
                    <div className="h-20 animate-pulse rounded bg-slate-200" />
                    <div className="h-28 animate-pulse rounded bg-slate-200" />
                    <div className="h-28 animate-pulse rounded bg-slate-200" />
                  </div>
                )}

                {!response && !isGenerating && !error && (
                  <div className="mt-5 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                    <Bot className="mx-auto text-slate-400" size={34} />
                    <p className="mt-3 font-bold text-slate-900">A resposta da IA aparece aqui.</p>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Depois da chamada, cada rede social vira uma aba com estrategia, roteiro, CTA e conteudo pronto para adaptar.
                    </p>
                  </div>
                )}

                {response && activeMaterials && (
                  <div className="mt-5">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700">
                        <Check size={17} />
                        Materiais gerados
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setShowJson((current) => !current)}
                          className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                        >
                          <RefreshCcw size={16} />
                          {showJson ? 'Ver cards' : 'Ver JSON'}
                        </button>
                        <button
                          type="button"
                          onClick={copyJson}
                          className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                        >
                          <Copy size={16} />
                          {copied ? 'Copiado' : 'Copiar'}
                        </button>
                      </div>
                    </div>

                    <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
                      {responseNetworks.map((network) => (
                        <button
                          key={network}
                          type="button"
                          onClick={() => setActiveNetwork(network)}
                          className={`h-10 shrink-0 rounded-full px-4 text-sm font-bold transition ${
                            network === activeNetwork
                              ? 'bg-[#0d2038] text-white'
                              : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {networkLabels[network] ?? network}
                        </button>
                      ))}
                    </div>

                    {showJson ? (
                      <pre className="max-h-[520px] overflow-auto rounded-lg bg-[#0d2038] p-4 text-xs leading-6 text-lime-100">
                        {JSON.stringify(response, null, 2)}
                      </pre>
                    ) : (
                      <div className="space-y-4">
                        <div className="rounded-lg border border-lime-200 bg-lime-50 p-5">
                          <p className="text-sm font-bold text-lime-700">Estrategia para {networkLabels[activeNetwork] ?? activeNetwork}</p>
                          <p className="mt-2 leading-7 text-slate-700">{activeMaterials.strategy}</p>
                        </div>

                        <div className="grid gap-4">
                          {activeMaterials.materials.map((material, index) => (
                            <article key={`${material.type}-${index}`} className="rounded-lg border border-slate-200 bg-white p-5">
                              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                                  {materialLabels[material.type] ?? material.type}
                                </span>
                                <span className="text-xs font-semibold text-slate-400">Peca {index + 1}</span>
                              </div>
                              <h4 className="text-lg font-black text-slate-950">{material.title}</h4>
                              <p className="mt-3 whitespace-pre-line leading-7 text-slate-700">{material.content}</p>
                              <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-4">
                                <p className="text-xs font-bold text-slate-500">CTA sugerido</p>
                                <p className="mt-1 font-bold text-slate-900">{material.callToAction}</p>
                              </div>
                            </article>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-bold text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-black text-slate-700 md:text-base">{value}</p>
    </div>
  );
}

function PayloadLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-md bg-slate-50 px-3 py-2">
      <span className="shrink-0 font-bold text-slate-700">{label}</span>
      <span className="truncate font-mono">{value}</span>
    </div>
  );
}

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    value,
  );
}
