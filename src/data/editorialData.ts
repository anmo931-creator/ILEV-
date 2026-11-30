import { BlogArticle, LegalDocId } from '../types/index.ts';
import { IMG } from './products.ts';
import { Language } from './../i18n/translations.ts';

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'colorimetria-subtons-pintallavis',
    category: {
      ca: 'Colorimetria',
      en: 'Colorimetry',
      fr: 'Colorimétrie',
    },
    date: {
      ca: '19 novembre 2026',
      en: '19 November 2026',
      fr: '19 novembre 2026',
    },
    readTime: {
      ca: '4 min de lectura',
      en: '4 min read',
      fr: '4 min de lecture',
    },
    author: 'Clara Vives',
    authorRole: {
      ca: 'Directora d’Estudi Cromàtic · Barcelona',
      en: 'Color Studio Director · Barcelona',
      fr: 'Directrice Studio Couleur · Barcelone',
    },
    title: {
      ca: 'Com identificar el teu subto de pell per escollir el vermell o nude perfecte',
      en: 'How to read your skin undertone to pick the right red or daily nude lipstick',
      fr: 'Comment identifier votre sous-ton pour choisir le rouge ou nude idéal',
    },
    excerpt: {
      ca: 'La clau d’un pintallavis afavoridor no rau només en si la pell és clara o fosca, sinó en l’equilibri entre pigments freds blavosos i càlids terracota.',
      en: 'Finding a flattering shade isn’t simply about fair versus deep skin—it hinges on balancing cool blue reds against warm terracotta pigments.',
      fr: 'Choisir une teinte flatteuse ne dépend pas que de la carnation, mais de l’équilibre entre pigments froids bleutés et chauds terracotta.',
    },
    image: IMG.MODEL_CARMIN,
    content: {
      ca: [
        'Moltes clientes pensen que el pintallavis vermell no les afavoreix perquè n’han provat un amb el subto invers a la seva pell. Un vermell amb base taronja sobre pell freda tendeix a apagar el somriure, mentre que un carmí amb subto blau emblanqueix òpticament les dents a l’instant.',
        'Per identificar el vostre subto a casa només cal observar com reacciona el rostre al sol o quins metalls il·luminen més la pell: si l’or blanc i la plata us aporten frescor, aposteu per tons freds com Rouge Carmin o Bordeaux Minuit; si l’or groc escalfa les vostres faccions, trieu Terracotta Sienne o Miel Glacé.',
        'Els tons neutres com Bois de Rose i Nude Poudre funcionen com a comodí universal perquè equilibren porcions idèntiques de pigment càlid i fred.',
      ],
      en: [
        'Many clients assume red lipstick doesn’t suit them simply because they tried the opposite undertone. An orange-based red on cool undertones dims brightness, whereas blue-balanced Rouge Carmin makes teeth appear noticeably brighter.',
        'At home, check whether silver or yellow gold brings more clarity around your jawline: cool-toned complexions shine in Rouge Carmin and Bordeaux Minuit, while golden undertones come alive in Terracotta Sienne and Miel Glacé.',
        'Balanced neutrals like Bois de Rose blend equal parts warm and cool mineral pigment so they flatter virtually every skin depth effortlessly.',
      ],
      fr: [
        'Nombreuses sont les clientes pensant que le rouge ne leur va pas simplement à cause d’un sous-ton inadapté. Un rouge orangé terne sur peau froide éteint le teint, là où un carmin équilibré en bleu illumine le sourire.',
        'À la maison, observez si l’argent ou l’or jaune éclaire davantage votre visage : les carnations froides rayonnent avec Rouge Carmin et Bordeaux Minuit ; les peaux dorées s’épanouissent dans Terracotta Sienne.',
        'Les neutres comme Bois de Rose combinent proportions égales de pigments chauds et froids pour s’adapter universellement.',
      ],
    },
  },
  {
    id: 'innovacio-2en1-ritual-bossa',
    category: {
      ca: 'Innovació',
      en: 'Innovation',
      fr: 'Innovation',
    },
    date: {
      ca: '12 novembre 2026',
      en: '12 November 2026',
      fr: '12 novembre 2026',
    },
    readTime: {
      ca: '3 min de lectura',
      en: '3 min read',
      fr: '3 min de lecture',
    },
    author: 'Marc Solà',
    authorRole: {
      ca: 'Enginyer de Disseny d’Envasos · París',
      en: 'Packaging Design Lead · Paris',
      fr: 'Responsable Design Packaging · Paris',
    },
    title: {
      ca: 'Per què l’estilet 2-en-1 elimina l’etern problema d’aparellar perfilador i barra',
      en: 'Why the 2-in-1 dual-ended tube solves mismatched lip liner and lipstick',
      fr: 'Pourquoi le stylo 2-en-1 résout l’accord entre crayon et rouge à lèvres',
    },
    excerpt: {
      ca: 'Dues fórmules diferents —cera seca anti-migració en un extrem i vellut pigmentat a l’altre— calibrades sota el mateix codi cromàtic.',
      en: 'Two distinct textures—bleed-blocking wax liner on one side and whipped velvet color on the other—calibrated from a single pigment master.',
      fr: 'Deux textures complémentaires — cire contour anti-filage d’un côté et velours pigmenté de l’autre — calibrées sur le même maître pigmentaire.',
    },
    image: IMG.DUAL_CLEAN,
    content: {
      ca: [
        'Trobar un perfilador que no quedi massa fosc ni massa taronja respecte a la barra preferida sol exigir provar mitja botiga. Amb l’Estilet Dual 2-en-1 vam decidir partir de la mateixa pasta pigmentària abans d’emmotllar les dues textures.',
        'El costat del perfilador conté un percentatge superior de ceres vegetals de carnauba i candelilla per frenar qualsevol migració, mentre que l’altre extrem incorpora tripèptids i mantega de karité per lliscar com seda.',
        'En un sol tub metàl·lic daurat porteu tot el necessari al vostre necesser per definir, omplir i retocar durant 12 hores.',
      ],
      en: [
        'Matching a lip pencil to your favorite lipstick usually means swatching half a counter. For Estilet Dual 2-en-1, our chemists formulate both ends from the exact same ground mineral pigment batch.',
        'The liner tip uses denser plant candelilla and carnauba waxes to lock edges crisp, while the lipstick bullet blends tripeptides and organic shea for cushioned slip.',
        'Slipping one slim dual-ended tube inside your makeup pouch cuts clutter in half and delivers razor-sharp lips anywhere.',
      ],
      fr: [
        'Trouver un crayon de la même nuance que son rouge demande souvent de longues recherches. Pour Estilet Dual 2-en-1, les deux embouts partagent exactement le même lot de pigments minéraux.',
        'La mine du crayon concentre cires de candelilla et carnauba pour fixer le contour, tandis que le raisin mêle tripeptides et karité bio.',
        'Un seul stylo doré suffit désormais dans votre trousse pour redessiner et colorer en 20 secondes.',
      ],
    },
  },
  {
    id: 'organitzar-necesser-maquillatge-viatge',
    category: {
      ca: 'Necessers & Viatge',
      en: 'Pouches & Travel',
      fr: 'Trousses & Voyage',
    },
    date: {
      ca: '04 novembre 2026',
      en: '4 November 2026',
      fr: '4 novembre 2026',
    },
    readTime: {
      ca: '4 min de lectura',
      en: '4 min read',
      fr: '4 min de lecture',
    },
    author: 'Júlia Riera',
    authorRole: {
      ca: 'Dissenyadora Tèxtil d’Atelier · Barcelona',
      en: 'Textile Atelier Designer · Barcelona',
      fr: 'Créatrice Textile Atelier · Barcelone',
    },
    title: {
      ca: 'Guia per protegir els teus pintallavis i pinzells dins del necesser diari',
      en: 'How to protect your lipsticks and brushes inside your everyday makeup pouch',
      fr: 'Comment protéger rouges à lèvres et pinceaux dans votre trousse quotidienne',
    },
    excerpt: {
      ca: 'Eviteu puntes trencades i taps bruts escollint compartiments verticals, folres rentables i teixits que amorteeixen impactes dins la bossa.',
      en: 'Prevent crushed tips and messy caps with vertical elastic loops, wipe-clean satin linings, and cushioned organic linen or velvet cases.',
      fr: 'Évitez les mines cassées grâce aux passants élastiques verticaux, doublures imperméables et textiles rembourrés en lin ou velours.',
    },
    image: IMG.POUCH_LINEN,
    content: {
      ca: [
        'Gran part del desgast dels pintallavis i perfiladors no es produeix en usar-los, sinó pel frec continu i els cops contra claus o mòbils al fons d’una bossa de mà.',
        'Per això els 20 necessers de la col·lecció ILEVÉ incorporen bandes elàstiques verticals per subjectar barres i perfiladors drets, a més d’un folre interior impermeable que s’eixuga en segons amb un drap humit.',
        'Per a ús diari us recomanem l’Estoig Slim o el Necesser Lli Natural; per a caps de setmana o kits complets amb tots els glossos, el Vanity Estructurat manté cada peça estable.',
      ],
      en: [
        'Most wear on precious lipsticks and liner caps doesn’t happen on your vanity—it comes from rattling loosely at the bottom of a handbag next to keys.',
        'Every ILEVÉ pouch features upright elastic slots to hold tubes vertical alongside a stain-resistant satin interior you can wipe clean in seconds.',
        'Choose linen clutches for light handbag touch-ups or our structured vegan-leather vanity case for weekend escapes.',
      ],
      fr: [
        'L’usure prématurée des rouges et crayons provient surtout des chocs dans le sac à main. Nos 20 trousses ILEVÉ intègrent des passants élastiques verticaux et une doublure lavable.',
        'Optez pour notre trousse en lin naturel au quotidien ou le vanity structuré pour emporter toute votre collection en voyage.',
      ],
    },
  },
  {
    id: 'ciencia-peptids-biomimetics-llavis',
    category: {
      ca: 'Formulació',
      en: 'Formulation',
      fr: 'Formulation',
    },
    date: {
      ca: '27 octubre 2026',
      en: '27 October 2026',
      fr: '27 octobre 2026',
    },
    readTime: {
      ca: '5 min de lectura',
      en: '5 min read',
      fr: '5 min de lecture',
    },
    author: 'Dra. Laure Moreau',
    authorRole: {
      ca: 'Directora Científica de Formulació · París',
      en: 'Head of Formulation Science · Paris',
      fr: 'Directrice Scientifique Formulation · Paris',
    },
    title: {
      ca: 'Tripèptids vs. irritants picants: per què el nostre gloss dona volum sense irritar',
      en: 'Biomimetic peptides vs. stinging irritants: lip plumping without irritation',
      fr: 'Tripeptides vs agents irritants : repulper les lèvres sans picotement',
    },
    excerpt: {
      ca: 'Els voluminitzadors antics inflamen superficialment amb capsaïcina o mentol. Nosaltres treballem amb pèptids que reforcen l’elasticitat real de la pell.',
      en: 'Traditional plumpers swell lips briefly through harsh tingling irritants. Biomimetic tripeptides actually support collagen firmness and deep moisture.',
      fr: 'Les repulpants classiques irritent la muqueuse par picotement. Nos tripeptides biomimétiques soutiennent fermeté et hydratation durable.',
    },
    image: IMG.EDITORIAL,
    content: {
      ca: [
        'La mucosa labial és fins a cinc vegades més fina que la pell de les galtes i no disposa de glàndules sebàcies pròpies. Sotmetre-la a irritants picants pot generar sequedat de rebot al cap d’unes hores.',
        'Al nostre laboratori parisenc substituïm el mentol agressiu per Palmitoyl Tripeptide-1 i esferes d’àcid hialurònic micronitzat suspeses en escualà vegetal.',
        'El resultat en aplicar els nostres 20 glossos i olis és un efecte mirall immediat amb una millora progressiva de la suavitat i definició després de dues setmanes d’ús.',
      ],
      en: [
        'Lip skin is up to five times thinner than facial skin and lacks oil glands, so stinging chili or high-menthol plumpers often trigger rebound chapping.',
        'Our Paris lab replaces harsh irritants with Palmitoyl Tripeptide-1 and micronized hyaluronic spheres inside plant-derived squalane.',
        'You get glassy instant mirror shine plus measurably smoother, fuller lips after two weeks of daily wear.',
      ],
      fr: [
        'La muqueuse labiale est cinq fois plus fine que le reste du visage. Les actifs piquants provoquent souvent un dessèchement secondaire.',
        'Notre laboratoire remplace ces irritants par du Palmitoyl Tripeptide-1 et de l’acide hyaluronique micronisé dans du squalane végétal pur.',
        'Vous profitez d’un éclat miroir immédiat tout en renforçant la souplesse réelle des lèvres jour après jour.',
      ],
    },
  },
];

