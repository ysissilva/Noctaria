/**
 * Game Data Structures & State for NOCTÁRIA: A Academia das Mil Portas
 * Supports full narrative progression across Prologue, 8 Phases, and Epilogue.
 */

export const CHARACTERS = {
  elias: {
    id: 'elias',
    name: 'Elias Crowe',
    title: 'Estudante da Noite',
    role: 'Estudante veterano e guardião familiar',
    description: 'Sarcástico, perspicaz e cauteloso. Possui cabelo preto rebelde e olhar intenso. Sua linhagem guardava uma das antigas Chaves das Mil Portas.',
    portraitIcon: 'crow',
    image: '/assets/images/characters/elias_crowe.jpg',
    avatarSvg: `<img src="/assets/images/characters/elias_crowe.jpg" alt="Elias Crowe" class="portrait-art">`
  },
  morgana: {
    id: 'morgana',
    name: 'Morgana Vale',
    title: 'Diretora da Academia',
    role: 'Diretora e Grã-Mestra de Noctária',
    description: 'Elegante, solene e misteriosa. Carrega chaves de prata e acredita que o sacrifício de memórias é o único escudo contra o Vazio Cósmico.',
    portraitIcon: 'key',
    image: '/assets/images/characters/morgana_vale.jpg',
    avatarSvg: `<img src="/assets/images/characters/morgana_vale.jpg" alt="Morgana Vale" class="portrait-art">`
  },
  octavian: {
    id: 'octavian',
    name: 'Prof. Octavian Wren',
    title: 'Curador dos Arquivos & Alquimia',
    role: 'Mestre Historiador e Pesquisador de Lembranças',
    description: 'Sábio solene de olhar perspicaz. Especialista em alquimia e memórias, dividido entre ajudar o protagonista e proteger seus próprios segredos.',
    portraitIcon: 'book',
    image: '/assets/images/characters/octavian_wren.jpg',
    avatarSvg: `<img src="/assets/images/characters/octavian_wren.jpg" alt="Prof. Octavian Wren" class="portrait-art">`
  },
  celeste: {
    id: 'celeste',
    name: 'Celeste Veyra',
    title: 'Alquimista das Sombras',
    role: 'Estudante de Essências e Selos Arcanos',
    description: 'Curiosa, destemida e genial na manipulação de caldeirões. Auxilia na decodificação de anomalias dimensionais e no refino de elixires.',
    portraitIcon: 'flask',
    image: '/assets/images/characters/celeste_veyra.jpg',
    avatarSvg: `<img src="/assets/images/characters/celeste_veyra.jpg" alt="Celeste Veyra" class="portrait-art">`
  },
  seraphine: {
    id: 'seraphine',
    name: 'Seraphine Ashford',
    title: 'A Estudante Apagada',
    role: 'Pesquisadora brilhante presa no Entretempo',
    description: 'Curiosa, determinada e brilhante. Descobriu a verdade sobre o ritual das 13 badaladas e deixou pistas antes de ser banida para o tempo congelado.',
    portraitIcon: 'ghost',
    image: '/assets/images/characters/seraphine_ashford.jpg',
    avatarSvg: `<img src="/assets/images/characters/seraphine_ashford.jpg" alt="Seraphine Ashford" class="portrait-art">`
  },
  vespera: {
    id: 'vespera',
    name: 'Madam Vespera',
    title: 'A Bibliotecária Velada',
    role: 'Guardiã dos Manuscritos Proibidos',
    description: 'Figura serena de olhos vendados por seda rúnica. Conhece cada tomo vivo e guarda os segredos contidos nos arquivos proibidos.',
    portraitIcon: 'scroll',
    image: '/assets/images/characters/madam_vespera.jpg',
    avatarSvg: `<img src="/assets/images/characters/madam_vespera.jpg" alt="Madam Vespera" class="portrait-art">`
  }
};

