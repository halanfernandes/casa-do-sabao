/* =============================================
   CASA DO SABÃO — descricoes.js
   Descrições dos produtos (aparecem ao clicar em "Ver descrição").
   Chave = "Nome do produto|MARCA", igual ao CATALOGO do script.js.
   Produto sem descrição aqui simplesmente fica sem o botão.
   ============================================= */
const DESCRICOES = {
  // ── LIMPEZA GERAL · ATTIVO ──
  "Água Sanitária|ATTIVO":
    "Poderoso desinfetante e alvejante de alta eficiência. Elimina bactérias, fungos e vírus em pisos, banheiros e superfícies diversas.",
  "Alvejante Clorado Perfumado|ATTIVO":
    "Alia o poder alvejante do cloro a uma fragrância agradável. Higieniza e perfuma banheiros, pisos e ralos ao mesmo tempo.",
  "Detergente|ATTIVO":
    "Remove gorduras de louças e utensílios com alta espumação. Rendimento superior ao detergente convencional, cuida das mãos durante o uso.",
  "Detergente Gel|ATTIVO":
    "Fórmula em gel com maior aderência às superfícies. Dissolve gorduras com facilidade, espuma bastante e rende muito mais por lavagem.",
  "Limpador Perfumado|ATTIVO":
    "Limpa e perfuma pisos, banheiros e superfícies com fragrância de longa duração. Ideal para o uso diário em toda a casa.",
  "Limpador Perfumado com Álcool|ATTIVO":
    "Combina ação bactericida do álcool com perfume suave e duradouro. Higieniza e perfuma superfícies com maior proteção.",
  "Limpa Alumínio|ATTIVO":
    "Restaura o brilho de panelas, assadeiras e utensílios de alumínio. Remove manchas e incrustações sem danificar o material. Uso exclusivo para alumínio de cozinha.",
  "Limpa Tudo Premium Maridão|ATTIVO":
    "Limpador de alta performance para sujeiras pesadas. Remove incrustações, gordura e manchas difíceis em diversas superfícies.",
  "Limpa Piso|ATTIVO":
    "Desenvolvido para limpeza profunda de pisos cerâmicos, laminados e vinílicos. Remove sujeiras e deixa o piso limpo e sem resíduos.",
  "Limpa Pedra|ATTIVO":
    "Específico para limpeza de pedras naturais, granito e mármore. Remove manchas e sujeiras sem agredir a superfície ou alterar o brilho.",
  "Limpa Porcelanato|ATTIVO":
    "Fórmula desenvolvida para porcelanato polido e esmaltado. Limpa sem deixar manchas, halos ou resíduos, mantendo o brilho original.",
  "Multiuso|ATTIVO":
    "Produto versátil para limpeza de diferentes superfícies da casa. Remove sujeira, gordura e manchas com praticidade e economia.",
  "Multiuso Desengraxante MAX-1000|ATTIVO":
    "Produto versátil para limpeza de superfícies gordurosas. Remove sujeira, gordura e manchas com praticidade e economia na sua cozinha.",
  "Multiuso Plus|ATTIVO":
    "Versão aprimorada do multiuso com fórmula mais concentrada. Maior eficiência na remoção de sujeiras e gorduras em superfícies diversas. Ideal para cozinhas.",
  "Multiuso Perox|ATTIVO":
    "Limpador multiuso com peróxido de oxigênio ativo. Remove manchas e sujeiras com ação sanitizante, sem cloro e seguro para diversas superfícies.",
  "Sabonete Líquido|ATTIVO":
    "Sabonete suave e perfumado para pias e dispensers. Limpa com eficiência e hidrata as mãos, com fragrância agradável e alto rendimento.",

  // ── LIMPEZA GERAL · HEBROM ──
  "Água Sanitária|HEBROM":
    "Fórmula HEBROM com alto poder desinfetante e alvejante. Elimina bactérias, vírus e fungos em superfícies domésticas e comerciais.",
  "Álcool Perfumado|HEBROM":
    "Fórmula HEBROM com alto poder bactericida. Perfuma e desinfeta simultaneamente, ideal para uso doméstico e profissional.",
  "Detergente Lava-Louças|HEBROM":
    "Remove gorduras e resíduos com alta espumação. Cuida das mãos enquanto deixa louças, panelas e talheres brilhantes. Ideal para limpeza de louças, utensílios, pisos, paredes e superfícies laváveis em geral.",
  "Limpa Alumínio|HEBROM":
    "Restaura o brilho de panelas, assadeiras e utensílios de alumínio. Remove manchas, escurecimento e incrustações sem danificar o material. Uso exclusivo para alumínio de cozinha.",
  "Limpador Perfumado|HEBROM":
    "Fórmula HEBROM para limpeza eficiente e perfumada em pisos, box de banheiros, sanitários e superfícies. Longa duração de fragrância.",
  "Multiuso Desengordurante|HEBROM":
    "Fórmula HEBROM versátil para limpeza de diferentes superfícies da casa. Remove sujeira, gordura e manchas com praticidade e economia. Ideal para cozinhas industriais, com alto poder desengordurante. Consistência líquida.",
  "Sabonete Líquido|HEBROM":
    "Sabonete suave e perfumado, ideal para pias e dispensers. Hidrata as mãos enquanto limpa com eficiência.",

  // ── LIMPEZA GERAL · SÃO PAULO ──
  "Água Sanitária|SÃO PAULO":
    "Desinfetante e alvejante de alta eficiência. Elimina bactérias, fungos e vírus em banheiros, pisos e superfícies diversas.",
  "Água Sanitária Perfumada|SÃO PAULO":
    "Alia o poder desinfetante da água sanitária tradicional a uma fragrância agradável, deixando o ambiente limpo e perfumado.",
  "Cera Líquida|SÃO PAULO":
    "Protege e dá brilho a pisos de madeira, cerâmica e vinil. Forma uma camada protetora que facilita a limpeza e prolonga a vida do revestimento.",
  "Desinfetante|SÃO PAULO":
    "Elimina bactérias e mau cheiro em pisos, ralos e banheiros. Deixa o ambiente higienizado e com perfume suave e duradouro.",
  "Detergente|SÃO PAULO":
    "Remove gorduras de louças e utensílios com alta espumação. Rendimento superior ao detergente convencional.",
  "Espuma Show Bicarbonato c/ Álcool|SÃO PAULO":
    "Limpador com bicarbonato e álcool em formulação espumante. Remove sujeiras, gorduras e manchas de superfícies com praticidade.",
  "Limpa Canil|SÃO PAULO":
    "Higienizador específico para ambientes de animais. Elimina odores, bactérias e germes de canis, gatis e áreas de pets com segurança.",
  "Limpa Vidros|SÃO PAULO":
    "Remove marcas, dedadas e sujeiras de vidros, espelhos e superfícies envidraçadas sem deixar manchas ou resíduos. Secagem rápida.",
  "Limpador Perfumado|SÃO PAULO":
    "Limpa e perfuma pisos, banheiros e superfícies. Fórmula de longa duração de fragrância, ideal para o dia a dia.",
  "Limpador Perfumado c/ Álcool|SÃO PAULO":
    "Combina o poder de limpeza com ação bactericida do álcool. Higieniza e perfuma superfícies simultaneamente, com maior proteção.",
  "Multiuso|SÃO PAULO":
    "Produto versátil para limpeza de diferentes superfícies da casa. Remove sujeira, gordura e manchas com praticidade e economia.",
  "Piso Maxx|SÃO PAULO":
    "Limpa pisos potente que remove sujidades resistentes, como marcas de barro, ferrugem e manchas difíceis, deixando o piso limpo e com brilho.",
  "Sabonete Líquido|SÃO PAULO":
    "Sabonete suave para lavatórios e dispensers. Limpa e cuida das mãos com fragrância agradável e rendimento superior.",

  // ── ROUPAS · ATTIVO ──
  "Alvejante sem Cloro MAX|ATTIVO":
    "Alvejante de máxima performance sem cloro. Remove manchas difíceis em roupas brancas e coloridas sem agredir as fibras do tecido.",
  "Alvejante sem Cloro O²|ATTIVO":
    "Fórmula com oxigênio ativo que clareia e remove manchas sem cloro. Seguro para roupas coloridas, brancas e tecidos delicados.",
  "Alvejante sem Cloro Branqueador|ATTIVO":
    "Branqueia e recupera roupas brancas sem usar cloro. Elimina amarelamento e manchas preservando a integridade dos tecidos.",
  "Alvejante Premium sem Cloro Gel|ATTIVO":
    "Alvejante em gel de alta aderência para ação prolongada. Remove manchas profundas em roupas brancas e coloridas com máxima eficiência.",
  "Amaciante|ATTIVO":
    "Deixa as roupas macias e com fragrância duradoura. Suaviza os tecidos, reduz a eletricidade estática e facilita a hora de passar.",
  "Amaciante Premium Concentrado|ATTIVO":
    "Fórmula concentrada premium com perfume de longa duração. Alto rendimento por dose, deixa os tecidos ultramacios lavagem após lavagem.",
  "Percarbonato de Sódio|ATTIVO":
    "Alvejante e removedor de manchas à base de oxigênio. Ajuda a tirar manchas difíceis e a branquear roupas, com ação desodorizante e desengordurante sobre os tecidos.",
  "Sabão de Álcool em Barra|ATTIVO":
    "Sabão em barra com álcool, ideal para a limpeza do dia a dia. Ajuda a remover sujeira e gordura de forma prática e econômica.",
  "Sabão Líquido|ATTIVO":
    "Sabão líquido para lava-roupas à máquina ou à mão. Remove manchas com eficiência e cuida das fibras das roupas lavagem após lavagem.",
  "Sabão Líquido Premium|ATTIVO":
    "Versão premium do sabão líquido com fórmula aprimorada. Maior poder de limpeza, fragrância sofisticada e proteção extra das fibras.",

  // ── ROUPAS · HEBROM ──
  "Amaciante|HEBROM":
    "Amaciante de roupas com fórmula concentrada HEBROM. Deixa os tecidos macios, com fragrância de longa duração após cada lavagem. Recupera a fibra dos tecidos.",
  "Alvejante sem Cloro|HEBROM":
    "Alvejante sem cloro em versão concentrada. Eficaz em roupas brancas e coloridas, preservando os tecidos e removendo manchas persistentes. A versão White Super conta com aditivo branqueador óptico, deixando as roupas até 5x mais brancas.",
  "Percarbonato de Sódio|HEBROM":
    "Alvejante em pó de origem natural. Remove manchas difíceis, elimina odores e clareia tecidos sem danificar as fibras. Também possui ação desengordurante sobre os tecidos.",
  "Sabão Líquido Lava Roupas|HEBROM":
    "Sabão de alta performance da linha HEBROM. Remove manchas com eficiência e cuida das fibras das roupas lavagem após lavagem. Não danifica as fibras dos tecidos.",

  // ── ROUPAS · SÃO PAULO ──
  "Amaciante|SÃO PAULO":
    "Deixa as roupas macias e com perfume duradouro. Fórmula suave que cuida das fibras e facilita a hora de passar.",
  "Amaciante Concentrado|SÃO PAULO":
    "Versão concentrada do amaciante SÃO PAULO. Alto rendimento com poucas doses. Deixa as roupas perfumadas e macias por mais tempo.",
  "Alvejante s/ Cloro|SÃO PAULO":
    "Remove manchas de roupas brancas e coloridas sem usar cloro. Fórmula segura para os tecidos, eficaz e com alto rendimento.",
  "Sabão em Pó|SÃO PAULO":
    "Sabão em pó para lavagem de roupas à máquina ou à mão. Remove manchas difíceis com eficiência, deixando as peças limpas e com perfume agradável.",
  "Sabão Líquido|SÃO PAULO":
    "Sabão líquido para lava-roupas à máquina ou à mão. Dissolve sujeiras, remove manchas e deixa as peças perfumadas e conservadas.",
  "Sabão Líquido Plus|SÃO PAULO":
    "Sabão líquido com bicarbonato para lava-roupas à máquina ou à mão. Dissolve sujeiras, remove manchas e deixa as peças perfumadas e conservadas.",
  "Percarbonato de Sódio Kraft|SÃO PAULO":
    "Remove manchas difíceis de roupas brancas e coloridas. Ação poderosa em manchas de suor, barro, alimentos e outros resíduos orgânicos. Também possui ação desengordurante sobre os tecidos.",

  // ── INDUSTRIAL · ATTIVO ──
  "Cloro Ativo 6%|ATTIVO":
    "Hipoclorito de sódio a 6% para desinfecção e alvejamento de superfícies. Potente contra bactérias, fungos e vírus em ambientes domésticos e comerciais.",
  "Cloro Ativo 12%|ATTIVO":
    "Hipoclorito de sódio a 12% para uso profissional e industrial. Alta concentração para sanitização intensa de pisos, ralos e superfícies de difícil limpeza.",
  "Detergente Clorado|ATTIVO":
    "Detergente com cloro ativo para sanitização de superfícies em ambientes que exigem alto nível de higiene, como cozinhas e banheiros industriais.",
  "Desincrustante Grill Plus|ATTIVO":
    "Remove incrustações de gordura e resíduos carbonizados em grelhas, churrasqueiras e fornos. Ação rápida para limpeza pesada sem esforço.",
  "Detergente Ordenha Alcalino (Diário)|ATTIVO":
    "Detergente alcalino para higienização diária de equipamentos de ordenha. Remove resíduos de gordura e proteína, garantindo higiene e segurança no processo.",
  "Detergente Ordenha Ácido (Semanal)|ATTIVO":
    "Detergente ácido para limpeza semanal de equipamentos de ordenha. Remove depósitos minerais e incrustações que o uso diário não elimina.",
  "Limpa Tudo Amônia|ATTIVO":
    "Fórmula com amônia para limpeza eficiente de pisos, azulejos e superfícies resistentes. Remove sujeiras incrustadas com facilidade.",
  "Solupam|ATTIVO":
    "Produto concentrado de limpeza pesada para pisos e superfícies, muito bom para limpar graxa e óleo. Altamente eficaz na remoção de sujeiras incrustadas em ambientes industriais.",

  // ── INDUSTRIAL · HEBROM ──
  "Cloro Maximus|HEBROM":
    "Cloro de alta concentração da linha HEBROM. Potente na desinfecção de ambientes, eliminação de odores e alvejamento de superfícies. Ideal para tirar mofos, lavar telhados e higienizar locais com pet.",
  "Detergente Alcalino Clorado|HEBROM":
    "Detergente profissional com cloro ativo para sanitização de equipamentos e superfícies industriais. Alto padrão de higiene, alto poder de espumação e poderoso no clareamento de superfícies.",
  "Detergente Amoniacal Concentrado|HEBROM":
    "Fórmula concentrada com amônia para limpeza pesada de pisos industriais, galpões e superfícies com alta resistência a sujeiras. Indicado para lavar roupas de mecânico, com alto poder desengordurante.",
  "Solupam|HEBROM":
    "Produto concentrado de limpeza pesada para pisos e superfícies, muito bom para limpar graxa e óleo. Altamente eficaz na remoção de sujeiras incrustadas em ambientes industriais.",

  // ── INDUSTRIAL · SÃO PAULO ──
  "Cloro Ativo|SÃO PAULO":
    "Poderoso cloro ativo para desinfecção de ambientes, eliminação de mofo e alvejamento de superfícies. Ação rápida e eficiente.",
  "Desengraxante|SÃO PAULO":
    "Remove gordura, graxa e resíduos oleosos de forma eficiente em cozinhas, pisos e equipamentos. Fórmula potente e de rápida ação.",
  "Detergente Alcalino Clorado|SÃO PAULO":
    "Detergente com cloro ativo para sanitização de superfícies. Ideal em ambientes que exigem alto nível de higiene, como cozinhas e banheiros.",
  "Hipo Telhas|SÃO PAULO":
    "Excelente para lavar telhados, removendo sujeira e manchas acumuladas pelo tempo. Também pode ser usado para limpar calçadas.",

  // ── AUTOMOTIVO ──
  "Shampoo Lava Carros com Cera|ATTIVO":
    "Remove sujeira da lataria e protege a pintura com cera líquida. Alta espumação e rendimento superior para lavagem externa do veículo, com brilho garantido.",
  "Shampoo Lava Carros com Cera|HEBROM":
    "Fórmula HEBROM com alta espumação para lavagem completa de veículos. Remove sujeira pesada e deixa a lataria brilhante e protegida.",
  "Shampoo Lava Carros com Cera|SÃO PAULO":
    "Shampoo específico com cera em sua composição para lavagem de veículos. Remove sujeiras, poeira e resíduos da lataria sem danificar a pintura. Alta espumação e rendimento.",

  // ── KITS (as 3 marcas usam as mesmas frases) ──
  "Kit Casa Completa|ATTIVO":
    "Tudo o que você precisa para cuidar da casa e das roupas.",
  "Kit Casa Completa|HEBROM":
    "Tudo o que você precisa para cuidar da casa e das roupas.",
  "Kit Casa Completa|SÃO PAULO":
    "Tudo o que você precisa para cuidar da casa e das roupas.",
  "Kit Casa Limpa|ATTIVO":
    "Os produtos essenciais para a limpeza diária da sua casa.",
  "Kit Casa Limpa|HEBROM":
    "Os produtos essenciais para a limpeza diária da sua casa.",
  "Kit Casa Limpa|SÃO PAULO":
    "Os produtos essenciais para a limpeza diária da sua casa.",
  "Kit Cozinha Brilhando|ATTIVO":
    "Ideal para remover gordura e deixar sua cozinha impecável.",
  "Kit Cozinha Brilhando|HEBROM":
    "Ideal para remover gordura e deixar sua cozinha impecável.",
  "Kit Cozinha Brilhando|SÃO PAULO":
    "Ideal para remover gordura e deixar sua cozinha impecável.",
  "Kit Roupa Perfeita|ATTIVO":
    "Roupas limpas, macias e perfumadas todos os dias.",
  "Kit Roupa Perfeita|HEBROM":
    "Roupas limpas, macias e perfumadas todos os dias.",
  "Kit Roupa Perfeita|SÃO PAULO":
    "Roupas limpas, macias e perfumadas todos os dias.",
  "Kit Econômico Mensal|ATTIVO":
    "Economia e praticidade para o dia a dia da sua família.",
  "Kit Econômico Mensal|HEBROM":
    "Economia e praticidade para o dia a dia da sua família.",
  "Kit Econômico Mensal|SÃO PAULO":
    "Economia e praticidade para o dia a dia da sua família.",

  // ── AROMATIZANTES ──
  "Aromatizante de Ambiente|ATTIVO":
    "Aromatizante de ambiente com fragrância intensa e duradoura. Ideal para quartos, salas, banheiros e escritórios, com aroma suave e persistente.",
  "Água Perfumada|ATTIVO":
    "Água perfumada para uso em ambientes e roupas. Proporciona frescor e aroma sofisticado de longa duração em lençóis, roupas e espaços.",
  "Aromatizante Spray|HEBROM":
    "Aromatizante de ambiente em spray com fragrância intensa e duradoura. Ideal para quartos, salas, banheiros e escritórios.",
  "Água Perfumada|HEBROM":
    "Água perfumada para uso em ambientes e roupas. Proporciona frescor e aroma suave de longa duração.",
  "Difusor Aromático|HEBROM":
    "Difusor de ambiente com fragrância intensa e duradoura. Perfeito para quartos, salas e escritórios, com aroma constante e refinado.",
  "Água de Lençol|SÃO PAULO":
    "Perfuma lençóis, fronhas e roupas de cama durante a lavagem ou ao guardar. Deixa um aroma suave e agradável que dura dias.",
  "Neutralizador de Odores|SÃO PAULO":
    "Elimina odores indesejados de ambientes, roupas e tecidos sem apenas mascarar o cheiro. Ação neutralizante eficaz e de longa duração.",
  "Odorizador de Ambiente|SÃO PAULO":
    "Odorizador compacto para ambientes de qualquer tamanho. Proporciona aroma suave e persistente, ideal para o uso diário.",
};