export const LEGAL_DOCUMENTS: Record<
  LegalDocId,
  {
    title: Record<Language, string>;
    updated: Record<Language, string>;
    sections: { heading: Record<Language, string>; body: Record<Language, string> }[];
  }
> = {
  'avis-legal': {
    title: {
      ca: 'Avís Legal i Dades Corporatives',
      en: 'Legal Notice & Corporate Information',
      fr: 'Mentions Légales & Informations',
    },
    updated: {
      ca: 'Actualitzat: novembre 2026',
      en: 'Updated: November 2026',
      fr: 'Mis à jour : novembre 2026',
    },
    sections: [
      {
        heading: {
          ca: '1. Titular del Lloc Web',
          en: '1. Website Owner',
          fr: '1. Éditeur du Site',
        },
        body: {
          ca: 'En compliment de la normativa vigent, s’informa que aquest web pertany a ILEVÉ BEAUTÉ S.L., amb domicili social al Passeig de Gràcia, 42, 08007 Barcelona, CIF B-68104592, correu de contacte bonjour@ilevebeaute.com i telèfon +34 934 128 450.',
          en: 'This storefront is operated by ILEVÉ BEAUTÉ S.L., registered at Passeig de Gràcia, 42, 08007 Barcelona (Tax ID B-68104592), email bonjour@ilevebeaute.com, phone +34 934 128 450.',
          fr: 'Ce site est édité par ILEVÉ BEAUTÉ S.L., domiciliée Passeig de Gràcia, 42, 08007 Barcelone, e-mail bonjour@ilevebeaute.com, téléphone +34 934 128 450.',
        },
      },
      {
        heading: {
          ca: '2. Propietat Intel·lectual i Marques',
          en: '2. Intellectual Property',
          fr: '2. Propriété Intellectuelle',
        },
        body: {
          ca: 'La marca ILEVÉ, els noms de col·leccions, textos descriptius i fotografies d’estudi són titularitat exclusiva d’ILEVÉ BEAUTÉ S.L.',
          en: 'The ILEVÉ trademark, collection names, descriptive texts, and studio photography remain the exclusive property of ILEVÉ BEAUTÉ S.L.',
          fr: 'La marque ILEVÉ, les visuels produits et les textes sont la propriété exclusive d’ILEVÉ BEAUTÉ S.L.',
        },
      },
    ],
  },
  privacitat: {
    title: {
      ca: 'Política de Privacitat (RGPD)',
      en: 'Privacy Policy (GDPR)',
      fr: 'Politique de Confidentialité (RGPD)',
    },
    updated: {
      ca: 'Actualitzat: novembre 2026',
      en: 'Updated: November 2026',
      fr: 'Mis à jour : novembre 2026',
    },
    sections: [
      {
        heading: {
          ca: '1. Tractament de Dades Personals',
          en: '1. Personal Data Processing',
          fr: '1. Traitement des Données Personnelles',
        },
        body: {
          ca: 'Les dades facilitades al formulari de contacte o durant el procés de compra s’utilitzen únicament per gestionar enviaments, atenció personalitzada de tons i consultes corporatives.',
          en: 'Information submitted via contact or checkout forms is strictly used to process deliveries, personalized shade consultations, and corporate inquiries.',
          fr: 'Les données saisies dans le formulaire de contact ou lors d’une commande servent exclusivement au suivi client et à la préparation des colis.',
        },
      },
      {
        heading: {
          ca: '2. Drets de les Persones Usuàries',
          en: '2. Your Rights',
          fr: '2. Vos Droits',
        },
        body: {
          ca: 'Podeu exercir els drets d’accés, rectificació i supressió escrivint a bonjour@ilevebeaute.com.',
          en: 'You may exercise access, correction, or deletion rights anytime at bonjour@ilevebeaute.com.',
          fr: 'Vous pouvez exercer vos droits d’accès, de rectification ou de suppression via bonjour@ilevebeaute.com.',
        },
      },
    ],
  },
  cookies: {
    title: {
      ca: 'Política de Cookies',
      en: 'Cookies Policy',
      fr: 'Politique de Cookies',
    },
    updated: {
      ca: 'Actualitzat: novembre 2026',
      en: 'Updated: November 2026',
      fr: 'Mis à jour : novembre 2026',
    },
    sections: [
      {
        heading: {
          ca: '1. Cookies Tècniques Necessàries',
          en: '1. Essential Functional Cookies',
          fr: '1. Cookies Techniques Essentiels',
        },
        body: {
          ca: 'Aquest web només utilitza emmagatzematge tècnic local per conservar l’idioma escollit (Català, English o Français) i els articles de la vostra bossa de compra.',
          en: 'This website only uses essential local storage to remember your selected language (CA/EN/FR) and shopping bag items.',
          fr: 'Ce site utilise uniquement le stockage local technique pour mémoriser votre langue choisie et votre panier.',
        },
      },
    ],
  },
};
