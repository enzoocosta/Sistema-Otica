import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
// ------------------------------

// Imports das imagens 
import imgHero1 from '../assets/mae-e-filho.jpg';
import imgHero2 from '../assets/mulher-oculos1.jpg';
import imgHero3 from '../assets/cliente.jpg';
import imgHero4 from '../assets/lendo.jpg';
import imgHero5 from '../assets/mulher2.jpg';
import imgHero6 from '../assets/homem.jpg';
import imgExcellence1 from '../assets/morena.jpg';
import imgExcellence2 from '../assets/cabelocurto.jpg';
import imgNovidades from '../assets/loira.jpg';
import imgCuidado from '../assets/equipamento.jpg';
import imgCategorias from '../assets/loira-2.png';
import imgCategorias2 from '../assets/homem-negro2.png';
import imgCategorias3 from '../assets/homem-estiloso.jpeg';
import imgCategorias4 from '../assets/deserto.png';
import imgCategorias5 from '../assets/crianca2.jpg';
import imgMarcas1 from '../assets/marcas/hb.png';
import imgMarcas2 from '../assets/marcas/optiswiss.png';
import imgMarcas3 from '../assets/marcas/kodak.png';
import imgMarcas4 from '../assets/marcas/varilux.png';
import imgMarcas5 from '../assets/marcas/transitions.png';
import imgMarcas6 from '../assets/marcas/lentes-vision-dt.png';
import imgCasal from '../assets/casal.jpg';
import imgNoticia from '../assets/apontando.png';

const HeroSection = () => (
  <Swiper
    
    modules={[Navigation, Pagination, Autoplay]}

    // Configurações
    navigation={true} 
    pagination={{ clickable: true }} 
    autoplay={{
      delay: 3000, 
      disableOnInteraction: false, 
    }}
    loop={true} 

    
    className="w-full h-[600px]"
  >
    {/* Slide 1 */}
    <SwiperSlide>
      <img 
        src={imgHero1} 
        alt="Mãe e filho com óculos" 
        className="w-full h-full object-[center_20%] object-cover"
      />
    </SwiperSlide>
    
    {/* Slide 2 */}
    <SwiperSlide>
      <img 
        src={imgHero2} 
        alt="Mulher usando óculos de sol" 
        className="w-full h-full object-[center_10%] object-cover"
      />
    </SwiperSlide>
    
    {/* Slide 3 */}
    <SwiperSlide>
      <img 
        src={imgHero3} 
        alt="Cliente sendo atendida na ótica" 
        className="w-full h-full object-[center_28%] object-cover"
      />
    </SwiperSlide>

    <SwiperSlide>
      <img 
        src={imgHero4} 
        alt="Jovem lendo um livro" 
        className="w-full h-full object-[center_28%] object-cover"
      />
    </SwiperSlide>

    <SwiperSlide>
      <img 
        src={imgHero5} 
        alt="Escolhendo Armações" 
        className="w-full h-full object-[center_40%] object-cover"
      />
    </SwiperSlide>



  </Swiper>
);
// --- Fim da HeroSection ---


const ExcellenceSection = () => (
  // Imagem 1: Seção "Excelência Visual"
  <div className="py-16 bg-white">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <span className="red-dot">Nosso Compromisso</span>
      <h2 className="text-4xl font-bold text-gray-900 mt-2">Excelência Visual</h2>
      <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
        Combinamos tecnologia avançada e atendimento especializado para aprimorar sua saúde ocular e visão.
      </p>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Card 1 */}
        <div className="relative rounded-lg overflow-hidden">
          <img src={imgExcellence2} alt="O charme começa" className="w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-black/20"></div>
          <span className="absolute top-4 left-4 bg-black/50 text-white text-xs px-3 py-1 rounded-full">Modelos Exclusivos</span>
          <div className="absolute bottom-4 left-4 right-4 bg-white/90 p-4 rounded-md">
            <h3 className="text-xl font-semibold">O charme começa com um rosto estiloso</h3>
            <p className="text-sm text-gray-600 mt-1">Nossa coleção de óculos aliam sofisticação e conforto</p>
          </div>
        </div>
        {/* Card 2 */}
        <div className="relative rounded-lg overflow-hidden">
          <img src={imgExcellence1} alt="Beleza em cada olhar" className="w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-black/20"></div>
           <span className="absolute top-4 left-4 bg-black/50 text-white text-xs px-3 py-1 rounded-full">Atendimento Personalizado</span>
          <div className="absolute bottom-4 right-4 bg-white/90 p-4 rounded-md w-2/3">
            <h3 className="text-xl font-semibold">Beleza em cada olhar</h3>
            <p className="text-sm text-gray-600 mt-1">Realce sua beleza diária com óculos que falam por você.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const NewsSection = () => (
  // Imagem 2: Seção "Novidades"
  <div className="py-16 bg-otica-gray">
     <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-lg overflow-hidden">
          <img src={imgNovidades} alt="Novidades" className="w-full h-[400px] object-[center_20%] object-cover"/>
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute bottom-8 left-8 bg-otica-gray p-8 rounded-md shadow-lg max-w-md">
            <span className="red-dot">Deixe seu estilo perfeito</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">Novidades chegam a todo momento</h2>
            <p className="mt-4 text-gray-600">Não perca nossas últimas tendências que completam seu visual.</p>
            <button className="mt-6 bg-otica-red text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-red-700">
              ENCONTRE SEU MODELO
            </button>
          </div>
        </div>
     </div>
  </div>
);