export const SPELLS_DATABASE = {
  revelare: {
    id: 'revelare',
    name: 'REVELARE',
    color: '#A58AE8',
    description: 'Feitiço de clarividência. Rasga o véu arcano para revelar inscrições ocultas, objetos invisíveis e portas seladas.',
    icon: '✦',
    unlockedAtPhase: 'phase_2'
  },
  apertura: {
    id: 'apertura',
    name: 'APERTURA',
    color: '#B7B7C8',
    description: 'Encantamento ancestral de destrancamento rúnico. Ativa mecanismos mágicos e chaves dimensionais.',
    icon: '🗝',
    unlockedAtPhase: 'phase_4'
  },
  memoria: {
    id: 'memoria',
    name: 'MEMORIA',
    color: '#5376C8',
    description: 'Resgata fragmentos de memórias, ecos congelados no tempo e reconstrói eventos passados.',
    icon: '🕮',
    unlockedAtPhase: 'phase_6'
  }
};

export const PHASES_CONFIG = {
  prologue: {
    id: 'prologue',
    number: 0,
    title: 'Prólogo — A Carta sem Remetente',
    scene: 'courtyard',
    locationName: 'Pátio dos Portões da Noite',
    category: 'Entrada Principal',
    coordinates: { x: 18, y: 78 },
    atmosphere: 'Névoa gélida, gárgulas em vigília e o farfalhar de corvos sob a lua crescente.',
    description: 'Os portões de ferro forjado de Noctária abrem-se sob a chuva cinzenta. Uma carta sem remetente selada por treze estrelas trouxe você até aqui.',
    cluesHere: ['Carta Caída na Escadaria', 'Porta Fantasma das Treze Badaladas'],
    lockReason: 'Aberto desde o início da jornada.',
    unlockRequirement: 'Ponto de partida do Iniciado.'
  },
  phase_1: {
    id: 'phase_1',
    number: 1,
    title: 'Fase 1 — O Nome que Não Existe',
    scene: 'ashes_hall',
    locationName: 'Salão das Cinzas • Ala Central',
    category: 'Ala Central',
    coordinates: { x: 38, y: 68 },
    atmosphere: 'Vitrais violetas projetam sombras afiadas sobre o piso de mármore e o relógio astronômico.',
    description: 'O grande vestíbulo central da academia. Murais estudantis e arquivos oficiais revelam um mistério sombrio: o nome de Seraphine Ashford foi violentamente raspado de todos os registros.',
    cluesHere: ['Retrato Raspado', 'Livro de Matrículas Alterado', 'Aviso Estudantil Apagado'],
    lockReason: 'Os portões internos do saguão exigem presenciar o soar do sino misterioso.',
    unlockRequirement: 'Conclua o Prólogo: fale com Elias, leia a carta caída e presencie o sino de 13 badaladas.'
  },
  phase_2: {
    id: 'phase_2',
    number: 2,
    title: 'Capítulo 2 — Fragmentos de Memória',
    scene: 'alchemy_lab',
    locationName: 'Sala de Alquimia • Ala Subterrânea',
    category: 'Cripta Alquímica',
    coordinates: { x: 42, y: 44 },
    atmosphere: 'Velas douradas e reflexos azulados banham armários antigos, frascos luminescentes e pergaminhos com fórmulas esquecidas.',
    description: 'Os documentos do Salão das Cinzas revelaram que Seraphine frequentava a antiga Sala de Alquimia em busca de experimentos ligados à memória.',
    cluesHere: ['Livros de Alquimia', 'Fórmula Incompleta', 'Anotação de Seraphine', 'Poção da Lembrança'],
    lockReason: 'A Sala de Alquimia permanece selada até que a identidade de Seraphine seja confirmada.',
    unlockRequirement: 'Conclua o Capítulo 1: confirme com Elias que Seraphine Ashford foi apagada dos registros.'
  },
  phase_3: {
    id: 'phase_3',
    number: 3,
    title: 'Arquivo Restrito — A Biblioteca Velada',
    scene: 'library',
    locationName: 'A Biblioteca Velada • Arquivo Restrito',
    category: 'Arquivo Restrito',
    coordinates: { x: 58, y: 62 },
    atmosphere: 'Estantes infinitas que desafiam a gravidade e o sussurro constante de páginas vivas.',
    description: 'Guarnecida pela enigmática Madam Vespera, a biblioteca oculta manuscritos ancestrais e a fórmula do feitiço Revelare, essencial para enxergar o que o véu esconde.',
    cluesHere: ['Fragmentos A, B e C do Manuscrito', 'Inscrição de Revelare'],
    lockReason: 'Os arquivos restritos se abrem para quem já iniciou a investigação alquímica.',
    unlockRequirement: 'Avance pelo Capítulo 2: explore a Sala de Alquimia e acesse os arquivos pelo Mapa Arcano.'
  },
  phase_4: {
    id: 'phase_4',
    number: 4,
    title: 'Capítulo 3 — A Chave de Elias',
    scene: 'dormitory',
    locationName: 'Dormitório da Noite e Pátio Interno',
    category: 'Alas Residenciais',
    coordinates: { x: 25, y: 46 },
    atmosphere: 'Chamas crepitam na lareira de pedra enquanto a chuva fustiga as janelas em arco ogival.',
    description: 'A linhagem de Elias Crowe esteve ligada à fundação de Noctária. A memória revelada pela poção aponta para um objeto oculto nos aposentos.',
    cluesHere: ['Diário de Elias Crowe', 'Chave da Lareira', 'Primeira Chave Dimensional'],
    lockReason: 'Os aposentos dos veteranos estão fechados para novatos sem pistas sólidas.',
    unlockRequirement: 'Conclua o Capítulo 2: ative a Poção da Lembrança e investigue o último registro de Seraphine.'
  },
  phase_5: {
    id: 'phase_5',
    number: 5,
    title: 'Fase 5 — A Ala Lacrada',
    scene: 'sealed_wing',
    locationName: 'A Ala Lacrada • Mansão Primitiva',
    category: 'Ala Proibida',
    coordinates: { x: 74, y: 48 },
    atmosphere: 'Tapeçarias rasgadas e runas estalando com perigo mortal na escuridão abandonada.',
    description: 'Uma área interditada após o grande incêndio de 1899. Armadilhas arcanas e uma galeria cronológica de retratos guardam o Segundo Fragmento de Chave.',
    cluesHere: ['Retratos Históricos (1842-1923)', 'Gravação Espectral de Morgana', 'Segundo Fragmento da Chave'],
    lockReason: 'A entrada foi lacrada com ferrolhos rúnicos após o incêndio histórico.',
    unlockRequirement: 'Conclua a Fase 4: obtenha a Primeira Chave Dimensional no baú de Elias Crowe e aprenda APERTURA.'
  },
  phase_6: {
    id: 'phase_6',
    number: 6,
    title: 'Fase 6 — A Galeria das Mil Portas',
    scene: 'gallery_doors',
    locationName: 'A Galeria Impossível das Mil Portas',
    category: 'Limiar Dimensional',
    coordinates: { x: 50, y: 30 },
    atmosphere: 'Portais flutuam suspensos sobre o abismo do Vazio, ressoando com ecos de outras realidades.',
    description: 'O ponto de convergência de todos os caminhos. Cinco portas monumentais desafiam a lógica, mas apenas a Porta das Treze Estrelas conduz ao cativeiro de Seraphine.',
    cluesHere: ['Pingente Estelar de Seraphine', 'Ressonância das Portas', 'Passagem para o Entretempo'],
    lockReason: 'O limiar das portas impossíveis requer a união dos dois fragmentos de chave.',
    unlockRequirement: 'Conclua a Fase 5: solucione os retratos históricos na Ala Lacrada e obtenha o Segundo Fragmento.'
  },
  phase_7: {
    id: 'phase_7',
    number: 7,
    title: 'Fase 7 — O Reino Onde o Tempo Parou',
    scene: 'timeless_realm',
    locationName: 'Dimensão do Entretempo • Ecos Congelados',
    category: 'Plano Extradimensional',
    coordinates: { x: 70, y: 20 },
    atmosphere: 'Gotas de chuva e cacos de vidro suspensos no ar estático sob uma aurora violeta imutável.',
    description: 'O tempo foi congelado nesta fenda do Vazio. Seraphine Ashford resiste em forma espectral enquanto você reconstrói os três ecos temporais com o feitiço Memoria.',
    cluesHere: ['Ecos Temporais 1, 2 e 3', 'O Segredo das 13 Badaladas', 'Resgate de Seraphine'],
    lockReason: 'Uma fenda temporal inacessível sem a abertura da Porta das Treze Estrelas.',
    unlockRequirement: 'Conclua a Fase 6: encontre o Pingente de Seraphine e use APERTURA na Porta das Estrelas.'
  },
  phase_8: {
    id: 'phase_8',
    number: 8,
    title: 'Fase 8 — O Ritual das Treze Badaladas',
    scene: 'central_chamber',
    locationName: 'Câmara Central Subterrânea • Altar Cósmico',
    category: 'Coração de Noctária',
    coordinates: { x: 50, y: 12 },
    atmosphere: 'O Altar de Obsidiana pulsa com luz ultravioleta e 13 pêndulos astronômicos em sincronia.',
    description: 'O confronto culminante com a Diretora Morgana Vale. O alinhamento dos pêndulos celestes selará para sempre o destino da academia e de todos os seus habitantes.',
    cluesHere: ['Alinhamento dos 13 Pêndulos', 'Julgamento Final', 'O Destino de Noctária'],
    lockReason: 'O santuário subterrâneo de Morgana só é alcançado resgatando Seraphine do Entretempo.',
    unlockRequirement: 'Conclua a Fase 7: reconstrua os 3 ecos com MEMORIA e liberte Seraphine do congelamento temporal.'
  },
  epilogue: {
    id: 'epilogue',
    number: 9,
    title: 'Epílogo — O Outro Lado',
    scene: 'epilogue_room',
    locationName: 'Aposentos do Protagonista • Madrugada',
    category: 'Amanhecer em Noctária',
    coordinates: { x: 84, y: 80 },
    atmosphere: 'A aurora prateada clareia a bruma que repousa sobre as torres pontiagudas de pedra.',
    description: 'Com a crise resolvida, a tranquilidade reina nas dependências da academia... até uma nova carta selada aparecer silenciosamente sobre a escrivaninha.',
    cluesHere: ['Nova Carta Misteriosa', 'A Chave Impossível', 'Crônicas Finais'],
    lockReason: 'Apenas aqueles que enfrentaram o ritual final despertam na manhã seguinte.',
    unlockRequirement: 'Conclua a Fase 8: alinhe as treze badaladas no altar e decida o destino final de Noctária.'
  }
};

