/* PULSO — catálogo de exercícios por grupo muscular.
   Os ids e1 a e6 são os mesmos da versão anterior, para preservar o histórico salvo no navegador. */
(function () {
  'use strict';

  var grupos = [
    { nome: 'Peito', musculos: 'Peitoral maior e menor' },
    { nome: 'Costas', musculos: 'Dorsais, trapézio e romboides' },
    { nome: 'Ombros', musculos: 'Deltoides anterior, lateral e posterior' },
    { nome: 'Bíceps', musculos: 'Bíceps braquial e braquial' },
    { nome: 'Tríceps', musculos: 'Tríceps braquial' },
    { nome: 'Antebraços', musculos: 'Flexores e extensores do punho' },
    { nome: 'Quadríceps', musculos: 'Frente da coxa' },
    { nome: 'Posterior de coxa', musculos: 'Isquiotibiais' },
    { nome: 'Glúteos', musculos: 'Glúteo máximo, médio e mínimo' },
    { nome: 'Panturrilhas', musculos: 'Gastrocnêmio e sóleo' },
    { nome: 'Abdômen', musculos: 'Reto abdominal, oblíquos e transverso' }
  ];

  function ex(id, name, group, level, duration, series, reps, description) {
    return { id: id, name: name, group: group, level: level, duration: duration, series: series, reps: reps, description: description };
  }

  var exercicios = [
    ex('e2', 'Flexão de braços', 'Peito', 'Iniciante', 8, '3', '8 a 15', 'Mãos na largura dos ombros, corpo alinhado da cabeça aos calcanhares. Desça o peito até perto do chão e empurre de volta.'),
    ex('peito-2', 'Supino reto com barra', 'Peito', 'Intermediário', 15, '4', '6 a 10', 'Deitado no banco, escápulas firmes. Desça a barra até a linha do peito e empurre sem tirar o quadril do banco.'),
    ex('peito-3', 'Supino inclinado com halteres', 'Peito', 'Intermediário', 12, '3', '8 a 12', 'Banco a cerca de 30°. Desça os halteres com controle e suba aproximando-os sem bater um no outro.'),

    ex('e3', 'Remada unilateral', 'Costas', 'Intermediário', 10, '3', '10 a 12 por lado', 'Apoie uma mão no banco e puxe o halter em direção ao quadril, sem girar o tronco.'),
    ex('costas-2', 'Puxada frontal na polia', 'Costas', 'Iniciante', 10, '3', '8 a 12', 'Sentado, puxe a barra até a altura do queixo, levando os cotovelos para baixo e para trás.'),
    ex('costas-3', 'Remada baixa com triângulo', 'Costas', 'Iniciante', 10, '3', '10 a 12', 'Sentado, tronco firme. Puxe o triângulo até o abdômen e volte alongando as costas sem arredondar a coluna.'),

    ex('e4', 'Desenvolvimento com halteres', 'Ombros', 'Intermediário', 10, '3', '8 a 12', 'Sentado, empurre os halteres acima da cabeça. Use carga controlável e evite arquear a lombar.'),
    ex('ombros-2', 'Elevação lateral', 'Ombros', 'Iniciante', 8, '3', '12 a 15', 'Em pé, eleve os halteres pelos lados até a altura dos ombros, com os cotovelos levemente flexionados.'),
    ex('ombros-3', 'Crucifixo inverso', 'Ombros', 'Intermediário', 8, '3', '12 a 15', 'Com o tronco inclinado à frente, abra os braços para os lados trabalhando a parte de trás do ombro.'),

    ex('biceps-1', 'Rosca direta com barra', 'Bíceps', 'Iniciante', 8, '3', '8 a 12', 'Em pé, cotovelos junto ao corpo. Flexione os cotovelos levando a barra aos ombros e desça devagar.'),
    ex('biceps-2', 'Rosca alternada com halteres', 'Bíceps', 'Iniciante', 8, '3', '10 a 12 por braço', 'Alterne os braços, girando a palma para cima durante a subida. Evite balançar o tronco.'),
    ex('biceps-3', 'Rosca martelo', 'Bíceps', 'Iniciante', 8, '3', '10 a 12', 'Com as palmas voltadas uma para a outra, flexione os cotovelos mantendo os punhos neutros.'),

    ex('triceps-1', 'Tríceps na polia com corda', 'Tríceps', 'Iniciante', 8, '3', '10 a 15', 'Cotovelos fixos ao lado do corpo. Estenda os braços para baixo, abrindo a corda ao final.'),
    ex('triceps-2', 'Tríceps testa com barra W', 'Tríceps', 'Intermediário', 10, '3', '8 a 12', 'Deitado, desça a barra em direção à testa dobrando só os cotovelos e estenda os braços de volta.'),
    ex('triceps-3', 'Mergulho no banco', 'Tríceps', 'Iniciante', 8, '3', '8 a 15', 'Mãos apoiadas no banco, quadril próximo a ele. Flexione os cotovelos para trás e empurre para subir.'),

    ex('antebracos-1', 'Rosca de punho', 'Antebraços', 'Iniciante', 6, '3', '12 a 20', 'Antebraços apoiados nas coxas, palmas para cima. Flexione e estenda só os punhos, com carga leve.'),
    ex('antebracos-2', 'Rosca de punho inversa', 'Antebraços', 'Iniciante', 6, '3', '12 a 20', 'Com as palmas para baixo, eleve o dorso das mãos usando apenas o movimento do punho.'),
    ex('antebracos-3', 'Caminhada do fazendeiro', 'Antebraços', 'Iniciante', 8, '3', '30 a 45 segundos', 'Segure um halter pesado em cada mão e caminhe com postura ereta, sem deixar os ombros caírem.'),

    ex('e1', 'Agachamento livre', 'Quadríceps', 'Iniciante', 12, '3 a 4', '8 a 12', 'Pés na largura dos ombros, tronco firme. Desça até onde sua mobilidade permitir e suba empurrando o chão.'),
    ex('quadriceps-2', 'Leg press 45°', 'Quadríceps', 'Iniciante', 12, '3 a 4', '10 a 12', 'Costas e quadril apoiados no encosto. Desça até cerca de 90° nos joelhos e empurre sem travá-los no topo.'),
    ex('quadriceps-3', 'Cadeira extensora', 'Quadríceps', 'Iniciante', 8, '3', '12 a 15', 'Estenda os joelhos até quase alinhar as pernas e volte devagar, sem usar impulso.'),

    ex('e6', 'Levantamento terra', 'Posterior de coxa', 'Avançado', 12, '3 a 4', '5 a 8', 'Barra rente às pernas, coluna neutra. Empurre o chão e estenda quadril e joelhos juntos. Priorize a técnica.'),
    ex('posterior-2', 'Mesa flexora', 'Posterior de coxa', 'Iniciante', 8, '3', '10 a 12', 'Deitado de bruços, flexione os joelhos levando os calcanhares em direção aos glúteos e volte com controle.'),
    ex('posterior-3', 'Stiff com halteres', 'Posterior de coxa', 'Intermediário', 10, '3', '10 a 12', 'Joelhos levemente flexionados, leve o quadril para trás deslizando os halteres pelas pernas e volte.'),

    ex('gluteos-1', 'Ponte de glúteos', 'Glúteos', 'Iniciante', 6, '3', '15 a 20', 'Deitado, pés apoiados no chão. Eleve o quadril contraindo os glúteos e desça devagar.'),
    ex('gluteos-2', 'Elevação pélvica com barra', 'Glúteos', 'Intermediário', 12, '3 a 4', '8 a 12', 'Costas apoiadas no banco e barra sobre o quadril. Eleve até alinhar tronco e coxas, contraindo no topo.'),
    ex('gluteos-3', 'Coice na polia', 'Glúteos', 'Intermediário', 10, '3', '12 a 15 por perna', 'Com a tornozeleira na polia, leve a perna para trás sem arquear a lombar e retorne devagar.'),

    ex('panturrilhas-1', 'Panturrilha em pé', 'Panturrilhas', 'Iniciante', 8, '3 a 4', '12 a 20', 'Eleve os calcanhares o máximo possível, pause no topo e desça alongando bem a panturrilha.'),
    ex('panturrilhas-2', 'Panturrilha sentada', 'Panturrilhas', 'Iniciante', 8, '3', '15 a 20', 'Com os joelhos flexionados a 90° e a carga sobre as coxas, eleve e desça os calcanhares.'),
    ex('panturrilhas-3', 'Panturrilha no leg press', 'Panturrilhas', 'Intermediário', 8, '3', '12 a 15', 'Apoie só a ponta dos pés na plataforma e empurre sem flexionar os joelhos.'),

    ex('e5', 'Prancha', 'Abdômen', 'Iniciante', 3, '3', '30 a 60 segundos', 'Apoiado nos antebraços e na ponta dos pés, contraia o abdômen e mantenha o corpo alinhado.'),
    ex('abdomen-2', 'Abdominal crunch', 'Abdômen', 'Iniciante', 6, '3', '12 a 20', 'Deitado, joelhos flexionados. Eleve os ombros do chão enrolando o tronco, sem puxar o pescoço.'),
    ex('abdomen-3', 'Elevação de pernas', 'Abdômen', 'Intermediário', 6, '3', '10 a 15', 'Deitado, lombar firme no chão. Eleve as pernas quase retas até a vertical e desça sem encostar os pés.')
  ];

  /* Ilustração: silhueta (frente e costas) com a região do grupo destacada.
     Formas simples em SVG inline: leve, sem arquivos externos, e herda as cores do tema. */
  var CORPO = '<circle cx="50" cy="15" r="10"/><rect x="45" y="24" width="10" height="8" rx="3"/>' +
    '<path d="M29 36 Q50 29 71 36 L67 102 Q50 108 33 102 Z"/>' +
    '<rect x="17" y="36" width="12" height="48" rx="6"/><rect x="71" y="36" width="12" height="48" rx="6"/>' +
    '<rect x="16" y="86" width="11" height="46" rx="5.5"/><rect x="73" y="86" width="11" height="46" rx="5.5"/>' +
    '<rect x="33" y="102" width="16" height="48" rx="7"/><rect x="51" y="102" width="16" height="48" rx="7"/>' +
    '<rect x="34" y="152" width="13" height="44" rx="6"/><rect x="53" y="152" width="13" height="44" rx="6"/>';

  var DESTAQUES = {
    'Peito': ['frente', '<ellipse cx="41" cy="51" rx="9" ry="7"/><ellipse cx="59" cy="51" rx="9" ry="7"/>'],
    'Costas': ['costas', '<rect x="36" y="40" width="28" height="48" rx="9"/>'],
    'Ombros': ['frente', '<circle cx="30" cy="41" r="7"/><circle cx="70" cy="41" r="7"/>'],
    'Bíceps': ['frente', '<rect x="19" y="46" width="9" height="30" rx="4.5"/><rect x="72" y="46" width="9" height="30" rx="4.5"/>'],
    'Tríceps': ['costas', '<rect x="19" y="46" width="9" height="30" rx="4.5"/><rect x="72" y="46" width="9" height="30" rx="4.5"/>'],
    'Antebraços': ['frente', '<rect x="17" y="88" width="9" height="40" rx="4.5"/><rect x="74" y="88" width="9" height="40" rx="4.5"/>'],
    'Quadríceps': ['frente', '<rect x="34" y="106" width="14" height="40" rx="6"/><rect x="52" y="106" width="14" height="40" rx="6"/>'],
    'Posterior de coxa': ['costas', '<rect x="34" y="120" width="14" height="28" rx="6"/><rect x="52" y="120" width="14" height="28" rx="6"/>'],
    'Glúteos': ['costas', '<ellipse cx="41" cy="108" rx="8" ry="9"/><ellipse cx="59" cy="108" rx="8" ry="9"/>'],
    'Panturrilhas': ['costas', '<rect x="35" y="155" width="11" height="34" rx="5.5"/><rect x="54" y="155" width="11" height="34" rx="5.5"/>'],
    'Abdômen': ['frente', '<rect x="43" y="66" width="14" height="32" rx="5"/>']
  };

  function figura(grupo) {
    var d = DESTAQUES[grupo];
    if (!d) { return ''; }
    var frente = d[0] === 'frente' ? d[1] : '';
    var costas = d[0] === 'costas' ? d[1] : '';
    var rotulo = 'Ilustração do corpo, de frente e de costas, com a região de ' + grupo.toLowerCase() + ' destacada';
    return '<svg class="body-svg" viewBox="0 0 220 226" role="img" aria-label="' + rotulo + '" focusable="false">' +
      '<g class="body-base" transform="translate(5 0)">' + CORPO + '</g>' +
      '<g class="body-base" transform="translate(115 0)">' + CORPO + '</g>' +
      '<g class="body-hl" transform="translate(5 0)">' + frente + '</g>' +
      '<g class="body-hl" transform="translate(115 0)">' + costas + '</g>' +
      '<text x="55" y="221" text-anchor="middle">Frente</text>' +
      '<text x="165" y="221" text-anchor="middle">Costas</text>' +
      '</svg>';
  }

  window.PULSO_CATALOGO = { grupos: grupos, exercicios: exercicios, figura: figura };
})();