const EyeCareSection = () => (
  // Imagem 2: Seção "Cuide bem dos seus olhos"
  <div className="py-16 bg-white">
     <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-lg overflow-hidden bg-gray-100">
          <img src={imgCuidado} alt="Cuide dos seus olhos" className="w-full h-[600px] object-cover mix-blend-multiply"/>
          <div className="absolute top-1/2 left-16 -translate-y-1/2 max-w-sm">
            <span className="red-dot">Seja Inteligente</span>
            <h2 className="text-5xl font-bold text-gray-900 mt-2">Cuide bem dos seus olhos.</h2>
            <button className="mt-8 bg-otica-red text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-red-700">
              FALAR COM ESPECIALISTA
            </button>
          </div>
          {/* Popups (simplificados) */}
          <div className="absolute top-1/4 right-1/4 bg-white/90 p-3 rounded-md shadow-lg">
            <p className="text-sm font-medium">A saúde ocular é nossa prioridade</p>
          </div>
          <div className="absolute bottom-1/4 right-1/4 bg-gray-800 text-white p-3 rounded-md shadow-lg flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z"></path><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.022 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"></path></svg>
            <span className="text-sm font-medium">Alta Qualidade</span>
          </div>
        </div>
     </div>
  </div>
);

const CategoriesSection = () => (
  
  <div className="py-16 bg-white">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <span className="red-dot">Categorias Populares</span>
      <h2 className="text-4xl font-bold text-gray-900 mt-2">Óculos para todos e cada necessidade.</h2>
      {/* Tags de Categoria */}
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {['#Armações', '#Multifocais', '#Infantil', '#2026', '#Moda', '#ÓculosDeSol', '#LentesPolarizadas', '#ÓculosDePraia'].map(tag => (
          <span key={tag} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium">{tag}</span>
        ))}
      </div>
      {/* Grid de Imagens */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
        {/* Item 1 */}
        <div className="text-left">
          <img src={imgCategorias} alt="Óculos Feminino" className="w-full h-auto rounded-lg object-cover"/>
          <h3 className="mt-4 text-lg font-semibold">Óculos Feminino</h3>
          <p className="text-sm text-gray-600">Desenvolvidos em uma forma ultra-leve</p>
        </div>
        {/* Item 2 */}
        <div className="text-left">
          <img src={imgCategorias2} alt="Óculos Masculino" className="w-full h-auto rounded-lg object-cover"/>
          <h3 className="mt-4 text-lg font-semibold">Óculos Masculino</h3>
          <p className="text-sm text-gray-600">Nossos clássicos se moderniza, se tornando um item indispensável</p>
        </div>
        {/* Item 3 (Estilistas) - Ocupa 2 colunas de altura */}
        <div className="relative col-span-2 row-span-2 rounded-lg overflow-hidden min-h-[400px]">
           <img src={imgCategorias3} alt="Estilos Futuristas" className="w-full h-full object-cover"/>
           <div className="absolute inset-0 bg-black/10"></div>
           <span className="absolute bottom-4 left-4 bg-white/90 text-gray-900 text-lg px-4 py-2 rounded-md font-semibold">Estilos Futuristas</span>
        </div>
        {/* Item 4 */}
         <div className="text-left">
          <img src={imgCategorias5} alt="Óculos Infantil" className="w-full h-auto rounded-lg object-cover"/>
          <h3 className="mt-4 text-lg font-semibold">Óculos Infantil</h3>
          <p className="text-sm text-gray-600">Nossos modelos divertidos tornam as crianças ainda mais estilosas</p>
        </div>
        {/* Item 5 */}
         <div className="text-left">
          <img src={imgCategorias4} alt="Novidades" className="w-full h-auto rounded-lg object-cover"/>
          <h3 className="mt-4 text-lg font-semibold">Novidades</h3>
          <p className="text-sm text-gray-600">Você encontra lançamentos exclusivos somente na Ótica Hideki</p>
        </div>
      </div>
    </div>
  </div>
);

const PartnersSection = () => (
  // Imagem 4: "Linha Completa de Óculos"
  <div className="py-16 bg-otica-gray">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <span className="red-dot">Nossos Parceiros</span>
      <h2 className="text-4xl font-bold text-gray-900 mt-2">Linha Completa de Lentes</h2>
      <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
        Trabalhamos com as melhores marcas para oferecer a você uma experiência sem igual
      </p>
      {/* Slider de Logos (Simplificado como grid) */}
      <div className="mt-12">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-x-8 gap-y-12 items-center">
          <img src={imgMarcas1} alt="HB" className="mx-auto" />
          <img src={imgMarcas2} alt="Optiswiss" className="mx-auto" />
          <img src={imgMarcas3} alt="Kodak" className="mx-auto" />
          <img src={imgMarcas4} alt="Varilux" className="mx-auto" />
          <img src={imgMarcas5} alt="Transitions" className="mx-auto" />
          <img src={imgMarcas6} alt="Lentes Vision DT" className="mx-auto" />

          
        </div>
        
      </div>
      <div className="mt-16 rounded-lg overflow-hidden">
        <img src={imgCasal} alt="Casal" className="w-full h-auto object-cover"/>
      </div>
    </div>
  </div>
);

const PostCard = ({ post }) => (
  <div className="border border-gray-200 rounded-lg overflow-hidden">
    
    <img 
      src={post?.enclosure?.link || "https://placehold.co/400x250/D9D9D9/808080?text=Notícia"} 
      alt={post.title} 
      className="w-full h-48 object-cover"
    />

    <div className="p-4">
      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
        {post.categories && post.categories.length > 0 ? post.categories[0] : 'Notícias'}
      </span>
      <h3 className="mt-2 font-semibold">{post.title}</h3>
      <a 
        href={post.link} 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-sm font-medium text-otica-blue hover:underline mt-1 block"
      >
        LEIA MAIS ▸
      </a>
      <p className="text-xs text-gray-400 mt-3">
        {new Date(post.pubDate).toLocaleDateString()}
      </p>
    </div>
  </div>
);
const BlogSection = () => {
  // 1. Criar estados para guardar os posts, o carregamento e possíveis erros
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. Criar o efeito para buscar os dados QUANDO o componente carregar
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // !!! ATENÇÃO: Troque esta URL pela sua API de notícias !!!
        // Exemplo usando rss2json com um feed genérico de saúde do NYT
        const response = await fetch('https://api.rss2json.com/v1/api.json?rss_url=https://oticarevista.com.br/noticias/feed/');
        
        if (!response.ok) {
          throw new Error('Falha ao buscar notícias');
        }
        
        const data = await response.json();
        
        console.log('Dados recebidos da API de notícias:', data); 

        setPosts(data.items.slice(0, 3)); 

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []); // O array vazio [] significa que este useEffect roda SÓ UMA VEZ, quando o componente é montado.

  // 3. Renderizar o conteúdo
  const renderPosts = () => {
    if (loading) {
      return <p className="text-gray-600">Carregando últimas notícias...</p>;
    }

    if (error) {
      return <p className="text-red-600">Erro ao carregar notícias: {error}</p>;
    }

    if (posts.length === 0) {
      return <p className="text-gray-600">Nenhuma notícia encontrada.</p>;
    }

    // Se tivermos posts, mapeamos eles para o componente PostCard
    return posts.map((post) => (
      <PostCard post={post} key={post.guid || post.link} />
    ));
  };

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Coluna de Texto (permanece igual) */}
          <div className="lg:col-span-1">
            <span className="red-dot">Nosso Blog</span>
            <h2 className="text-5xl font-bold text-gray-900 mt-2">Informar, educar e inspirar</h2>
            <p className="mt-4 text-lg text-gray-600">
              Descubra as últimas novidades do mundo óptico e eleve seu conhecimento sobre saúde visual.
            </p>
          </div>
          
          {/* Coluna de Posts (agora dinâmica) */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Aqui é onde a mágica acontece */}
            {renderPosts()}
          </div>
        </div>
      </div>
    </div>
  );
};

const NewsletterSection = () => (
  // Imagem 5: "Receba Novidades"
  <div className="py-16 bg-otica-gray">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Imagem */}
        <div>
          <img src={imgNoticia} alt="Homem apontando" className="w-full h-auto"/>
        </div>
        {/* Formulário */}
        <div>
          <span className="red-dot">Mantenha-se Conectado Conosco</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2">Receba Novidades sobre Modelos, Promoções e muito mais</h2>
          <p className="mt-4 text-lg text-gray-600">
            Inscreva-se e fique por dentro da Ótica Hideki
          </p>
          <form className="mt-8 flex">
            <input 
              type="email" 
              placeholder="Email" 
              className="flex-grow rounded-l-md border-gray-300 shadow-sm focus:border-otica-blue focus:ring-otica-blue"
            />
            <button 
              type="submit"
              className="bg-otica-red text-white px-6 py-3 rounded-r-md text-sm font-medium hover:bg-red-700"
            >
              ENVIAR
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
);


const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <ExcellenceSection />
      <NewsSection />
      <EyeCareSection />
      <CategoriesSection />
      <PartnersSection />
      <BlogSection />
      <NewsletterSection />
    </div>
  );
};

export default HomePage;