export const INITIAL_STATE = {
  version: '2.0.0',
  currentChapter: 'prologue', // 'prologue' | 'phase_1' .. 'phase_8' | 'epilogue'
  currentScene: 'courtyard',
  unlockedScenes: ['courtyard'],
  player: {
    name: 'Iniciado',
    inventory: [
      {
        id: 'initial_letter',
        name: 'Carta com Símbolo de Estrelas',
        icon: '✉',
        description: 'Um convite sem remetente impresso em pergaminho azul-escuro com o símbolo de uma porta cercada por treze estrelas.'
      }
    ],
    spells: [], // Unlocked progressively: 'revelare', 'apertura', 'memoria'
    clues: [
      {
        id: 'clue_invitation',
        title: 'O Convite Sem Nome',
        description: 'A carta convidando você para Noctária trazia apenas um brasão: uma porta entre estrelas e treze pontos cardeais.',
        location: 'Portões da Noite',
        date: 'Prólogo'
      }
    ],
    relationships: {
      elias: 0,
      morgana: 0,
      octavian: 0,
      celeste: 0,
      seraphine: 0,
      vespera: 0
    },
    choices: {
      eliasTrust: 'none', // 'trusted' | 'confronted'
      octavianStance: 'none', // 'seraphine_inquiry' | 'confronted_hiding' | 'room_events'
      potionDrinker: 'none', // 'self' | 'elias'
      endingChosen: 'none' // 'sealed' | 'guardian' | 'forbidden'
    },
    flags: {
      // Prologue
      courtyardEliasMet: false,
      staircaseLetterExamined: false,
      prologueChimeRang: false,
      phantomDoorVanished: false,
      prologueCompleted: false,

      // Phase 1 (Capítulo 1: O Nome que Não Existe)
      phase1TalkedElias: false,
      noticeBoardExamined: false,
      erasedPhotoExamined: false,
      alteredLedgerExamined: false,
      seraphineNameDiscovered: false,
      phase1Completed: false,

      // Capítulo 2: Fragmentos de Memória (Sala de Alquimia)
      chapter2IntroSeen: false,
      ch2MissionStage: 1,
      ch2BooksExamined: false,
      ch2FormulaFound: false,
      ch2SeraphineNoteFound: false,
      ch2MissingIngredientsKnown: false,
      ch2CabinetsInvestigated: false,
      ch2IngredientsOrganized: false,
      ch2InstructionsFollowed: false,
      ch2PotionActivated: false,
      ch2MemoryInvestigated: false,
      ch2LocationIdentified: false,
      ch2EliasClueFound: false,
      ch2FinalDiscoveryLogged: false,

      // Phase 2 (Biblioteca Velada)
      vesperaTalked: false,
      fragment1Found: false,
      fragment2Found: false,
      fragment3Found: false,
      manuscriptPuzzleSolved: false,
      revelareLearned: false,
      phase2Completed: false,

      // Phase 3
      octavianTalked: false,
      celesteTalked: false,
      ingredientLunarDew: false,
      ingredientAshRoot: false,
      ingredientNightPhoenix: false,
      ingredientEther: false,
      potionBrewed: false,
      potionAdministered: false,
      memoryVisionSeen: false,
      phase3Completed: false,

      // Phase 4
      dormitoryKeyFound: false,
      eliasDiaryRead: false,
      eliasConfrontationDone: false,
      croweSecretRevealed: false,
      firstDimensionalKeyObtained: false,
      aperturaLearned: false,
      phase4Completed: false,

      // Phase 5
      sealedWingPassageFound: false,
      wallRunesRevealed: false,
      portraitPuzzleSolved: false,
      trapDisarmed: false,
      memoryRecordingSeen: false,
      secondKeyFragmentObtained: false,
      phase5Completed: false,

      // Phase 6
      examinedDoorsCount: 0,
      doorsExamined: {
        mirror: false,
        clock: false,
        stars: false,
        ashes: false,
        thorns: false
      },
      seraphinePendantFound: false,
      correctStarDoorOpened: false,
      phase6Completed: false,

      // Phase 7
      timelessEcho1Reconstructed: false,
      timelessEcho2Reconstructed: false,
      timelessEcho3Reconstructed: false,
      seraphineRescued: false,
      ritualTruthRevealed: false,
      phase7Completed: false,

      // Phase 8
      centralKeysPlaced: false,
      morganaConfronted: false,
      thirteenChimesSolved: false,
      endingReached: false,
      phase8Completed: false,

      // Epilogue
      epilogueLetterRead: false,
      epilogueKeyExamined: false
    }
  },
  activeQuest: {
    id: 'quest_prologue',
    name: 'Prólogo — A Carta sem Remetente',
    description: 'Explore a chegada a Noctária, converse com Elias Crowe e investigue a escadaria do saguão.',
    currentStep: 0,
    steps: [
      { text: 'Converse com Elias Crowe diante dos portões da academia.', completed: false },
      { text: 'Examine a carta misteriosa caída perto da escadaria.', completed: false },
      { text: 'Registre o primeiro indício no seu diário de bordo.', completed: false },
      { text: 'Presencie o sino soar treze vezes e a aparição da porta fantasma.', completed: false }
    ],
    status: 'active'
  },
  completedQuests: [],
  settings: {
    musicVolume: 70,
    sfxVolume: 80,
    resolution: 'auto',
    screenMode: 'windowed',
    reducedMotion: false,
    textSpeed: 'normal'
  }
};
