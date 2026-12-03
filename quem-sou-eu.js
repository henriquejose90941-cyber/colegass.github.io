const TEMAS=[["🎭 Personagens e famosos","Personagens da Disney",["Mickey Mouse","Minnie","Pateta","Pato Donald","Simba","Timão","Pumba","Ariel","Bela","Fera","Aladdin","Gênio da lâmpada","Elsa","Olaf","Mulan","Stitch","Woody","Buzz Lightyear","Maui","Branca de Neve"]],["🎭 Personagens e famosos","Super-heróis",["Super-Homem","Batman","Mulher-Maravilha","Homem-Aranha","Homem de Ferro","Capitão América","Thor","Hulk","Viúva Negra","Pantera Negra","Flash","Aquaman","Lanterna Verde","Wolverine","Deadpool","Doutor Estranho","Homem-Formiga","Capitã Marvel","Tempestade","Groot"]],["🎭 Personagens e famosos","Vilões de filmes",["Darth Vader","Coringa","Voldemort","Thanos","Scar","Malévola","Cruella","Hannibal Lecter","Freddy Krueger","Jason Voorhees","Michael Myers","Chucky","Lord Farquaad","Hades","Úrsula","Gaston","Capitão Gancho","Rainha de Copas","Sauron","Ghostface"]],["🎭 Personagens e famosos","Personagens de anime",["Goku","Naruto","Luffy","Sasuke","Vegeta","Sailor Moon","Pikachu","Ash Ketchum","Eren Yeager","Levi Ackerman","Tanjiro","Nezuko","Saitama","Light Yagami","Edward Elric","Ichigo","Totoro","Deku","Killua","Seiya de Pégaso"]],["🎭 Personagens e famosos","Personagens de desenhos antigos",["Pernalonga","Patolino","Piu-Piu","Frajola","Papa-Léguas","Tom","Jerry","Zé Colmeia","Scooby-Doo","Salsicha","Fred Flintstone","Barney Rubble","George Jetson","He-Man","Esqueleto","Pantera Cor-de-Rosa","Popeye","Pica-Pau","Manda-Chuva","Dick Vigarista"]],["🎭 Personagens e famosos","Personagens de Harry Potter",["Harry Potter","Rony Weasley","Hermione Granger","Dumbledore","Snape","Hagrid","Voldemort","Draco Malfoy","Sirius Black","Remo Lupin","Luna Lovegood","Neville Longbottom","Gina Weasley","Fred e Jorge Weasley","Minerva McGonagall","Bellatrix Lestrange","Dobby","Argo Filch","Dolores Umbridge","Olho-Tonto Moody"]],["🎭 Personagens e famosos","Personagens de Stranger Things",["Eleven","Mike Wheeler","Dustin Henderson","Lucas Sinclair","Will Byers","Max Mayfield","Steve Harrington","Nancy Wheeler","Jonathan Byers","Joyce Byers","Jim Hopper","Robin Buckley","Eddie Munson","Billy Hargrove","Demogorgon","Vecna","Devorador de Mentes","Murray Bauman","Erica Sinclair","Dr. Brenner (Papa)"]],["🎭 Personagens e famosos","Celebridades brasileiras",["Xuxa","Silvio Santos","Faustão","Ivete Sangalo","Anitta","Neymar","Gisele Bündchen","Fernanda Montenegro","Fátima Bernardes","Ratinho","Luciano Huck","Ana Maria Braga","Tiago Leifert","Wagner Moura","Rodrigo Hilbert","Paolla Oliveira","Marcos Mion","Whindersson Nunes","Juliette","Pelé"]],["🎭 Personagens e famosos","Cantores famosos",["Roberto Carlos","Michael Jackson","Beyoncé","Madonna","Elvis Presley","Freddie Mercury","Caetano Veloso","Marília Mendonça","Gusttavo Lima","Rihanna","Taylor Swift","Bruno Mars","Elis Regina","Cazuza","Raul Seixas","Ed Sheeran","Lady Gaga","Shakira","Frank Sinatra","Whitney Houston"]],["🎭 Personagens e famosos","Políticos",["Getúlio Vargas","Juscelino Kubitschek","Dom Pedro II","Tancredo Neves","Ulysses Guimarães","Itamar Franco","Fernando Henrique Cardoso","Lula","Dilma Rousseff","Jair Bolsonaro","Michel Temer","Marina Silva","Ciro Gomes","Geraldo Alckmin","José Sarney","Fernando Collor","Jânio Quadros","Barack Obama","Abraham Lincoln","Winston Churchill"]],["🎭 Personagens e famosos","Personagens de novelas",["Odete Roitman","Nazaré Tedesco","Carminha","Tufão","Maria de Fátima","Maria do Bairro","Cirilo (Carrossel)","Maria Joaquina","Viúva Porcina","Sinhozinho Malta","Tieta","Jade (O Clone)","Tereza Cristina","Bia Falcão","Perpétua","Max (Avenida Brasil)","Nina (Avenida Brasil)","Olenka","Dona Redonda","Jorginho"]],["🎭 Personagens e famosos","Personagens de jogos",["Mario","Luigi","Sonic","Link","Princesa Zelda","Pac-Man","Donkey Kong","Kirby","Lara Croft","Master Chief","Kratos","Steve (Minecraft)","Creeper","Crash Bandicoot","Ryu","Sub-Zero","Scorpion","Samus Aran","Bowser","Geralt de Rívia"]],["🐾 Animais e natureza","Animais selvagens",["Leão","Tigre","Elefante","Girafa","Zebra","Hipopótamo","Rinoceronte","Lobo","Urso-pardo","Gorila","Chimpanzé","Onça-pintada","Lobo-guará","Canguru","Panda","Guepardo","Hiena","Jacaré","Camelo","Tamanduá-bandeira"]],["🐾 Animais e natureza","Animais domésticos",["Cachorro","Gato","Coelho","Hamster","Porquinho-da-índia","Periquito","Calopsita","Cavalo","Vaca","Porco","Galinha","Ovelha","Cabra","Pato","Peixe-beta","Tartaruga","Furão","Burro","Canário","Chinchila"]],["🐾 Animais e natureza","Animais marinhos",["Baleia-azul","Golfinho","Tubarão-branco","Polvo","Lula","Água-viva","Estrela-do-mar","Cavalo-marinho","Tartaruga-marinha","Arraia","Orca","Foca","Leão-marinho","Caranguejo","Lagosta","Peixe-palhaço","Baiacu","Moreia","Peixe-boi","Narval"]],["🐾 Animais e natureza","Dinossauros",["Tiranossauro Rex","Velociraptor","Triceratops","Estegossauro","Brontossauro","Braquiossauro","Espinossauro","Anquilossauro","Diplodoco","Pterodáctilo","Alossauro","Carnotauro","Giganotossauro","Parassaurolofo","Iguanodonte","Compsognato","Dilofossauro","Paquicefalossauro","Barionix","Oviraptor"]],["🐾 Animais e natureza","Insetos",["Abelha","Formiga","Borboleta","Mosquito","Mosca","Barata","Besouro","Joaninha","Libélula","Gafanhoto","Grilo","Cigarra","Vespa","Cupim","Pernilongo","Louva-a-deus","Vaga-lume","Pulga","Percevejo","Bicho-pau"]],["🐾 Animais e natureza","Aves",["Águia","Coruja","Arara-azul","Tucano","Beija-flor","Pinguim","Avestruz","Pavão","Flamingo","Falcão","Urubu","Pelicano","Sabiá","Bem-te-vi","Pardal","Gavião","Cisne","Pombo","João-de-barro","Emu"]],["🐾 Animais e natureza","Animais extintos",["Mamute","Dodô","Tigre-dente-de-sabre","Tigre-da-tasmânia","Megalodonte","Pombo-passageiro","Mastodonte","Preguiça-gigante","Auroque","Alca-gigante","Quagga","Moa","Rinoceronte-lanoso","Urso-das-cavernas","Vaca-marinha-de-Steller","Gliptodonte","Lobo-terrível","Leão-americano","Alce-irlandês","Pássaro-elefante"]],["🐾 Animais e natureza","Criaturas mitológicas",["Dragão","Fênix","Unicórnio","Sereia","Centauro","Minotauro","Medusa","Hidra","Grifo","Pégaso","Cérbero","Esfinge","Kraken","Ciclope","Curupira","Saci-Pererê","Iara","Boitatá","Mula sem cabeça","Boto-cor-de-rosa"]],["🍕 Coisas do cotidiano","Comidas brasileiras",["Feijoada","Coxinha","Pão de queijo","Brigadeiro","Acarajé","Moqueca","Farofa","Pastel","Tapioca","Açaí","Churrasco","Baião de dois","Vatapá","Pamonha","Paçoca","Quindim","Cuscuz","Tacacá","Escondidinho","Pudim"]],["🍕 Coisas do cotidiano","Frutas",["Banana","Maçã","Laranja","Uva","Melancia","Abacaxi","Manga","Morango","Mamão","Limão","Maracujá","Goiaba","Caju","Jabuticaba","Pitanga","Acerola","Kiwi","Pera","Melão","Cupuaçu"]],["🍕 Coisas do cotidiano","Bebidas",["Café","Guaraná","Coca-Cola","Suco de laranja","Caipirinha","Cerveja","Vinho","Chá","Leite","Água de coco","Chimarrão","Cachaça","Limonada","Energético","Água com gás","Milkshake","Chocolate quente","Caldo de cana","Vitamina de banana","Refrigerante"]],["🍕 Coisas do cotidiano","Objetos de cozinha",["Panela","Frigideira","Colher","Garfo","Faca","Concha","Escumadeira","Ralador","Peneira","Espátula","Tábua de corte","Abridor de latas","Saca-rolhas","Panela de pressão","Chaleira","Rolo de massa","Batedor de ovos","Pegador de macarrão","Forma de bolo","Coador de café"]],["🍕 Coisas do cotidiano","Eletrodomésticos",["Geladeira","Fogão","Micro-ondas","Máquina de lavar","Liquidificador","Ventilador","Ar-condicionado","Batedeira","Aspirador de pó","Ferro de passar","Televisão","Air fryer","Cafeteira","Torradeira","Secador de cabelo","Chuveiro elétrico","Processador de alimentos","Lava-louças","Sanduicheira","Robô aspirador"]],["🍕 Coisas do cotidiano","Marcas famosas",["Coca-Cola","Nike","Apple","Samsung","McDonald's","Nestlé","Havaianas","Adidas","Google","Netflix","Disney","Toyota","Magazine Luiza","Natura","Itaú","Casas Bahia","Bob's","Mercado Livre","Ferrari","Lego"]],["🍕 Coisas do cotidiano","Profissões",["Médico","Professor","Bombeiro","Policial","Engenheiro","Advogado","Padeiro","Dentista","Motorista","Cozinheiro","Eletricista","Piloto","Jornalista","Enfermeiro","Pedreiro","Cabeleireiro","Programador","Veterinário","Garçom","Astronauta"]],["🍕 Coisas do cotidiano","Meios de transporte",["Carro","Ônibus","Metrô","Trem","Avião","Navio","Bicicleta","Moto","Caminhão","Helicóptero","Barco","Patinete","Skate","Balão de ar quente","Foguete","Táxi","Carroça","Teleférico","Submarino","Jangada"]],["🍕 Coisas do cotidiano","Objetos escolares",["Lápis","Caneta","Borracha","Apontador","Caderno","Mochila","Régua","Cola","Tesoura","Lousa","Giz","Estojo","Livro","Compasso","Transferidor","Calculadora","Marca-texto","Agenda","Corretivo","Lápis de cor"]],["🎮 Cultura pop e entretenimento","Jogos de videogame",["Minecraft","Fortnite","GTA","EA FC (FIFA)","Free Fire","Roblox","The Last of Us","God of War","The Legend of Zelda","Super Mario Bros.","Pokémon","Call of Duty","League of Legends","Counter-Strike","Among Us","Tetris","The Sims","Mortal Kombat","Street Fighter","Resident Evil"]],["🎮 Cultura pop e entretenimento","Memes brasileiros",["Nazaré confusa","\"Cala a boca, Galvão\"","\"Errou!\" do Faustão","\"Receba!\" do Luva de Pedreiro","Pavê ou pacofi?","\"Foi sem querer querendo\"","\"Não contavam com a minha astúcia\"","Tiozão do Zap (bom dia com café)","\"Mãe, tô na Globo\"","Conga, conga, conga","Sextou!","\"Que isso, meu filho, calma!\"","Cachorro caramelo","7 a 1","\"Quem quer dinheiro?\"","\"É pegadinha do Mallandro!\"","Rindo de nervoso","\"Quem nunca?\"","Vai que cola","Gaúcho: \"Bah, tchê!\""]],["🎮 Cultura pop e entretenimento","Youtubers e streamers",["Felipe Neto","Luccas Neto","Whindersson Nunes","Casimiro","Gaules","Alanzoka","Cellbit","Kéfera","Rezendeevil","Authentic Games","Manual do Mundo","Canal Nostalgia","Julia Minegirl","Jazzghost","MrBeast","PewDiePie","Ninja","Markiplier","Pokimane","Mark Rober"]],["🎮 Cultura pop e entretenimento","Filmes de terror",["O Exorcista","Invocação do Mal","It: A Coisa","O Iluminado","Psicose","Sexta-Feira 13","A Hora do Pesadelo","Halloween","Pânico","Atividade Paranormal","O Chamado","Jogos Mortais","Um Lugar Silencioso","Hereditário","Corra!","Sobrenatural","Annabelle","A Freira","Cemitério Maldito","O Massacre da Serra Elétrica"]],["🎮 Cultura pop e entretenimento","Filmes de animação",["Toy Story","O Rei Leão","Procurando Nemo","Shrek","Frozen","Divertida Mente","Moana","Up: Altas Aventuras","Carros","Os Incríveis","Ratatouille","WALL-E","Meu Malvado Favorito","Madagascar","A Era do Gelo","Kung Fu Panda","Como Treinar o Seu Dragão","Encanto","Zootopia","A Viagem de Chihiro"]],["🎮 Cultura pop e entretenimento","Séries famosas",["Friends","Breaking Bad","Game of Thrones","La Casa de Papel","Round 6","The Office","Peaky Blinders","Grey's Anatomy","The Big Bang Theory","How I Met Your Mother","Lost","Dark","The Walking Dead","Black Mirror","Wandinha","The Last of Us","The Crown","Supernatural","Prison Break","Os Simpsons"]],["🎮 Cultura pop e entretenimento","Músicas",["\"Evidências\"","\"Asa Branca\"","\"Garota de Ipanema\"","\"Bohemian Rhapsody\"","\"Billie Jean\"","\"Imagine\"","\"Aquarela\"","\"Ai Se Eu Te Pego\"","\"Despacito\"","\"Shake It Off\"","\"Baby Shark\"","\"Macarena\"","\"Gangnam Style\"","\"Smells Like Teen Spirit\"","\"Hotel California\"","\"Thriller\"","\"Wannabe\"","\"Shallow\"","\"Mas Que Nada\"","\"Parabéns pra Você\""]],["🎮 Cultura pop e entretenimento","Bandas",["Legião Urbana","Titãs","Paralamas do Sucesso","Barão Vermelho","Skank","Charlie Brown Jr.","Capital Inicial","Engenheiros do Hawaii","Raimundos","Sepultura","The Beatles","Queen","Rolling Stones","Led Zeppelin","Pink Floyd","AC/DC","Nirvana","Metallica","Coldplay","BTS"]],["🎮 Cultura pop e entretenimento","Personagens de RPG",["Gandalf","Aragorn","Legolas","Gimli","Drizzt Do'Urden","Elminster","Strahd von Zarovich","Tiamat","Vecna","Minsc e Boo","Geralt de Rívia","Yennefer","Mago","Guerreiro","Ladino","Clérigo","Bárbaro","Bardo","Paladino","Druida"]],["🧠 Temas mais difíceis e engraçados","Coisas que dão medo",["Escuro","Aranha","Barata","Altura","Palhaço","Fantasma","Cobra","Agulha","Dentista","Trovão","Tubarão","Boneca assustadora","Cemitério","Casa abandonada","Elevador parado","Lobisomem","Zumbi","Rato","Espelho à noite","Segunda-feira"]],["🧠 Temas mais difíceis e engraçados","Coisas que existem no espaço",["Sol","Lua","Terra","Marte","Júpiter","Saturno","Vênus","Mercúrio","Urano","Netuno","Plutão","Cometa","Asteroide","Buraco negro","Via Láctea","Estrela cadente","Satélite","Nebulosa","Supernova","Estação Espacial Internacional"]],["🧠 Temas mais difíceis e engraçados","Pessoas históricas",["Dom Pedro I","Tiradentes","Cleópatra","Napoleão Bonaparte","Albert Einstein","Leonardo da Vinci","Santos Dumont","Galileu Galilei","Isaac Newton","Cristóvão Colombo","Pedro Álvares Cabral","Joana d'Arc","Júlio César","Alexandre, o Grande","Marie Curie","Mahatma Gandhi","Martin Luther King","Nelson Mandela","Zumbi dos Palmares","Machado de Assis"]],["🧠 Temas mais difíceis e engraçados","Deuses da mitologia",["Zeus","Hera","Poseidon","Hades","Atena","Apolo","Ártemis","Afrodite","Ares","Hermes","Dionísio","Hefesto","Odin","Thor","Loki","Freya","Rá","Anúbis","Osíris","Tupã"]],["🧠 Temas mais difíceis e engraçados","Monstros e criaturas sobrenaturais",["Vampiro","Lobisomem","Zumbi","Fantasma","Bruxa","Múmia","Frankenstein","Drácula","Bicho-papão","Chupa-cabra","Slender Man","Pé-Grande","Yeti","Monstro do Lago Ness","Banshee","Gárgula","Loira do Banheiro","Cuca","Homem do Saco","Boneco assassino"]],["🧠 Temas mais difíceis e engraçados","Coisas que começam com uma letra específica (exemplo: letra B)",["Banana","Bola","Bruxa","Batman","Bolo","Barata","Banheira","Bicicleta","Baleia","Bumbo","Bombeiro","Borboleta","Bússola","Bigode","Balão","Biscoito","Bode","Bandeira","Batata","Buzina"]],["🧠 Temas mais difíceis e engraçados","Coisas que você encontra em um banheiro",["Vaso sanitário","Pia","Chuveiro","Espelho","Sabonete","Shampoo","Condicionador","Toalha","Escova de dentes","Pasta de dente","Papel higiênico","Tapete de banheiro","Desodorante","Fio dental","Box","Ralo","Cesto de lixo","Secador de cabelo","Banheira","Esponja de banho"]],["🧠 Temas mais difíceis e engraçados","Coisas que ninguém gostaria de ser",["Barata","Mosquito","Meia furada","Pneu furado","Chiclete no chão","Fila do banco","Segunda-feira","Despertador","Conta de luz","Boleto vencido","Alarme de incêndio","Pilha fraca","Chinelo sem par","Panetone no fim de janeiro","Controle sem pilha","Wi-Fi caído","Bateria em 1%","Coador de café usado","Lixeira cheia","Guarda-chuva virado do avesso"]],["🧠 Temas mais difíceis e engraçados","Objetos inúteis",["Controle remoto sem pilha","Caneta sem tinta","Guarda-chuva quebrado","Calendário vencido","Pilha descarregada","Relógio parado","Disquete","Fax","Pen drive de 128 MB","Cabo de carregador quebrado","Chaveiro de brinde","Ímã de geladeira","Sapato de um pé só","Cabide torto","Pote de sorvete cheio de feijão","Manual de instruções","Garrafa térmica furada","Máquina de escrever","Fita cassete sem toca-fitas","Bússola quebrada"]],["🧠 Temas mais difíceis e engraçados","Coisas absurdas",["Elefante de patins","Peixe que anda de bicicleta","Tartaruga astronauta","Cachorro de terno","Geladeira que fala","Nuvem de algodão-doce","Pinguim no deserto","Casa de macarrão","Girafa no elevador","Rio de chocolate","Gato que lê jornal","Unicórnio de chinelo","Dinossauro no ônibus","Vaca voadora","Sofá na Lua","Banana de pijama","Sol de óculos escuros","Ônibus que voa","Pato de salto alto","Pizza de brigadeiro"]],["🍻 Temas para deixar a brincadeira caótica","Memes absurdos",["Doge","Grumpy Cat","Nyan Cat","Rick Astley (rickroll)","Trollface","Homem-Aranha apontando","Namorado distraído","Cachorro na casa pegando fogo","Pikachu surpreso","Baby Yoda","Cheems","Hide the Pain Harold","Bad Luck Brian","Gato digitando","Capivara \"Ok, I pull up\"","Skibidi Toilet","Nazaré confusa","Michael Jordan chorando","Salt Bae","Gato girando"]],["🍻 Temas para deixar a brincadeira caótica","Personagens que passam vergonha",["Mr. Bean","Michael Scott","Chaves","Quico","Bob Esponja","Patrick Estrela","Pateta","Homer Simpson","Ross Geller","Joey Tribbiani","Bridget Jones","Rony Weasley","Shrek","Burro (Shrek)","Lula Molusco","Minion Bob","Dory","Tom (Tom e Jerry)","Sid (A Era do Gelo)","Zé Carioca"]],["🍻 Temas para deixar a brincadeira caótica","Coisas que parecem uma pessoa",["Espantalho","Manequim","Boneco de posto","Boneco de neve","Estátua","Sombra no corredor","Casaco no cabide","Árvore no escuro","Boneco de ventríloquo","Ventilador de pé","Estátua viva","Boneco de Olinda","Mascote de loja","Robô humanoide","Tomada com carinha","Nuvem em forma de rosto","Fantoche","Sósia","Boneco de teste de colisão","Poste de luz"]],["🍻 Temas para deixar a brincadeira caótica","Celebridades em situações estranhas",["Faustão em uma aula de balé","Anitta lavando louça","Neymar jogando xadrez","Ratinho como motorista de aplicativo","Cristiano Ronaldo no karaokê","Gisele Bündchen na fila do banco","Xuxa em um churrasco de domingo","Ivete Sangalo em um retiro de silêncio","Ronaldo Fenômeno cuidando de uma horta","Elon Musk vendendo coxinha","Taylor Swift no pagode do quintal","Roberto Carlos jogando videogame","Ana Maria Braga em uma montanha-russa","Luciano Huck no plantão da emergência","Rodrigo Hilbert consertando o Wi-Fi","Beyoncé na reunião de condomínio","Whindersson Nunes em um debate sério","Casimiro narrando uma partida de xadrez","Gusttavo Lima na feira","Wagner Moura apresentando o Show do Milhão"]],["🍻 Temas para deixar a brincadeira caótica","Animais com profissões",["Gato barista","Cachorro policial","Coruja professora","Macaco programador","Porco chef de cozinha","Pinguim garçom","Elefante bombeiro","Girafa eletricista","Tartaruga entregadora","Coelho atleta","Raposa advogada","Urso padeiro","Leão dentista","Papagaio locutor de rádio","Preguiça atendente de SAC","Abelha empresária","Camaleão designer","Polvo digitador","Peixe médico","Vaca cantora sertaneja"]],["🍻 Temas para deixar a brincadeira caótica","Objetos que poderiam falar",["Despertador","Geladeira","Controle remoto","Sofá","Chinelo","Celular","Cafeteira","Panela","Espelho","Vaso sanitário","Escova de dentes","Mochila","Travesseiro","Guarda-roupa","Notebook","Impressora","Carteira","Chaves de casa","Relógio","Cadeira de escritório"]],["🍻 Temas para deixar a brincadeira caótica","Personagens que seriam péssimos colegas de trabalho",["Coringa","Darth Vader","Odete Roitman","Hulk","Pateta","Pica-Pau","Gollum","Tio Patinhas","Rainha de Copas","Thanos","Gaston","Homer Simpson","Sheldon Cooper","Michael Scott","Dwight Schrute","Cruella","Loki","Chaves","Scar","Capitão Gancho"]],["🍻 Temas para deixar a brincadeira caótica","Coisas que você não gostaria de encontrar às 3 da manhã",["Barata voadora","Vulto no corredor","Aranha na parede","Palhaço na janela","Boneca sorrindo","Barulho na cozinha","Alarme de incêndio","Geladeira abrindo sozinha","Cobrador batendo na porta","Chefe ligando","Ex mandando mensagem","Lobisomem","Gato encarando você","Luz piscando","Passos no teto","Gambá","Morcego dentro de casa","Rato no fogão","Notificação do banco","Vizinho tocando bateria"]],["💜 Tema especial: BTS","Integrantes do BTS",["RM (Kim Namjoon)","Jin (Kim Seokjin)","SUGA (Min Yoongi)","j-hope (Jung Hoseok)","Jimin (Park Jimin)","V (Kim Taehyung)","Jung Kook (Jeon Jungkook)","Estreia","Significado do nome","Beyond The Scene","Fandom ARMY","Linha de rap","Linha vocal","Linha dos mais novos","Composição própria","Jin e o serviço militar","j-hope e o serviço militar","RM e V no serviço militar","Jimin e Jung Kook no serviço militar","SUGA e a reunião dos sete"]],["💜 Tema especial: BTS","Músicas do BTS",["No More Dream","N.O","Boy In Luv","Danger","I Need U","Run","Fire","Blood Sweat & Tears","Spring Day","Not Today","DNA","MIC Drop","Fake Love","IDOL","Boy With Luv","ON","Dynamite","Life Goes On","Butter","Permission to Dance"]],["💜 Tema especial: BTS","Álbuns do BTS",["2 Cool 4 Skool","O!RUL8,2?","Skool Luv Affair","Dark & Wild","The Most Beautiful Moment in Life, Pt. 1","The Most Beautiful Moment in Life, Pt. 2","The Most Beautiful Moment in Life: Young Forever","Wings","You Never Walk Alone","Love Yourself: Her","Love Yourself: Tear","Love Yourself: Answer","Map of the Soul: Persona","Map of the Soul: 7","BE","Proof","Wake Up","Youth","Face Yourself","Map of the Soul: 7 ~ The Journey ~"]],["💜 Tema especial: BTS","Personagens do BT21",["KOYA","RJ","SHOOKY","MANG","CHIMMY","TATA","COOKY","VAN","FAFA","TITI","TUTU","BAEBY","MOYA","RK","MUSTASHU","SPOOKY","CONN","CHIEF","JOOKY","IAN"]],["💜 Tema especial: BTS","Eras e conceitos do grupo",["School Trilogy","Dark & Wild","HYYH","Bangtan Universe (BU)","Wings","You Never Walk Alone","Love Yourself: Her","Love Yourself: Tear","Love Yourself: Answer","Campanha Love Myself","Speak Yourself","Map of the Soul: Persona","Map of the Soul: 7","BE","Era Dynamite","Butter e Permission to Dance","Proof","Era solo","Serviço militar","Festa"]],["💜 Tema especial: BTS","Videoclipes do BTS",["No More Dream","N.O","Boy In Luv","Danger","I Need U","Run","Fire","Blood Sweat & Tears","Spring Day","DNA","MIC Drop","Fake Love","IDOL","Boy With Luv","Black Swan","ON","Dynamite","Life Goes On","Butter","Yet To Come (The Most Beautiful Moment)"]],["💜 Tema especial: BTS","Coreografias do BTS",["No More Dream","N.O","Boy In Luv","Danger","I Need U","Run","Fire","Blood Sweat & Tears","Not Today","DNA","MIC Drop","Fake Love","IDOL","Boy With Luv","Black Swan","ON","Dynamite","Butter","Permission to Dance","Run BTS"]],["💜 Tema especial: BTS","Apelidos e momentos marcantes dos integrantes",["RM","Jin","SUGA","j-hope","Jimin","V","Jung Kook","Mudança de nome de RM","Discurso na ONU","Primeira vitória em programa musical","Billboard Music Awards 2017","American Music Awards 2017","Dynamite na Billboard Hot 100","Indicação ao Grammy","Wembley","Shows no SoFi Stadium","Anúncio da pausa em grupo","Jin e o Coldplay","Jung Kook na Copa do Mundo","Jin e a tocha olímpica"]]];
const INFO={"Integrantes do BTS|RM (Kim Namjoon)":"Líder e rapper, nascido em 12/09/1994. Fala inglês com fluência e é o porta-voz do grupo em muitas ocasiões.","Integrantes do BTS|Jin (Kim Seokjin)":"Vocalista e o mais velho, nascido em 04/12/1992. Conhecido pelo humor e pelo apelido \"Worldwide Handsome\".","Integrantes do BTS|SUGA (Min Yoongi)":"Rapper, compositor e produtor, nascido em 09/03/1993. Também lança músicas como Agust D.","Integrantes do BTS|j-hope (Jung Hoseok)":"Rapper e dançarino principal, nascido em 18/02/1994. Conhecido pela energia contagiante.","Integrantes do BTS|Jimin (Park Jimin)":"Vocalista e dançarino, nascido em 13/10/1995. Famoso pela dedicação e pela expressividade na dança.","Integrantes do BTS|V (Kim Taehyung)":"Vocalista, nascido em 30/12/1995. Conhecido pela voz grave e pelo estilo artístico e único.","Integrantes do BTS|Jung Kook (Jeon Jungkook)":"Vocalista principal e o caçula (maknae), nascido em 01/09/1997. Apelidado de \"Golden Maknae\" por ser talentoso em várias áreas.","Integrantes do BTS|Estreia":"O grupo estreou em 13 de junho de 2013 pela Big Hit Entertainment, hoje parte da HYBE.","Integrantes do BTS|Significado do nome":"Bangtan Sonyeondan (방탄소년단) pode ser traduzido como \"Escoteiros à Prova de Balas\".","Integrantes do BTS|Beyond The Scene":"Em 2017 o grupo passou a usar também a leitura \"Beyond The Scene\" para o nome BTS.","Integrantes do BTS|Fandom ARMY":"O fandom se chama ARMY (Adorable Representative M.C. for Youth) e foi oficializado em 2013.","Integrantes do BTS|Linha de rap":"Formada por RM, SUGA e j-hope.","Integrantes do BTS|Linha vocal":"Formada por Jin, Jimin, V e Jung Kook.","Integrantes do BTS|Linha dos mais novos":"Jimin, V e Jung Kook costumam ser chamados de \"maknae line\", por serem os três mais novos.","Integrantes do BTS|Composição própria":"RM, SUGA e j-hope participam ativamente da composição e produção das músicas do grupo.","Integrantes do BTS|Jin e o serviço militar":"Foi o primeiro a se alistar, em dezembro de 2022, e foi dispensado em junho de 2024.","Integrantes do BTS|j-hope e o serviço militar":"Alistou-se em abril de 2023 e foi dispensado em outubro de 2024.","Integrantes do BTS|RM e V no serviço militar":"Alistaram-se em dezembro de 2023 e concluíram o serviço em junho de 2025.","Integrantes do BTS|Jimin e Jung Kook no serviço militar":"Alistaram-se em dezembro de 2023 e concluíram o serviço em junho de 2025.","Integrantes do BTS|SUGA e a reunião dos sete":"SUGA cumpriu o serviço como agente de serviço social e o concluiu em junho de 2025, deixando os sete livres para atividades em grupo.","Músicas do BTS|No More Dream":"2013 — Faixa de estreia, do single álbum 2 Cool 4 Skool.","Músicas do BTS|N.O":"2013 — Crítica à pressão educacional sobre os jovens, do EP O!RUL8,2?.","Músicas do BTS|Boy In Luv":"2014 — Single do EP Skool Luv Affair, marcado pela energia intensa.","Músicas do BTS|Danger":"2014 — Faixa-título do álbum Dark & Wild.","Músicas do BTS|I Need U":"2015 — Primeiro grande sucesso da era \"The Most Beautiful Moment in Life\".","Músicas do BTS|Run":"2015 — Faixa da fase \"The Most Beautiful Moment in Life, Pt. 2\".","Músicas do BTS|Fire":"2016 — Single de alta energia do álbum Young Forever.","Músicas do BTS|Blood Sweat & Tears":"2016 — Faixa-título do álbum Wings, de clima sombrio e sedutor.","Músicas do BTS|Spring Day":"2017 — Balada muito querida pelos fãs, do álbum You Never Walk Alone.","Músicas do BTS|Not Today":"2017 — Hino de resistência e rebeldia, também de You Never Walk Alone.","Músicas do BTS|DNA":"2017 — Faixa-título de Love Yourself: Her, com sonoridade eletrônica.","Músicas do BTS|MIC Drop":"2017 — Faixa de Love Yourself: Her que ganhou remix com Steve Aoki.","Músicas do BTS|Fake Love":"2018 — Faixa-título de Love Yourself: Tear.","Músicas do BTS|IDOL":"2018 — Faixa-título de Love Yourself: Answer, com remix com Nicki Minaj.","Músicas do BTS|Boy With Luv":"2019 — Single com participação de Halsey, do álbum Map of the Soul: Persona.","Músicas do BTS|ON":"2020 — Faixa-título de Map of the Soul: 7.","Músicas do BTS|Dynamite":"2020 — Primeiro single totalmente em inglês, que chegou ao topo da Billboard Hot 100.","Músicas do BTS|Life Goes On":"2020 — Faixa-título do álbum BE, com mensagem de esperança durante a pandemia.","Músicas do BTS|Butter":"2021 — Single em inglês de sucesso mundial, que passou várias semanas no topo da Hot 100.","Músicas do BTS|Permission to Dance":"2021 — Single em inglês escrito com a colaboração de Ed Sheeran.","Álbuns do BTS|2 Cool 4 Skool":"2013 — Single álbum de estreia, que deu início à \"School Trilogy\".","Álbuns do BTS|O!RUL8,2?":"2013 — Primeiro EP do grupo.","Álbuns do BTS|Skool Luv Affair":"2014 — EP que inclui Boy In Luv.","Álbuns do BTS|Dark & Wild":"2014 — Primeiro álbum de estúdio em coreano.","Álbuns do BTS|The Most Beautiful Moment in Life, Pt. 1":"2015 — Início da série sobre a juventude, com I Need U.","Álbuns do BTS|The Most Beautiful Moment in Life, Pt. 2":"2015 — Continuação da série, com a faixa Run.","Álbuns do BTS|The Most Beautiful Moment in Life: Young Forever":"2016 — Compilação especial que inclui a faixa Fire.","Álbuns do BTS|Wings":"2016 — Álbum sobre tentação e amadurecimento, com solos de cada integrante.","Álbuns do BTS|You Never Walk Alone":"2017 — Relançamento de Wings, com Spring Day e Not Today.","Álbuns do BTS|Love Yourself: Her":"2017 — Início da série Love Yourself, com DNA e MIC Drop.","Álbuns do BTS|Love Yourself: Tear":"2018 — Primeiro álbum de um grupo coreano a chegar ao topo da Billboard 200.","Álbuns do BTS|Love Yourself: Answer":"2018 — Conclusão da série, com IDOL.","Álbuns do BTS|Map of the Soul: Persona":"2019 — Álbum inspirado nas ideias de Carl Jung, com Boy With Luv.","Álbuns do BTS|Map of the Soul: 7":"2020 — Álbum que celebra os sete anos do grupo, com ON.","Álbuns do BTS|BE":"2020 — Álbum com forte participação criativa dos próprios membros, lançado durante a pandemia.","Álbuns do BTS|Proof":"2022 — Antologia em três CDs que revisita a trajetória do grupo.","Álbuns do BTS|Wake Up":"2014 — Primeiro álbum japonês do BTS.","Álbuns do BTS|Youth":"2016 — Segundo álbum de estúdio em japonês.","Álbuns do BTS|Face Yourself":"2018 — Álbum japonês lançado em 2018.","Álbuns do BTS|Map of the Soul: 7 ~ The Journey ~":"2020 — Álbum japonês que celebra a trajetória do grupo.","Personagens do BT21|KOYA":"Coala sonolento e pensativo, criado por RM.","Personagens do BT21|RJ":"Alpaca apaixonada por comida, criado por Jin. Usa um cachecol vermelho.","Personagens do BT21|SHOOKY":"Biscoito travesso, criado por SUGA. Não gosta de leite.","Personagens do BT21|MANG":"Dançarino misterioso com máscara de pônei, criado por j-hope.","Personagens do BT21|CHIMMY":"Cachorrinho de moletom amarelo, criado por Jimin. O nome vem do apelido \"Chim Chim\".","Personagens do BT21|TATA":"Alienígena em formato de coração, criado por V. É o príncipe do planeta BT.","Personagens do BT21|COOKY":"Coelho rosa e musculoso, criado por Jung Kook.","Personagens do BT21|VAN":"Robô guardião do grupo, que representa o ARMY.","Personagens do BT21|FAFA":"Pai de TATA.","Personagens do BT21|TITI":"Irmão mais novo de TATA.","Personagens do BT21|TUTU":"Personagem do círculo familiar de TATA.","Personagens do BT21|BAEBY":"Personagem do universo de KOYA.","Personagens do BT21|MOYA":"Personagem do universo de KOYA.","Personagens do BT21|RK":"Irmão mais novo de RJ.","Personagens do BT21|MUSTASHU":"Personagem do universo de SHOOKY.","Personagens do BT21|SPOOKY":"Personagem do universo de SHOOKY.","Personagens do BT21|CONN":"Personagem do universo de MANG.","Personagens do BT21|CHIEF":"Personagem do universo de CHIMMY.","Personagens do BT21|JOOKY":"Personagem do universo de COOKY.","Personagens do BT21|IAN":"Personagem do universo de COOKY.","Eras e conceitos do grupo|School Trilogy":"2013–2014 — 2 Cool 4 Skool, O!RUL8,2? e Skool Luv Affair, com foco em juventude e crítica à pressão social.","Eras e conceitos do grupo|Dark & Wild":"2014 — Fase de transição, com sonoridade hip-hop mais sombria.","Eras e conceitos do grupo|HYYH":"2015–2016 — \"The Most Beautiful Moment in Life\": fase sobre a beleza e a fragilidade da juventude.","Eras e conceitos do grupo|Bangtan Universe (BU)":"Narrativa que conecta videoclipes e músicas em uma história de ficção, iniciada na era HYYH.","Eras e conceitos do grupo|Wings":"2016 — Era sobre tentação e crescimento, inspirada no livro Demian, de Hermann Hesse.","Eras e conceitos do grupo|You Never Walk Alone":"2017 — Relançamento de Wings, com mensagem de conforto e companhia.","Eras e conceitos do grupo|Love Yourself: Her":"2017 — Primeira parte da série sobre amor e autoestima.","Eras e conceitos do grupo|Love Yourself: Tear":"2018 — Parte da série que trata de perda e dor.","Eras e conceitos do grupo|Love Yourself: Answer":"2018 — Conclusão da série, com o tema de amar a si mesmo.","Eras e conceitos do grupo|Campanha Love Myself":"Parceria com a UNICEF contra a violência contra crianças e jovens, iniciada em 2017.","Eras e conceitos do grupo|Speak Yourself":"2018–2019 — Turnê mundial, com apresentações em estádios como Wembley.","Eras e conceitos do grupo|Map of the Soul: Persona":"2019 — Era inspirada nos conceitos de persona e identidade de Carl Jung.","Eras e conceitos do grupo|Map of the Soul: 7":"2020 — Era sobre os sete anos de trajetória e o confronto com a própria sombra.","Eras e conceitos do grupo|BE":"2020 — Álbum com forte participação criativa dos membros, em meio à pandemia.","Eras e conceitos do grupo|Era Dynamite":"2020 — Início das músicas em inglês, com som disco-pop e clima leve.","Eras e conceitos do grupo|Butter e Permission to Dance":"2021 — Era de singles em inglês e de alegria no retorno aos palcos.","Eras e conceitos do grupo|Proof":"2022 — Antologia que marca a pausa das atividades em grupo e o foco em projetos solo.","Eras e conceitos do grupo|Era solo":"2022–2024 — Trabalhos individuais como Indigo (RM), D-Day (Agust D), Jack In The Box (j-hope), FACE (Jimin), Layover (V) e GOLDEN (Jung Kook).","Eras e conceitos do grupo|Serviço militar":"2022–2025 — Período em que os integrantes cumpriram o serviço militar obrigatório na Coreia do Sul.","Eras e conceitos do grupo|Festa":"Evento anual de aniversário do grupo, celebrado a cada 13 de junho.","Videoclipes do BTS|No More Dream":"Videoclipe de estreia, de 2013.","Videoclipes do BTS|N.O":"Clipe de 2013 com crítica à pressão educacional.","Videoclipes do BTS|Boy In Luv":"Clipe de 2014 com visual de \"bad boys\" apaixonados.","Videoclipes do BTS|Danger":"Clipe de 2014 do álbum Dark & Wild.","Videoclipes do BTS|I Need U":"Clipe de 2015 que abriu a narrativa do Bangtan Universe.","Videoclipes do BTS|Run":"Clipe de 2015 com a continuação da história dos personagens.","Videoclipes do BTS|Fire":"Clipe de 2016 de grande energia, com cenas coletivas.","Videoclipes do BTS|Blood Sweat & Tears":"Clipe de 2016 com referências à arte clássica, como a pintura \"The Lament for Icarus\".","Videoclipes do BTS|Spring Day":"Clipe de 2017 comentado por fãs por suas referências literárias e cinematográficas.","Videoclipes do BTS|DNA":"Clipe de 2017 colorido e de ritmo acelerado.","Videoclipes do BTS|MIC Drop":"Clipe de 2017 com versão remix com Steve Aoki.","Videoclipes do BTS|Fake Love":"Clipe de 2018 de Love Yourself: Tear.","Videoclipes do BTS|IDOL":"Clipe de 2018 com cores vibrantes e elementos da cultura coreana.","Videoclipes do BTS|Boy With Luv":"Clipe de 2019 com Halsey, que bateu recorde de visualizações em 24 horas na época: 74,6 milhões.","Videoclipes do BTS|Black Swan":"Clipe de 2020 em formato de filme de arte, com a dança da companhia MN Dance Company.","Videoclipes do BTS|ON":"Clipe de 2020 com cenário grandioso e dançarinos de apoio.","Videoclipes do BTS|Dynamite":"Clipe de 2020 que alcançou 101,1 milhões de visualizações em 24 horas.","Videoclipes do BTS|Life Goes On":"Clipe de 2020 gravado em ambientes domésticos, durante a pandemia.","Videoclipes do BTS|Butter":"Clipe de 2021 com visual divertido e carismático.","Videoclipes do BTS|Yet To Come (The Most Beautiful Moment)":"Clipe de 2022 gravado em Busan, em clima de nostalgia.","Coreografias do BTS|No More Dream":"Coreografia de estreia, com estilo hip-hop e atitude rebelde.","Coreografias do BTS|N.O":"Dança forte e sincronizada, de energia intensa.","Coreografias do BTS|Boy In Luv":"Dança rápida e enérgica, que ajudou a consolidar a identidade do grupo.","Coreografias do BTS|Danger":"Coreografia de ritmo acelerado, com mudanças de formação.","Coreografias do BTS|I Need U":"Dança emotiva, com movimentos que expressam angústia e desespero.","Coreografias do BTS|Run":"Coreografia animada, que mistura energia e juventude.","Coreografias do BTS|Fire":"Dança de alta energia, com sincronia marcante entre os sete.","Coreografias do BTS|Blood Sweat & Tears":"Coreografia elegante e marcante, de movimentos precisos.","Coreografias do BTS|Not Today":"Dança com grandes formações e sensação de resistência.","Coreografias do BTS|DNA":"Coreografia com passos marcantes e fáceis de reconhecer.","Coreografias do BTS|MIC Drop":"Dança muito popular, com a pose que dá nome à música.","Coreografias do BTS|Fake Love":"Coreografia dramática e expressiva.","Coreografias do BTS|IDOL":"Dança com influências da música e da cultura tradicionais coreanas.","Coreografias do BTS|Boy With Luv":"Coreografia leve e divertida, com movimentos de coração.","Coreografias do BTS|Black Swan":"Performance de dança contemporânea, de estilo artístico e emotivo.","Coreografias do BTS|ON":"Coreografia grandiosa, com dançarinos de apoio e estilo marcial.","Coreografias do BTS|Dynamite":"Dança alegre e fácil de imitar, com clima disco.","Coreografias do BTS|Butter":"Coreografia carismática, cheia de movimentos suaves.","Coreografias do BTS|Permission to Dance":"Dança que inclui gestos de língua de sinais com significado de dança, alegria e paz.","Coreografias do BTS|Run BTS":"2022 — Coreografia energética do single lançado na antologia Proof.","Apelidos e momentos marcantes dos integrantes|RM":"Também chamado de \"Namjoon\" e conhecido pela liderança e pela inteligência.","Apelidos e momentos marcantes dos integrantes|Jin":"Apelidado de \"Worldwide Handsome\".","Apelidos e momentos marcantes dos integrantes|SUGA":"Usa o alter ego Agust D em projetos solo.","Apelidos e momentos marcantes dos integrantes|j-hope":"Chamado carinhosamente de \"Hobi\" e visto como o raio de sol do grupo.","Apelidos e momentos marcantes dos integrantes|Jimin":"Apelidado de \"Chim Chim\", \"Jiminie\" e também de \"Mochi\" pelos fãs.","Apelidos e momentos marcantes dos integrantes|V":"Chamado de \"Tae Tae\" e também conhecido como \"4D\", por seu jeito único.","Apelidos e momentos marcantes dos integrantes|Jung Kook":"Apelidado de \"Golden Maknae\" e de \"Kookie\".","Apelidos e momentos marcantes dos integrantes|Mudança de nome de RM":"Em outubro de 2017, RM deixou de usar \"Rap Monster\" como nome artístico.","Apelidos e momentos marcantes dos integrantes|Discurso na ONU":"Em setembro de 2018, RM discursou na Assembleia Geral da ONU, falando sobre a campanha Love Myself.","Apelidos e momentos marcantes dos integrantes|Primeira vitória em programa musical":"Em 2015, \"I Need U\" rendeu ao grupo a primeira vitória em programa musical.","Apelidos e momentos marcantes dos integrantes|Billboard Music Awards 2017":"Venceram o prêmio de Top Social Artist, o primeiro de muitos prêmios internacionais.","Apelidos e momentos marcantes dos integrantes|American Music Awards 2017":"Primeira apresentação do grupo na TV americana em premiação, cantando DNA.","Apelidos e momentos marcantes dos integrantes|Dynamite na Billboard Hot 100":"Em 2020, o single estreou em primeiro lugar, o primeiro número 1 do grupo na parada.","Apelidos e momentos marcantes dos integrantes|Indicação ao Grammy":"Dynamite rendeu ao grupo a primeira indicação ao Grammy, na categoria de pop em dupla ou grupo.","Apelidos e momentos marcantes dos integrantes|Wembley":"2019 — Esgotaram o Estádio de Wembley, em Londres, na turnê Love Yourself: Speak Yourself.","Apelidos e momentos marcantes dos integrantes|Shows no SoFi Stadium":"2021 — Primeiros shows presenciais do grupo em quase dois anos, em Los Angeles.","Apelidos e momentos marcantes dos integrantes|Anúncio da pausa em grupo":"2022 — Durante o Festa de 2022, o grupo falou sobre dar mais espaço a projetos individuais.","Apelidos e momentos marcantes dos integrantes|Jin e o Coldplay":"Em outubro de 2022, Jin lançou o single \"The Astronaut\" e cantou com a banda em Buenos Aires.","Apelidos e momentos marcantes dos integrantes|Jung Kook na Copa do Mundo":"2022 — Cantou \"Dreamers\" na cerimônia de abertura da Copa do Mundo, no Catar.","Apelidos e momentos marcantes dos integrantes|Jin e a tocha olímpica":"2024 — Carregou a tocha olímpica em Paris, antes dos Jogos de 2024."};
(function(){
"use strict";
/* Quem Sou Eu — multijogador (Firebase). Temas vindos do Banco de Temas enviado pelo usuário. */
const MIN=2, MAX=8, DUR_MIN=30, DUR_MAX=300, DUR_STEP=30;
const root=document.getElementById("qse");
if(!root) return;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\(.*?\)/g," ").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
const fmt=ms=>{const t=Math.max(0,Math.ceil(ms/1000));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0");};
const CATS=[...new Set(TEMAS.map(t=>t[0]))];
const COLORS=["#1e6fe0","#ff6b6b","#22b07d","#f5a623","#8e5cf7","#ff5fa2","#00a8c6","#ff8a3d"];
const POSTIT=["#fff3a3","#ffd6e0","#c9f2dc","#d6e8ff","#ffe1c2","#e6dcff","#c8f1f7","#fff0c7"];

const S={state:"loading",db:null,me:null,name:ls.get("sm-nome")||"",code:null,game:null,players:{},assign:{},questions:{},answers:{},done:{},
  subs:[],loaded:{},busy:false,msg:"",theme:"",item:"rand",lastToast:"",advancedFor:null,phaseFor:null};

/* ---------- derivações ---------- */
const G=()=>S.game, M=()=>(G()&&G().match)||0;
const order=()=>(G()&&G().order)||[];
const nameOf=id=>(S.players[id]&&S.players[id].name)||(G()&&G().names&&G().names[id])||"Jogador";
const assignFor=id=>S.assign["m"+M()+"_"+id];
const doneList=()=>Object.values(S.done).filter(d=>d.match===M()).sort((a,b)=>a.at-b.at);
const isDone=id=>doneList().some(d=>d.by===id);
const isHost=()=>G()&&G().host===S.me;
const cur=()=>order()[(G()&&G().turn)||0];
const turnNo=()=>(G()&&G().turnNo)||0;
const curQ=()=>S.questions["m"+M()+"_t"+turnNo()];
const curAnswers=()=>Object.values(S.answers).filter(a=>a.match===M()&&a.turnNo===turnNo());
const over=()=>G()&&G().phase==="jogo"&&order().length>=2&&doneList().length>=order().length-1;
const timed=()=>!G()||G().timed!==false;
const INTRO_MS=8000;
const timeLeft=()=>G()&&G().turnStart?Math.min((G().dur||60)*1000,G().turnStart+(G().dur||60)*1000-Date.now()):0;
const sortedPlayers=()=>Object.entries(S.players).sort((a,b)=>(a[1].joined||0)-(b[1].joined||0));
const targetOf=id=>G()&&G().pairs?G().pairs[id]:null;

/* ---------- conexão ---------- */
function getBackend(){return new Promise(res=>{
  if(window.mpBackend) return res(window.mpBackend);
  const t=setTimeout(()=>res(null),10000);
  window.addEventListener("mp-backend",()=>{clearTimeout(t);res(window.mpBackend);},{once:true});
});}
async function init(){
  render();
  let be=null; try{be=await getBackend();}catch(e){}
  if(!be){S.state="off";return render();}
  S.db=be.db; S.me=await be.user.id(); S.state="ready";
  const saved=ls.get("qse-sala"); if(saved) subscribe(saved); else render();
}
function unsubscribe(){S.subs.forEach(u=>{try{u()}catch(e){}});S.subs=[];}
function subscribe(code){
  unsubscribe();
  Object.assign(S,{code,game:null,players:{},assign:{},questions:{},answers:{},done:{},loaded:{},msg:""});
  ls.set("qse-sala",code);
  const base="qse/"+code, db=S.db;
  const fail=e=>{S.msg="A conexão com a sala caiu ("+(e&&e.code||"erro")+"). Saia e entre de novo.";render();};
  const coll=(p,key)=>db.collection(base+"/"+p).onSnapshot(q=>{const o={};q.docs.forEach(d=>o[d.id]=d.data());S[key]=o;S.loaded[key]=true;render();},fail);
  S.subs.push(db.doc(base).onSnapshot(s=>{S.game=s.exists?s.data():null;S.loaded.game=true;render();},fail));
  S.subs.push(coll("players","players"),coll("assign","assign"),coll("questions","questions"),coll("answers","answers"),coll("done","done"));
  render();
}
function leaveLocal(){unsubscribe();S.code=null;S.game=null;ls.set("qse-sala",null);render();}

/* ---------- ações ---------- */
async function run(fn){
  if(S.busy) return; S.busy=true; S.msg=""; render();
  try{await fn();}catch(e){S.msg=(e&&e.code==="permission-denied")?"O servidor recusou a ação (regras do Firestore). Confira se as regras novas foram publicadas.":"Algo deu errado. Tente de novo.";}
  S.busy=false; render();
}
function readName(){const v=(document.getElementById("qseName")||{}).value;const n=String(v||S.name).trim().slice(0,20);if(n.length<2){S.msg="Digite um nome com pelo menos 2 letras.";render();return null;}S.name=n;ls.set("sm-nome",n);return n;}
const L="ABCDEFGHJKLMNPQRSTUVWXYZ";
const newCode=()=>Array.from({length:4},()=>L[Math.floor(Math.random()*L.length)]).join("");
function nextTurnFrom(idx,extraDone){
  const o=order(), n=o.length;
  for(let k=1;k<=n;k++){const j=(idx+k)%n; const id=o[j]; if(!isDone(id)&&id!==extraDone) return j;}
  return idx;
}
function advance(extraDone){
  if(!G()||G().phase!=="jogo") return Promise.resolve();
  const t=turnNo(); S.advancedFor=t;
  return S.db.doc("qse/"+S.code).update({turn:nextTurnFrom(G().turn||0,extraDone),turnNo:t+1,turnStart:Date.now()});
}
/* ---------- conferência do chute: tolerante a acento, maiúscula, pontuação, erro de digitação e nome incompleto ---------- */
const STOP=new Set("o a os as de da do dos das e em um uma uns umas no na nos nas pra para pro com ou the of".split(" "));
const COMMON=new Set("homem mulher capitao capita senhor senhora dona doutor dr rei rainha principe princesa lorde lord pato super grande pequeno menino menina garota garoto tio tia fandom linha era campanha".split(" "));
const clean=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[.'’]/g,"").replace(/[-_/]/g," ").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();
const toks=s=>{const all=clean(s).split(" ").filter(Boolean),t=all.filter(w=>!STOP.has(w));return t.length?t:all;};
function lev(a,b){if(a===b)return 0;const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c;}return p[n];}
const tolTok=w=>w.length<=3?0:w.length<=5?1:w.length<=8?2:3;
/* palavras e nomes que existem no banco: se o chute é exatamente outra palavra conhecida, não é erro de digitação */
const VOCAB=new Set(), ITEMS=new Set();
TEMAS.forEach(t=>t[2].forEach(it=>{ITEMS.add(toks(it).join(" "));toks(it).forEach(w=>VOCAB.add(w));}));
const tokEq=(a,b)=>a===b||(!VOCAB.has(a)&&Math.abs(a.length-b.length)<=tolTok(b)&&lev(a,b)<=Math.min(tolTok(a),tolTok(b)));
const strEq=(a,b)=>{a=toks(a).join(" ");b=toks(b).join(" ");if(!a||!b)return false;if(a===b)return true;
  const L=Math.max(a.length,b.length);return L<=3?false:lev(a,b)<=Math.max(1,Math.floor(L*0.25));};
const PARTS=new Map();
(()=>{const seen=new Set();TEMAS.forEach(t=>t[2].forEach(it=>{const k=toks(it).join(" ");if(seen.has(k))return;seen.add(k);
  [...it.split(":"),it.split(",")[0]].forEach(p=>{if(p===it)return;const c=toks(p).join(" ");if(c)PARTS.set(c,(PARTS.get(c)||0)+1);});}));})();
const okPart=p=>{const c=toks(p).join(" ");return c&&!/^\d+$/.test(c)&&(PARTS.get(c)||0)<=1;};
function variants(ans,theme){
  const v=[ans]; const q=ans.match(/["“”]([^"“”]+)["“”]/); if(q) v.push(q[1]);
  const noPar=ans.replace(/\([^)]*\)/g," "); if(noPar.trim()!==ans.trim()) v.push(noPar);
  const par=ans.match(/\(([^)]+)\)/); if(par&&!/^personage/i.test(clean(theme||""))) v.push(par[1]); /* em personagens, o parêntese é a obra, não o nome */
  if(ans.includes(":")){ans.split(":").forEach(x=>{if(x.trim()&&okPart(x))v.push(x);});}
  if(ans.includes(",")&&okPart(ans.split(",")[0])) v.push(ans.split(",")[0]);
  return v;
}
function core(g,ans,theme){
  const persona=/^personage/i.test(clean(theme||""));
  const q=ans.match(/["“”]([^"“”]+)["“”]/);
  const mainTxt=q?q[1]:ans.replace(/\([^)]*\)/g," ");
  const G=toks(g);
  const nz=x=>clean(x).replace(/ /g,""), vs=variants(ans,theme);
  if(nz(g).length>3&&vs.some(v=>nz(v)===nz(g))) return true;      /* "orul82", "acdc", "jungkook" */
  const nums=toks(mainTxt).filter(w=>/^\d{1,3}$/.test(w));
  if(nums.some(n=>!G.includes(n))) return false;                   /* "Map of the Soul: 7" precisa do 7 */
  if(vs.some(v=>strEq(g,v))) return true;                        /* frase inteira, com pequenos erros */
  if(!G.length) return false;
  const T=toks(persona?ans.replace(/\([^)]*\)/g," "):ans);
  if(!G.every(w=>T.some(t=>tokEq(w,t)))) return false;           /* nada no chute que não esteja na resposta */
  const Ks=[toks(mainTxt).filter(w=>w.length>1||/\d/.test(w))];
  const par=ans.match(/\(([^)]+)\)/); if(par&&!persona) Ks.push(toks(par[1]).filter(w=>w.length>1)); /* nome verdadeiro: "Namjoon" */
  return Ks.some(K=>{
    if(!K.length) return false;
    const hit=K.filter(k=>G.some(w=>tokEq(w,k)));
    if(K.length===1) return hit.length===1;
    if(hit.length<Math.ceil(K.length/2)) return false;             /* pelo menos metade das palavras principais */
    const strong=K.filter(k=>!COMMON.has(k)); if(strong.length&&!hit.some(k=>!COMMON.has(k))) return false;
    const base=strong.length?strong:K, max=Math.max(...base.map(k=>k.length));
    return hit.some(k=>base.includes(k)&&k.length===max);           /* inclui a palavra mais marcante */
  });
}
function closeness(g,ans,theme){const n=x=>clean(x).replace(/ /g,"");return Math.min(...variants(ans,theme).map(v=>lev(n(g),n(v))));}
function similar(guess,ans,theme){
  const g=clean(guess).replace(/^(eu )?(sou|seria|e) /,"");
  if(!g||!clean(ans)) return false;
  const gj=toks(g).join(" "), aj=toks(ans).join(" ");
  if(gj&&gj!==aj&&ITEMS.has(gj)&&!variants(ans,theme).some(v=>toks(v).join(" ")===gj)) return false; /* chutou outro item conhecido */
  if(!core(g,ans,theme)) return false;
  const t=TEMAS.find(x=>x[1]===theme);                            /* chute ambíguo entre dois itens do tema não vale */
  if(t){const mine=closeness(g,ans,theme); if(mine===0) return true;
    if(t[2].some(o=>toks(o).join(" ")!==aj&&core(g,o,theme)&&closeness(g,o,theme)-mine<2)) return false;}
  return true;
}
window.__qseSimilar=similar;
const A={
  create:()=>{const n=readName();if(!n)return;run(async()=>{
    let code; for(let t=0;t<6;t++){code=newCode();const s=await S.db.doc("qse/"+code).get();if(!s.exists)break;}
    await S.db.doc("qse/"+code).set({host:S.me,phase:"lobby",match:0,dur:60,created:Date.now()});
    await S.db.doc("qse/"+code+"/players/"+S.me).set({name:n,joined:Date.now()});
    subscribe(code);});},
  join:()=>{const n=readName();if(!n)return;const code=String((document.getElementById("qseCode")||{}).value||"").trim().toUpperCase();
    if(!/^[A-Z]{4}$/.test(code)){S.msg="O código da sala tem 4 letras.";return render();}
    run(async()=>{
      const g=await S.db.doc("qse/"+code).get(); if(!g.exists){S.msg="Sala "+code+" não encontrada.";return;}
      const ps=await S.db.collection("qse/"+code+"/players").get();
      const mine=ps.docs.find(d=>d.id===S.me);
      if(!mine&&ps.size>=MAX){S.msg="Sala cheia (máximo "+MAX+").";return;}
      await S.db.doc("qse/"+code+"/players/"+S.me).set({name:n,joined:mine?(mine.data().joined||Date.now()):Date.now()});
      subscribe(code);});},
  leave:()=>run(async()=>{await S.db.doc("qse/"+S.code+"/players/"+S.me).delete();leaveLocal();}),
  forget:()=>leaveLocal(),
  kick:id=>run(()=>S.db.doc("qse/"+S.code+"/players/"+id).delete()),
  claim:()=>run(()=>S.db.doc("qse/"+S.code).update({host:S.me})),
  timed:v=>run(()=>S.db.doc("qse/"+S.code).update({timed:v})),
  dur:d=>{const v=Math.min(DUR_MAX,Math.max(DUR_MIN,((G()&&G().dur)||60)+d));run(()=>S.db.doc("qse/"+S.code).update({dur:v}));},
  start:()=>run(async()=>{
    const ids=sortedPlayers().map(([id])=>id);
    if(ids.length<MIN||ids.length>MAX){S.msg="São precisos de "+MIN+" a "+MAX+" jogadores.";return;}
    const o=shuffle(ids), pairs={}, names={};
    o.forEach((id,i)=>{pairs[id]=o[(i+1)%o.length];names[id]=nameOf(id);});
    await S.db.doc("qse/"+S.code).update({phase:"escolha",match:M()+1,order:o,pairs,names,turn:0,turnNo:0,turnStart:0});
    S.theme="";S.item="rand";
  }),
  lobby:()=>run(()=>S.db.doc("qse/"+S.code).update({phase:"lobby"})),
  theme:v=>{S.theme=v;S.item="rand";render();},
  item:v=>{S.item=v;},
  assign:()=>{
    const target=targetOf(S.me); if(!target) return;
    let theme, item, mixed=false;
    if(S.theme==="livre"){
      item=String((document.getElementById("qseFree")||{}).value||"").trim().slice(0,60);
      if(item.length<2){S.msg="Escreva quem a pessoa vai ser.";return render();}
      theme="Tema livre";
    } else if(S.theme==="mix"||S.theme===""){
      const t=pick(TEMAS); theme=t[1]; item=pick(t[2]); mixed=true;
    } else {
      const t=TEMAS[+S.theme]; theme=t[1];
      item=S.item==="rand"?pick(t[2]):t[2][+S.item];
    }
    run(()=>S.db.doc("qse/"+S.code+"/assign/m"+M()+"_"+target).set({match:M(),by:S.me,target,theme,item,mixed}));
  },
  ask:()=>{const el=document.getElementById("qseQ");const q=String(el&&el.value||"").trim().slice(0,140);if(!q)return;
    run(async()=>{await S.db.doc("qse/"+S.code+"/questions/m"+M()+"_t"+turnNo()).set({match:M(),turnNo:turnNo(),by:S.me,q,at:Date.now()});const e=document.getElementById("qseQ");if(e)e.value="";});},
  answer:v=>run(()=>S.db.doc("qse/"+S.code+"/answers/m"+M()+"_t"+turnNo()+"_"+S.me).set({match:M(),turnNo:turnNo(),by:S.me,v})),
  guess:()=>{const el=document.getElementById("qseGuess");const g=String(el&&el.value||"").trim().slice(0,60);if(!g)return;
    const a=assignFor(S.me); if(!a) return; const ok=similar(g,a.item,a.theme);
    const prev=curQ()||{};
    run(async()=>{
      await S.db.doc("qse/"+S.code+"/questions/m"+M()+"_t"+turnNo()).set(Object.assign({match:M(),turnNo:turnNo(),by:S.me,at:Date.now()},prev.q?{q:prev.q}:{}, {guess:g,ok}));
      if(ok) await S.db.doc("qse/"+S.code+"/done/m"+M()+"_"+S.me).set({match:M(),by:S.me,at:Date.now(),turnNo:turnNo()});
      await new Promise(r=>setTimeout(r,ok?2500:2000));
      await advance(ok?S.me:null);
    });},
  pass:()=>run(()=>advance(null))
};

/* ---------- desenho ---------- */
const btn=(act,label,cls,dis,extra)=>`<button data-act="${act}" ${extra||""} class="${cls||""}" ${dis||S.busy?"disabled":""}>${label}</button>`;
const msg=()=>S.msg?`<p class="mp-msg" role="alert">${esc(S.msg)}</p>`:"";
function boneco(color,active){
  return `<svg viewBox="0 0 120 110" class="qse-boneco" aria-hidden="true">
    <rect x="22" y="38" width="76" height="64" rx="16" fill="#2a1c33"/>
    <rect x="34" y="56" width="52" height="48" rx="18" fill="${color}"/>
    <circle cx="60" cy="42" r="18" fill="#f1d3b8"/>
    <circle cx="53" cy="41" r="2.4" fill="#2a1c33"/><circle cx="67" cy="41" r="2.4" fill="#2a1c33"/>
    <path d="M53 49 Q60 ${active?55:52} 67 49" stroke="#2a1c33" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M42 28 Q60 12 78 28 Q70 22 60 23 Q50 22 42 28Z" fill="#3a2418"/>
    <rect x="26" y="92" width="22" height="10" rx="5" fill="#f1d3b8"/><rect x="72" y="92" width="22" height="10" rx="5" fill="#f1d3b8"/>
  </svg>`;
}
function seatHTML(id,i,n,myIdx){
  const k=(order().indexOf(id)-myIdx+n)%n;
  const ang=(90+360*k/n)*Math.PI/180;
  const x=50+44*Math.cos(ang), y=50+40*Math.sin(ang);
  const a=assignFor(id), me=id===S.me, done=isDone(id), active=cur()===id&&!over();
  let card;
  if(!a) card=`<div class="postit empty">…</div>`;
  else if(me&&!done) card=`<div class="postit me"><b>?</b><small>${a.mixed?"Tema misturado":esc(a.theme)}</small></div>`;
  else card=`<div class="postit${done?" ok":""}" style="--pc:${POSTIT[order().indexOf(id)%POSTIT.length]}"><b>${esc(a.item)}</b><small>${esc(a.theme)}</small>${done?"<i>✔ descobriu</i>":""}</div>`;
  return `<div class="seat${active?" active":""}${me?" mine":""}" style="left:${x}%;top:${y}%">
    ${card}${boneco(COLORS[order().indexOf(id)%COLORS.length],active)}
    <span class="seat-name">${active?"🎤 ":""}${esc(nameOf(id))}${me?" (você)":""}</span></div>`;
}
function vOff(){return `<div class="mp-card"><h2>Quem Sou Eu indisponível</h2><p>Não foi possível conectar ao Firebase.</p><p class="mp-note">Confira o <code>firebase-config.js</code>, o login anônimo e se a página está aberta pelo endereço do site.</p></div>`;}
function vHome(){return `<div class="mp-card">
  <h2>Quem Sou Eu</h2>
  <p class="mp-note">De ${MIN} a ${MAX} jogadores, cada um no seu aparelho. Cada um escolhe quem o colega da vez vai ser; você vê todo mundo, menos você mesmo.</p>
  <label class="mp-label" for="qseName">Seu nome</label>
  <div class="mp-row"><input type="text" id="qseName" maxlength="20" value="${esc(S.name)}" placeholder="Como os outros vão te ver"></div>
  <div class="mp-row">${btn("create","Criar sala","primary")}</div>
  <label class="mp-label" for="qseCode">Ou entre com um código</label>
  <div class="mp-row"><input type="text" id="qseCode" maxlength="4" placeholder="ABCD" style="text-transform:uppercase;max-width:9rem">${btn("join","Entrar")}</div>
  ${msg()}
  <details class="mp-rules"><summary>Como funciona</summary><ol>
    <li>O anfitrião escolhe o tempo de cada vez (começa em 1 minuto).</li>
    <li>Cada jogador escolhe o tema e o personagem de um colega — ou mistura os temas no sorteio.</li>
    <li>Na mesa, você vê o papel na testa de todos, menos no seu.</li>
    <li>Na sua vez, faça <b>uma</b> pergunta de sim ou não; os outros respondem. Depois, chute ou passe a vez.</li>
    <li>Quem descobrir primeiro vence. O último a descobrir perde.</li></ol></details></div>`;}
function vLobby(){
  const ps=sortedPlayers(), n=ps.length, hostHere=G()&&S.players[G().host], d=(G()&&G().dur)||60;
  return `<div class="mp-card">
  <p class="mp-note">Código da sala — passe para os colegas</p>
  <div class="mp-code">${esc(S.code)}</div>
  <h3 class="mp-h">Na mesa (${n}/${MAX})</h3>
  <ul class="mp-players">${ps.map(([id,p])=>`<li><span>${esc(p.name)}${id===S.me?" <em>(você)</em>":""}${G()&&G().host===id?" 👑":""}</span>${isHost()&&id!==S.me?btn("kick","Remover","",false,`data-id="${esc(id)}"`):""}</li>`).join("")}</ul>
  <div class="mp-row"><span>Modo:</span>${isHost()?`<span class="seg">${btn("timed","⏱️ Com tempo",timed()?"on":"",false,'data-v="1"')}${btn("timed","♾️ Sem tempo",timed()?"":"on",false,'data-v="0"')}</span>`:`<b>${timed()?"⏱️ Com tempo":"♾️ Sem tempo"}</b>`}</div>
  ${timed()?`<div class="mp-row"><span>Tempo por vez: <b>${fmt(d*1000)}</b></span>${isHost()?btn("dur","−30s","",d<=DUR_MIN,'data-d="-30"')+btn("dur","+30s","",d>=DUR_MAX,'data-d="30"'):""}</div>`:`<p class="mp-note">Sem limite: cada um passa a vez quando terminar.</p>`}
  ${n<MIN?`<p class="mp-note">Falta ${MIN-n} jogador para começar.</p>`:""}
  <div class="mp-row">
    ${isHost()?btn("start","Começar","primary",n<MIN||n>MAX):`<span class="mp-note">${hostHere?"Aguardando o anfitrião começar…":"O anfitrião saiu."}</span>`}
    ${!hostHere&&!isHost()?btn("claim","Assumir como anfitrião"):""}
    ${btn("leave","Sair da sala")}
  </div>${msg()}</div>`;
}
function vChoose(){
  const target=targetOf(S.me), mine=target&&assignFor(target);
  const total=order().length, ready=order().filter(id=>assignFor(id)).length;
  let box;
  if(!target) box=`<p class="ch-msg">👀 Você está só assistindo esta rodada.</p>`;
  else if(mine) box=`<div class="ch-done"><div class="ch-big">🎁</div><p>Você escolheu <b class="ch-blue">${esc(mine.item)}</b><br><small>${esc(mine.theme)}</small><br>para <b class="ch-name">${esc(nameOf(target))}</b> 💜</p>
    <p class="ch-wait">⏳ Esperando os amigos… <b class="ch-blue">${ready}/${total}</b></p><div class="ch-bar"><span style="width:${Math.round(100*ready/Math.max(1,total))}%"></span></div></div>`;
  else{
    const opts=CATS.map(c=>`<optgroup label="${esc(c)}">${TEMAS.map((t,i)=>t[0]===c?`<option value="${i}" ${S.theme===String(i)?"selected":""}>${esc(t[1])}</option>`:"").join("")}</optgroup>`).join("");
    const t=S.theme!==""&&S.theme!=="mix"&&S.theme!=="livre"?TEMAS[+S.theme]:null;
    box=`<p class="ch-who">🤫 Shhh… escolha quem <b class="ch-name">${esc(nameOf(target))}</b> vai ser!</p>
    <label class="mp-label ch-label" for="qseTheme">🎨 Tema</label>
    <select id="qseTheme" class="qse-sel"><option value="mix" ${S.theme===""||S.theme==="mix"?"selected":""}>🎲 Misturar temas (sorteia tema e personagem)</option><option value="livre" ${S.theme==="livre"?"selected":""}>✏️ Escrever livremente</option>${opts}</select>
    ${t?`<label class="mp-label ch-label" for="qseItem">🧸 Personagem / item</label><select id="qseItem" class="qse-sel"><option value="rand">🎲 Sortear um deste tema</option>${t[2].map((x,i)=>`<option value="${i}" ${S.item===String(i)?"selected":""}>${esc(x)}</option>`).join("")}</select>`:""}
    ${S.theme==="livre"?`<label class="mp-label ch-label" for="qseFree">✏️ Quem vai ser</label><div class="mp-row"><input type="text" id="qseFree" maxlength="60" placeholder="Ex.: a tia do pavê"></div>`:""}
    <div class="mp-row">${btn("assign","💌 Confirmar escolha","primary ch-go")}</div>`;
  }
  return `<div class="mp-card wide qse-choose"><div class="ch-deco" aria-hidden="true">🌸 ⭐ 🧁 🎀 ✨</div><h2>✨ Escolha dos papéis ✨</h2>${box}
    <h3 class="ch-sub">💫 Quem escolhe para quem</h3>
    <ul class="mp-players ch-list">${order().map(id=>`<li><span><b class="ch-name">${esc(nameOf(id))}</b> <span aria-hidden="true">➜</span><span class="sr-only"> escolhe para </span> <b class="ch-blue">${esc(nameOf(targetOf(id)))}</b></span><span class="ch-st">${assignFor(targetOf(id))?"✅ pronto":"💭 pensando…"}</span></li>`).join("")}</ul>
    <div class="mp-row">${isHost()?btn("lobby","Voltar ao lobby"):""}${btn("leave","Sair da sala")}</div>${msg()}</div>`;
}
function vGame(){
  const o=order(), n=o.length, myIdx=Math.max(0,o.indexOf(S.me)), q=curQ(), c=cur(), ans=curAnswers(), fim=over();
  const seats=o.map((id,i)=>seatHTML(id,i,n,myIdx)).join("");
  const tl=timeLeft();
  const center=fim?`<div class="qse-center"><h3>Fim de jogo!</h3></div>`:`<div class="qse-center">
    <div class="qse-turn">Vez de <b>${esc(nameOf(c))}</b></div>
    ${timed()?`<div class="qse-timer${tl<=10000?" low":""}" id="qseTimer">${fmt(tl)}</div>`:`<div class="qse-timer free">♾️</div>`}
    ${q&&q.q?`<div class="qse-bubble">“${esc(q.q)}”</div>`:`<div class="qse-bubble dim">Aguardando a pergunta…</div>`}
    ${q&&q.q?`<div class="qse-votes">Sim ${ans.filter(a=>a.v==="sim").length} · Não ${ans.filter(a=>a.v==="nao").length} · Não sei ${ans.filter(a=>a.v==="talvez").length}</div>`:""}
    ${q&&q.guess?`<div class="qse-guess ${q.ok?"ok":"bad"}">${esc(nameOf(q.by))} chutou “${esc(q.guess)}” — ${q.ok?"acertou! 🎉":"errou!"}</div>`:""}
  </div>`;
  const medal=i=>["🥇","🥈","🥉"][i]||((i+1)+"º");
  const n2=Math.max(1,o.length), dl=doneList();
  const rank=`<aside class="panel qse-rank-live"><h3>🏆 Ranking</h3>
    ${dl.length?`<ol class="rank-list">${dl.map((d,i)=>`<li class="r${i}"><span class="medal">${medal(i)}</span><span class="rn"><b>${esc(nameOf(d.by))}</b><small>era ${esc((assignFor(d.by)||{}).item)} · ${Math.ceil((d.turnNo||1)/n2)}ª volta</small></span></li>`).join("")}</ol>`:`<p class="mp-note">Ninguém descobriu ainda. Quem acertar primeiro fica com o ouro!</p>`}
    ${o.filter(id=>!isDone(id)).length?`<p class="mp-note">${fim?"Não descobriu":"Ainda tentando"}:</p><div class="rank-wait">${o.filter(id=>!isDone(id)).map(id=>`<span>${id===c&&!fim?"🎤 ":""}${esc(nameOf(id))}</span>`).join("")}</div>`:""}
  </aside>`;
  let panel="";
  if(fim){
    const dl=doneList(), last=o.find(id=>!isDone(id));
    panel=`<div class="panel"><h3>Resultado</h3><ol class="qse-rank">${dl.map(d=>`<li><b>${esc(nameOf(d.by))}</b> — era <b>${esc((assignFor(d.by)||{}).item)}</b></li>`).join("")}
      ${last?`<li class="lost"><b>${esc(nameOf(last))}</b> não descobriu: era <b>${esc((assignFor(last)||{}).item)}</b></li>`:""}</ol>
      <div class="mp-row">${isHost()?btn("start","Nova partida","primary")+btn("lobby","Voltar ao lobby"):`<span class="mp-note">O anfitrião pode começar outra partida.</span>`}${btn("leave","Sair da sala")}</div></div>`;
  } else if(c===S.me){
    const asked=q&&q.q, guessed=q&&q.guess;
    panel=`<div class="panel turn-me"><h3>Sua vez!</h3>
      ${asked?`<p>Você perguntou: <b>“${esc(q.q)}”</b>. Veja as respostas na mesa.</p>`:`<p>Faça <b>uma</b> pergunta que se responde com sim ou não.</p>
      <div class="mp-row"><input type="text" id="qseQ" maxlength="140" placeholder="Ex.: Eu sou uma pessoa de verdade?">${btn("ask","Perguntar","primary")}</div>`}
      ${guessed?"":`<label class="mp-label" for="qseGuess">Já sabe quem você é?</label>
      <div class="mp-row"><input type="text" id="qseGuess" maxlength="60" placeholder="Seu chute">${btn("guess","Chutar","danger")}</div>`}
      <div class="mp-row">${btn("pass","Passar a vez")}</div>${msg()}</div>`;
  } else if(isDone(S.me)||o.includes(S.me)){
    const my=ans.find(a=>a.by===S.me);
    panel=`<div class="panel"><h3>Vez de ${esc(nameOf(c))}</h3>
      ${q&&q.q?(my?`<p>Você respondeu: <b>${my.v==="sim"?"Sim":my.v==="nao"?"Não":"Não sei"}</b>.</p>`:`<p>Responda olhando o papel na testa de ${esc(nameOf(c))}:</p>${(()=>{const ac=assignFor(c),d=ac&&INFO[ac.theme+"|"+ac.item];return d?`<p class="mp-note">ℹ️ ${esc(d)}</p>`:"";})()}
        <div class="mp-row">${btn("answer","👍 Sim","primary",false,'data-v="sim"')}${btn("answer","👎 Não","danger",false,'data-v="nao"')}${btn("answer","🤷 Não sei","",false,'data-v="talvez"')}</div>`)
        :`<p class="mp-note">Aguardando a pergunta de ${esc(nameOf(c))}…</p>`}
      ${msg()}</div>`;
  }
  return `<div class="mp-top"><span class="role">Quem Sou Eu</span><span class="mp-row" style="margin:0"><span class="pill">Sala <b>${esc(S.code)}</b></span><span class="pill">${timed()?"⏱️ "+fmt(((G().dur)||60)*1000)+" por vez":"♾️ Sem tempo"}</span>${btn("leave","Sair da sala")}</span></div>
    <div class="qse-layout"><div class="qse-table-wrap"><div class="qse-table"></div>${center}${seats}</div>${rank}</div>${panel}`;
}
function view(){
  if(S.state==="loading") return `<div class="mp-card"><p>Arrumando a mesa…</p></div>`;
  if(S.state==="off") return vOff();
  if(!S.code) return vHome();
  if(!S.loaded.game||!S.loaded.players) return `<div class="mp-card"><p>Entrando na sala…</p>${btn("forget","Voltar")}</div>`;
  if(!G()) return `<div class="mp-card"><p>Esta sala não existe mais.</p>${btn("forget","Voltar")}</div>`;
  if(!S.players[S.me]) return `<div class="mp-card"><p>Você não está mais nesta sala.</p>${btn("forget","Voltar")}</div>`;
  if(G().phase==="escolha") return vChoose();
  if(G().phase==="jogo") return vGame();
  return vLobby();
}
function render(){
  const keep={}; root.querySelectorAll("input").forEach(i=>{if(i.id)keep[i.id]=i.value;});
  const ae=document.activeElement, fid=ae&&root.contains(ae)?ae.id:null;
  root.innerHTML=view();
  for(const id in keep){const el=document.getElementById(id);if(el)el.value=keep[id];}
  if(fid){const el=document.getElementById(fid);if(el){el.focus();try{el.setSelectionRange(el.value.length,el.value.length)}catch(e){}}}
  hostDuties();
  if(G()&&G().phase==="jogo") maybeIntro();
}
/* anfitrião inicia o jogo quando todos escolheram */
function hostDuties(){
  if(!isHost()||!G()||S.busy) return;
  if(G().phase==="escolha"&&order().length&&order().every(id=>assignFor(id))&&S.phaseFor!==M()){
    S.phaseFor=M();
    S.db.doc("qse/"+S.code).update({phase:"jogo",turn:0,turnNo:1,turnStart:Date.now()+INTRO_MS}).catch(()=>{S.phaseFor=null;});
  }
}
root.addEventListener("click",e=>{
  const t=e.target.closest("[data-act]"); if(!t||t.disabled) return;
  const a=t.dataset.act;
  if(a==="kick") return A.kick(t.dataset.id);
  if(a==="dur") return A.dur(+t.dataset.d);
  if(a==="timed") return A.timed(t.dataset.v==="1");
  if(a==="answer") return A.answer(t.dataset.v);
  if(A[a]) A[a]();
});
root.addEventListener("change",e=>{
  if(e.target.id==="qseTheme") A.theme(e.target.value);
  if(e.target.id==="qseItem") A.item(e.target.value);
});
root.addEventListener("keydown",e=>{
  if(e.key!=="Enter") return;
  const id=e.target.id;
  if(id==="qseQ"){e.preventDefault();A.ask();} else if(id==="qseGuess"){e.preventDefault();A.guess();} else if(id==="qseCode"){e.preventDefault();A.join();}
});
/* relógio da vez: troca automática quando o tempo acaba */
setInterval(()=>{
  if(!S.code||!G()||G().phase!=="jogo"||over()||!timed()) return;
  const tl=timeLeft(), el=document.getElementById("qseTimer");
  if(el){el.textContent=fmt(tl);el.classList.toggle("low",tl<=10000);}
  if(tl<-1000&&(isHost()||cur()===S.me)&&S.advancedFor!==turnNo()&&!S.busy){ advance(null).catch(()=>{S.advancedFor=null;}); }
},500);

const st=document.createElement("style");
st.textContent=`
.qse-wrap{padding-top:1rem}
.qse-sel{font:inherit;width:100%;background:var(--surface2);color:var(--text);border:1px solid var(--line);border-radius:6px;padding:.5rem .6rem}
.qse-table-wrap{position:relative;width:100%;max-width:880px;margin:3.2rem auto 2.2rem;aspect-ratio:16/11}
@media (max-width:600px){.qse-table-wrap{aspect-ratio:1/1.15}}
.qse-table{position:absolute;left:18%;right:18%;top:22%;bottom:22%;border-radius:50%;background:radial-gradient(ellipse at 50% 40%,#5a2f1e,#2b140c 70%);border:6px solid #1a0b06;box-shadow:0 18px 40px rgba(0,0,0,.6),inset 0 0 40px rgba(0,0,0,.5)}
.qse-center{position:absolute;left:24%;right:24%;top:30%;bottom:30%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:.25rem;z-index:2}
.qse-turn{font-size:.95rem;color:#f2e6d8}
.qse-timer{font-family:"Nosifer","Creepster",fantasy;font-size:clamp(1.4rem,5vw,2.4rem);color:#f5b942;text-shadow:0 0 12px rgba(245,185,66,.5)}
.qse-timer.low{color:var(--flame);animation:flick 1s infinite}
.qse-bubble{background:#fff8e6;color:#2a1c12;border-radius:12px;padding:.35rem .7rem;font-size:clamp(.78rem,2.4vw,1rem);max-width:100%;overflow-wrap:anywhere}
.qse-bubble.dim{background:rgba(255,248,230,.2);color:#f2e6d8}
.qse-votes{font-size:.8rem;color:#f2e6d8}
.qse-guess{font-size:.85rem;font-weight:700;padding:.2rem .5rem;border-radius:8px}
.qse-guess.ok{background:rgba(127,196,157,.25);color:#b5f0cc}.qse-guess.bad{background:rgba(224,25,42,.25);color:#ffb3b8}
.seat{position:absolute;transform:translate(-50%,-50%);width:clamp(70px,15vw,120px);display:flex;flex-direction:column;align-items:center;z-index:3;transition:transform .3s}
.seat.active{transform:translate(-50%,-50%) scale(1.1)}
.seat.active .qse-boneco{filter:drop-shadow(0 0 12px #f5b942)}
.qse-boneco{width:100%;height:auto}
.seat-name{font-size:clamp(.7rem,2.2vw,.9rem);background:rgba(0,0,0,.6);padding:.1rem .45rem;border-radius:999px;white-space:nowrap;max-width:140%;overflow:hidden;text-overflow:ellipsis}
.seat.mine .seat-name{color:var(--clue)}
.postit{background:#ffe066;color:#2a1c12;border-radius:4px;padding:.25rem .35rem;width:130%;text-align:center;line-height:1.1;box-shadow:0 3px 8px rgba(0,0,0,.4);transform:rotate(-2deg);margin-bottom:-6px;z-index:2;font-size:clamp(.62rem,2vw,.85rem)}
.postit b{display:block;overflow-wrap:anywhere}
.postit small{display:block;opacity:.7;font-size:.75em}
.postit.me{background:#3a2f45;color:#fff;border:2px dashed var(--clue)}
.postit.me b{font-size:1.4em}
.postit.ok{background:#bdf0cf}
.postit.ok i{display:block;font-size:.75em;font-style:normal;color:#1d6b3e}
.postit.empty{background:#555;color:#ddd}
.turn-me{border-color:#f5b942;box-shadow:0 0 18px rgba(245,185,66,.3)}
.qse-rank{padding-left:1.4rem}.qse-rank li{margin:.3rem 0}.qse-rank .lost{color:var(--means)}`;
document.head.appendChild(st);
const fl=document.createElement("link");fl.rel="stylesheet";fl.href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&display=swap";document.head.appendChild(fl);
const th=document.createElement("style");
th.textContent=`
#tab-quemsoueu{--bg:#eef5ff;--surface:#ffffff;--surface2:#e6f0ff;--text:#0d2747;--muted:#52708f;--line:#bcd5f5;--flame:#1e6fe0;--flame-glow:rgba(30,111,224,.25);--clue:#1e6fe0;--purple:#3a8dff;--purple-glow:rgba(58,141,255,.25);--means:#e04848;--ok:#1f9d63;color-scheme:light;
  color:var(--text);background:linear-gradient(160deg,#ffffff 0%,#e3efff 55%,#cfe3ff 100%);border-radius:18px;padding:1.2rem;margin-top:1rem;box-shadow:0 10px 40px rgba(0,40,120,.25);font-family:"Fredoka",system-ui,sans-serif}
#tab-quemsoueu h1,#tab-quemsoueu h2,#tab-quemsoueu h3,#tab-quemsoueu .role{font-family:"Fredoka",system-ui,sans-serif;font-weight:700;letter-spacing:0;text-shadow:none;color:#1e6fe0}
#tab-quemsoueu .mp-card,#tab-quemsoueu .panel{background:#fff;border:1px solid var(--line);box-shadow:0 6px 20px rgba(30,111,224,.12)}
#tab-quemsoueu .mp-code{font-family:"Fredoka",system-ui,sans-serif;font-weight:700;color:#1e6fe0;text-shadow:none;letter-spacing:.25em}
#tab-quemsoueu button{background:#fff;color:#1e6fe0;border:2px solid #bcd5f5;border-radius:10px;font-weight:600}
#tab-quemsoueu button:hover:not(:disabled){border-color:#1e6fe0}
#tab-quemsoueu button.primary{background:linear-gradient(180deg,#3a8dff,#1e6fe0);color:#fff;border-color:#1e6fe0;box-shadow:0 4px 12px rgba(30,111,224,.35)}
#tab-quemsoueu button.danger{background:linear-gradient(180deg,#ff7a7a,#e04848);color:#fff;border-color:#e04848;box-shadow:0 4px 12px rgba(224,72,72,.3)}
#tab-quemsoueu .seg{display:inline-flex;gap:.3rem}
#tab-quemsoueu .seg button.on{background:#1e6fe0;color:#fff;border-color:#1e6fe0}
#tab-quemsoueu .pill{background:#e6f0ff;border-color:#bcd5f5;color:#0d2747}
#tab-quemsoueu .mp-players li{background:#eef5ff}
#tab-quemsoueu input[type=text],#tab-quemsoueu .qse-sel{background:#f6faff;color:#0d2747;border:2px solid #bcd5f5}
#tab-quemsoueu .mp-rules summary{color:#1e6fe0}
.qse-layout{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:1rem;align-items:start}
@media (max-width:900px){.qse-layout{grid-template-columns:1fr}}
#tab-quemsoueu .qse-table{background:radial-gradient(ellipse at 50% 35%,#4da3ff,#1e6fe0 55%,#164fa8);border:7px solid #ffffff;box-shadow:0 18px 40px rgba(20,70,160,.35),inset 0 0 30px rgba(0,0,0,.18)}
#tab-quemsoueu .qse-turn,#tab-quemsoueu .qse-votes{color:#fff}
#tab-quemsoueu .qse-timer{color:#fff;font-family:"Fredoka",system-ui,sans-serif;font-weight:700;text-shadow:0 2px 8px rgba(0,0,0,.25)}
#tab-quemsoueu .qse-timer.low{color:#ffe14d}
#tab-quemsoueu .qse-timer.free{font-size:2rem}
#tab-quemsoueu .qse-bubble{background:#fff;color:#0d2747;box-shadow:0 4px 12px rgba(0,0,0,.15)}
#tab-quemsoueu .qse-bubble.dim{background:rgba(255,255,255,.25);color:#fff}
#tab-quemsoueu .qse-guess.ok{background:#d9f7e8;color:#147a4a}#tab-quemsoueu .qse-guess.bad{background:#ffe1e1;color:#b62b2b}
#tab-quemsoueu .seat-name{background:#fff;color:#1e6fe0;font-weight:600;box-shadow:0 2px 6px rgba(0,0,0,.15)}
#tab-quemsoueu .seat.mine .seat-name{background:#1e6fe0;color:#fff}
#tab-quemsoueu .seat.active .qse-boneco{filter:drop-shadow(0 0 12px #ffd23f)}
#tab-quemsoueu .postit{background:var(--pc,#fff3a3)}
#tab-quemsoueu .postit.me{background:#1e6fe0;color:#fff;border:2px dashed #fff}
#tab-quemsoueu .postit.ok{background:#c9f2dc}
#tab-quemsoueu .turn-me{border:2px solid #1e6fe0;box-shadow:0 0 0 4px rgba(30,111,224,.15)}
.qse-rank-live h3{margin-bottom:.4rem}
.rank-list{list-style:none;margin:0;padding:0;display:grid;gap:.4rem}
.rank-list li{display:flex;gap:.5rem;align-items:center;background:#f2f7ff;border-radius:10px;padding:.4rem .55rem;animation:mIn .5s ease both}
.rank-list li.r0{background:linear-gradient(90deg,#fff4c2,#fff);border:1px solid #f5c542}
.rank-list li.r1{background:linear-gradient(90deg,#eef1f6,#fff);border:1px solid #c5ccd8}
.rank-list li.r2{background:linear-gradient(90deg,#ffe6d1,#fff);border:1px solid #e3a77a}
.rank-list .medal{font-size:1.4rem;min-width:1.8rem;text-align:center;font-weight:700;color:#1e6fe0}
.rank-list .rn{display:flex;flex-direction:column;line-height:1.2}
.rank-list small{color:#52708f}
.rank-wait{display:flex;flex-wrap:wrap;gap:.3rem}
.rank-wait span{background:#e6f0ff;color:#0d2747;border-radius:999px;padding:.15rem .6rem;font-size:.9rem}
@keyframes mIn{from{opacity:0}to{opacity:1}}`;
document.head.appendChild(th);
/* página inteira em azul, branco, amarelo e magenta quando a aba Quem Sou Eu está aberta */
const pg=document.createElement("style");
pg.textContent=`
body.qse-on{--bg:#f3f8ff;--surface:#ffffff;--surface2:#e6f0ff;--text:#0d2747;--muted:#52708f;--line:#bcd5f5;--flame:#e0218a;--flame-glow:rgba(224,33,138,.3);color-scheme:light;
  background-color:#f3f8ff;
  background-image:linear-gradient(160deg,#e3efff 0%,#ffffff 45%,#fff6d6 75%,#ffe3f4 100%);
  background-attachment:fixed}
body.qse-on #fx{display:none}
.qse-doodle{display:none}
body.qse-on .qse-doodle{display:block;position:fixed;left:0;right:0;bottom:0;z-index:0;pointer-events:none;text-align:center;opacity:.55}
.qse-doodle svg{width:min(520px,90vw);height:auto}
.dd-f{animation:qiBob 1.3s ease-in-out infinite}.dd-b{animation-delay:.3s}.dd-c{animation-delay:.6s}
.dd-arm{animation:qiPoint .6s ease-in-out infinite alternate}
@media (prefers-reduced-motion: reduce){.dd-f,.dd-arm{animation:none}}
body.qse-on::before{background:#f3f8ff}
body.qse-on .tabs a{font-family:"Fredoka",system-ui,sans-serif;font-weight:700;font-size:1.15rem;letter-spacing:0;color:#1e6fe0;background:#fff;border:2px solid #bcd5f5;box-shadow:0 3px 10px rgba(30,111,224,.12)}
body.qse-on .tabs a:hover{border-color:#e0218a;color:#e0218a}
body.qse-on .tabs a[aria-current="page"]{color:#fff;border-color:transparent;background:linear-gradient(90deg,#1e6fe0,#e0218a);box-shadow:0 4px 14px rgba(224,33,138,.35)}
#tab-quemsoueu{background:rgba(255,255,255,.75);backdrop-filter:blur(6px);border:3px solid transparent;
  background-clip:padding-box;position:relative}
#tab-quemsoueu::before{content:"";position:absolute;inset:-3px;border-radius:20px;padding:3px;background:linear-gradient(90deg,#1e6fe0,#ffd23f,#e0218a);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
#tab-quemsoueu .mp-card{margin:0 auto;border-top:6px solid #ffd23f}
#tab-quemsoueu .mp-card:nth-child(odd){border-top-color:#e0218a}
#tab-quemsoueu h2{background:linear-gradient(90deg,#1e6fe0,#e0218a);-webkit-background-clip:text;background-clip:text;color:transparent}
#tab-quemsoueu .mp-code{color:#e0218a}
#tab-quemsoueu button:not(.primary):not(.danger):not(.on){border-color:#ffd23f;background:#fffbea;color:#b05c00}
#tab-quemsoueu button:not(.primary):not(.danger):not(.on):hover:not(:disabled){border-color:#e0218a;color:#e0218a}
#tab-quemsoueu button.danger{background:linear-gradient(180deg,#ff4fb0,#e0218a);border-color:#e0218a;box-shadow:0 4px 12px rgba(224,33,138,.35)}
#tab-quemsoueu .seg button.on{background:linear-gradient(90deg,#1e6fe0,#e0218a);border-color:transparent}
#tab-quemsoueu .pill{background:#fff6d6;border-color:#ffd23f;color:#7a4a00}
#tab-quemsoueu .mp-players li:nth-child(3n+1){border-left:5px solid #1e6fe0}
#tab-quemsoueu .mp-players li:nth-child(3n+2){border-left:5px solid #ffd23f}
#tab-quemsoueu .mp-players li:nth-child(3n){border-left:5px solid #e0218a}
#tab-quemsoueu .qse-table{border-color:#ffd23f;box-shadow:0 0 0 6px #e0218a,0 18px 40px rgba(20,70,160,.35),inset 0 0 30px rgba(0,0,0,.18)}
#tab-quemsoueu .qse-timer.low{color:#ffd23f}
#tab-quemsoueu .turn-me{border:2px solid #e0218a;box-shadow:0 0 0 4px rgba(224,33,138,.15)}
#tab-quemsoueu .postit.me{background:linear-gradient(135deg,#1e6fe0,#e0218a)}
#tab-quemsoueu .seat.mine .seat-name{background:#e0218a}
#tab-quemsoueu .qse-rank-live{border-top:6px solid #ffd23f}
#tab-quemsoueu .rank-list .medal{color:#e0218a}
#tab-quemsoueu .rank-wait span{background:#ffe3f4;color:#9c1360}
/* tela de escolha: branca, roxa e azul, fofinha */
#tab-quemsoueu .qse-choose{background:#fff;border:3px solid #e9dcff;border-top:6px solid #9b5de5!important;border-radius:24px;box-shadow:0 10px 30px rgba(123,63,228,.15);color:#5b2a9e;position:relative;text-align:center}
#tab-quemsoueu .qse-choose h2{background:none;-webkit-background-clip:initial;background-clip:initial;color:#7b3fe4;font-size:clamp(1.7rem,6vw,2.3rem)}
#tab-quemsoueu .ch-deco{font-size:1.4rem;letter-spacing:.5rem;margin-bottom:.2rem;animation:chFloat 3s ease-in-out infinite}
@keyframes chFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
#tab-quemsoueu .ch-who{font-size:1.15rem;color:#5b2a9e;margin:.4rem 0 1rem}
#tab-quemsoueu .ch-name{color:#7b3fe4}
#tab-quemsoueu .ch-blue{color:#1e6fe0}
#tab-quemsoueu .ch-label{color:#7b3fe4;font-weight:600;font-size:1rem;text-align:left;margin-top:1rem}
#tab-quemsoueu .qse-choose .qse-sel,#tab-quemsoueu .qse-choose input[type=text]{background:#faf7ff;border:2px solid #d9c6ff;border-radius:16px;color:#5b2a9e;padding:.7rem .9rem;font-size:1rem}
#tab-quemsoueu .qse-choose .qse-sel:focus,#tab-quemsoueu .qse-choose input[type=text]:focus{outline:3px solid #b9e0ff;border-color:#1e6fe0}
#tab-quemsoueu .qse-choose option{color:#5b2a9e}
#tab-quemsoueu .qse-choose optgroup{color:#1e6fe0}
#tab-quemsoueu .qse-choose .mp-row{justify-content:center}
#tab-quemsoueu .qse-choose button.ch-go{background:linear-gradient(180deg,#a66cff,#7b3fe4);border-color:#7b3fe4;border-radius:999px;padding:.75rem 1.6rem;font-size:1.05rem;box-shadow:0 6px 16px rgba(123,63,228,.35)}
#tab-quemsoueu .qse-choose button:not(.primary):not(.danger){background:#fff;border:2px solid #d9c6ff;color:#7b3fe4;border-radius:999px}
#tab-quemsoueu .ch-sub{color:#1e6fe0;font-size:1.1rem;margin-top:1.4rem}
#tab-quemsoueu .ch-list li{background:#f6f0ff;border:2px dashed #e0d0ff;border-left:2px dashed #e0d0ff!important;border-radius:16px;text-align:left}
#tab-quemsoueu .ch-st{font-size:.9rem;color:#1e6fe0;white-space:nowrap}
#tab-quemsoueu .ch-done{background:#faf7ff;border:2px dashed #d9c6ff;border-radius:20px;padding:1rem}
#tab-quemsoueu .ch-big{font-size:2.6rem;animation:chFloat 2.4s ease-in-out infinite}
#tab-quemsoueu .ch-done small{color:#8a6bc4}
#tab-quemsoueu .ch-wait{color:#5b2a9e;margin:.6rem 0 .4rem}
#tab-quemsoueu .ch-bar{height:12px;background:#efe6ff;border-radius:999px;overflow:hidden}
#tab-quemsoueu .ch-bar span{display:block;height:100%;background:linear-gradient(90deg,#1e6fe0,#9b5de5);border-radius:999px;transition:width .4s}
#tab-quemsoueu .ch-msg{color:#5b2a9e;font-size:1.1rem}
#tab-quemsoueu .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (prefers-reduced-motion: reduce){#tab-quemsoueu .ch-deco,#tab-quemsoueu .ch-big{animation:none}}`;
document.head.appendChild(pg);
/* ---------- animação de abertura: bonequinhos de caderno ---------- */
function maybeIntro(){
  const key="qse-intro-"+S.code+"-m"+M();
  if(ls.get(key)) return; ls.set(key,"1");
  if(!G().turnStart||Date.now()-G().turnStart>30000) return;
  playIntro();
}
function playIntro(){
  if(document.getElementById("qseIntro")) return;
  const reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  const o=document.createElement("div"); o.id="qseIntro"; o.className="qi"+(reduce?" calm":"");
  o.setAttribute("role","dialog"); o.setAttribute("aria-label","Abertura do Quem Sou Eu");
  const lines=Array.from({length:11},(_,i)=>`<line x1="0" y1="${40+i*28}" x2="600" y2="${40+i*28}" stroke="#b9d6f7" stroke-width="1.5"/>`).join("");
  const fig=(x,cls,body)=>`<g class="qi-fig ${cls}" style="transform-origin:${x}px 270px">
      <circle cx="${x}" cy="118" r="24" fill="#fff" stroke="#1b2a4a" stroke-width="4"/>
      <circle cx="${x-8}" cy="114" r="2.8" fill="#1b2a4a"/><circle cx="${x+8}" cy="114" r="2.8" fill="#1b2a4a"/>
      <line x1="${x}" y1="142" x2="${x}" y2="212" stroke="#1b2a4a" stroke-width="4" stroke-linecap="round"/>
      <path d="M${x} 212 L${x-22} 266 M${x} 212 L${x+22} 266" stroke="#1b2a4a" stroke-width="4" stroke-linecap="round" fill="none"/>${body}</g>`;
  o.innerHTML=`<div class="qi-paper">
  <svg viewBox="0 0 600 330" class="qi-svg" aria-hidden="true">
    <rect width="600" height="330" fill="#fffef8"/>${lines}
    <line x1="48" y1="0" x2="48" y2="330" stroke="#ff8fb8" stroke-width="2"/>
    ${fig(140,"qi-a",`<path d="M128 126 Q140 136 152 126" stroke="#1b2a4a" stroke-width="3" fill="none" stroke-linecap="round"/>
      <line x1="140" y1="165" x2="112" y2="200" stroke="#1b2a4a" stroke-width="4" stroke-linecap="round"/>
      <g class="qi-arm-a" style="transform-origin:140px 165px"><line x1="140" y1="165" x2="190" y2="150" stroke="#1b2a4a" stroke-width="4" stroke-linecap="round"/></g>`)}
    ${fig(300,"qi-b",`<rect x="282" y="78" width="36" height="22" rx="2" fill="#ffd23f" stroke="#c99a00" stroke-width="2" transform="rotate(-6 300 89)"/>
      <text x="300" y="96" text-anchor="middle" font-size="18" font-weight="700" fill="#1b2a4a" font-family="Fredoka,system-ui,sans-serif">?</text>
      <ellipse cx="300" cy="130" rx="5" ry="6" fill="#1b2a4a"/>
      <g class="qi-arms-b"><path d="M300 165 L268 140 L262 120 M300 165 L332 140 L338 120" stroke="#1b2a4a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`)}
    ${fig(460,"qi-c",`<path d="M448 126 Q460 134 472 126" stroke="#1b2a4a" stroke-width="3" fill="none" stroke-linecap="round"/>
      <line x1="460" y1="165" x2="490" y2="200" stroke="#1b2a4a" stroke-width="4" stroke-linecap="round"/>
      <g class="qi-arm-c" style="transform-origin:460px 165px"><line x1="460" y1="165" x2="412" y2="140" stroke="#1b2a4a" stroke-width="4" stroke-linecap="round"/></g>`)}
    <g class="qi-q q1"><text x="330" y="70" font-size="26" fill="#e0218a" font-family="Fredoka,system-ui,sans-serif" font-weight="700">?</text></g>
    <g class="qi-q q2"><text x="262" y="64" font-size="20" fill="#1e6fe0" font-family="Fredoka,system-ui,sans-serif" font-weight="700">?</text></g>
    <g class="qi-q q3"><text x="312" y="52" font-size="16" fill="#e0a800" font-family="Fredoka,system-ui,sans-serif" font-weight="700">?</text></g>
    <g class="qi-bub b1"><rect x="206" y="8" width="188" height="40" rx="18" fill="#fff" stroke="#1e6fe0" stroke-width="3"/><path d="M290 47 L300 62 L306 47" fill="#fff" stroke="#1e6fe0" stroke-width="3"/><text x="300" y="34" text-anchor="middle" font-size="17" fill="#1b2a4a" font-family="Fredoka,system-ui,sans-serif">Eu sou o quê?? 🤔</text></g>
    <g class="qi-bub b2"><rect x="50" y="40" width="150" height="40" rx="18" fill="#fff" stroke="#e0218a" stroke-width="3"/><path d="M120 79 L132 94 L134 79" fill="#fff" stroke="#e0218a" stroke-width="3"/><text x="125" y="66" text-anchor="middle" font-size="17" font-weight="700" fill="#e0218a" font-family="Fredoka,system-ui,sans-serif">Tem na água! 🌊</text></g>
    <g class="qi-bub b3"><rect x="392" y="40" width="186" height="40" rx="18" fill="#fff" stroke="#e0a800" stroke-width="3"/><path d="M455 79 L462 94 L470 79" fill="#fff" stroke="#e0a800" stroke-width="3"/><text x="485" y="66" text-anchor="middle" font-size="17" fill="#1b2a4a" font-family="Fredoka,system-ui,sans-serif">É enorme e esguicha!</text></g>
    <g class="qi-bub b4"><rect x="216" y="8" width="168" height="40" rx="18" fill="#fff" stroke="#1e6fe0" stroke-width="3"/><path d="M290 47 L300 62 L306 47" fill="#fff" stroke="#1e6fe0" stroke-width="3"/><text x="300" y="34" text-anchor="middle" font-size="17" fill="#1b2a4a" font-family="Fredoka,system-ui,sans-serif">Um barco?! 🚤</text></g>
    <g class="qi-bub b5"><rect x="50" y="40" width="150" height="40" rx="18" fill="#fff" stroke="#e0218a" stroke-width="3"/><path d="M120 79 L132 94 L134 79" fill="#fff" stroke="#e0218a" stroke-width="3"/><text x="125" y="66" text-anchor="middle" font-size="17" font-weight="700" fill="#e0218a" font-family="Fredoka,system-ui,sans-serif">Nããão! 🤦</text></g>
  </svg></div>
  <h2 class="qi-title">Quem Sou Eu?</h2>
  <p class="qi-sub">Uma pergunta de sim ou não por vez. Toque para começar!</p>`;
  document.body.appendChild(o);
  const close=()=>{o.classList.add("out");setTimeout(()=>o.remove(),450);};
  o.addEventListener("click",close); setTimeout(close,reduce?3500:8000);
}
const qiCss=document.createElement("style");
qiCss.textContent=`
.qi{position:fixed;inset:0;z-index:70;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;padding:1rem;cursor:pointer;
  background:linear-gradient(160deg,#e3efff,#ffffff 50%,#fff6d6 80%,#ffe3f4);animation:qiIn .4s ease both;font-family:"Fredoka",system-ui,sans-serif}
.qi.out{animation:qiOut .45s ease both}
.qi-paper{width:min(640px,96vw);border-radius:14px;overflow:hidden;box-shadow:0 14px 40px rgba(30,60,140,.3),0 0 0 6px #fff,0 0 0 9px #ffd23f;transform:rotate(-1deg)}
.qi-svg{display:block;width:100%;height:auto}
.qi-title{margin:.6rem 0 0;font-size:clamp(2.2rem,8vw,3.6rem);font-weight:700;background:linear-gradient(90deg,#1e6fe0,#e0218a);-webkit-background-clip:text;background-clip:text;color:transparent;animation:qiPop .6s 6.2s both,qiWig 1.2s 6.8s ease-in-out infinite}
.qi-sub{margin:0;color:#1b2a4a;font-size:1.05rem;animation:qiPop .5s 6.6s both}
.qi-fig{animation:qiBob 1.1s ease-in-out infinite}
.qi-b{animation-delay:.2s}.qi-c{animation-delay:.4s}
.qi-arm-a{animation:qiPoint .5s ease-in-out infinite alternate}
.qi-arm-c{animation:qiPoint .45s .2s ease-in-out infinite alternate}
.qi-arms-b{animation:qiShrug .7s ease-in-out infinite alternate}
.qi-q text{animation:qiFloat 1.8s ease-in-out infinite}
.qi-q.q2 text{animation-delay:.5s}.qi-q.q3 text{animation-delay:1s}
.qi-bub{opacity:0;transform-box:fill-box;transform-origin:50% 100%}
.qi-bub.b1{animation:qiBub 1.5s .4s both}
.qi-bub.b2{animation:qiBub 1.4s 1.7s both}
.qi-bub.b3{animation:qiBub 1.4s 2.9s both}
.qi-bub.b4{animation:qiBub 1.3s 4.2s both}
.qi-bub.b5{animation:qiBub 1.3s 5.2s both}
@keyframes qiIn{from{opacity:0}to{opacity:1}}
@keyframes qiOut{to{opacity:0}}
@keyframes qiBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes qiPoint{from{transform:rotate(-8deg)}to{transform:rotate(12deg)}}
@keyframes qiShrug{from{transform:translateY(0)}to{transform:translateY(-8px)}}
@keyframes qiFloat{0%,100%{transform:translateY(0);opacity:.4}50%{transform:translateY(-10px);opacity:1}}
@keyframes qiBub{0%{opacity:0;transform:scale(.3)}15%{opacity:1;transform:scale(1.08)}22%,85%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.9)}}
@keyframes qiPop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}
@keyframes qiWig{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
.qi.calm *{animation:none!important}.qi.calm .qi-bub.b2,.qi.calm .qi-bub.b3{opacity:1}`;
document.head.appendChild(qiCss);
const doodle=document.createElement("div"); doodle.className="qse-doodle"; doodle.setAttribute("aria-hidden","true");
(function(){
  const f=(x,extra,cls)=>`<g class="dd-f ${cls}" style="transform-origin:${x}px 200px"><circle cx="${x}" cy="70" r="18" fill="#fff" stroke="#1b2a4a" stroke-width="3.5"/>
    <circle cx="${x-6}" cy="67" r="2.2" fill="#1b2a4a"/><circle cx="${x+6}" cy="67" r="2.2" fill="#1b2a4a"/>
    <line x1="${x}" y1="88" x2="${x}" y2="145" stroke="#1b2a4a" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M${x} 145 L${x-18} 190 M${x} 145 L${x+18} 190" stroke="#1b2a4a" stroke-width="3.5" stroke-linecap="round" fill="none"/>${extra}</g>`;
  const b=(x,y,w,c,t)=>`<g><rect x="${x}" y="${y}" width="${w}" height="30" rx="14" fill="#fff" stroke="${c}" stroke-width="2.5"/><text x="${x+w/2}" y="${y+20}" text-anchor="middle" font-size="13" fill="#1b2a4a" font-family="Fredoka,system-ui,sans-serif">${t}</text></g>`;
  doodle.innerHTML=`<svg viewBox="0 0 420 210" class="dd-l">
    ${f(70,`<path d="M62 76 Q70 82 78 76" stroke="#1b2a4a" stroke-width="2.5" fill="none" stroke-linecap="round"/><g class="dd-arm" style="transform-origin:70px 105px"><line x1="70" y1="105" x2="112" y2="92" stroke="#1b2a4a" stroke-width="3.5" stroke-linecap="round"/></g><line x1="70" y1="105" x2="48" y2="130" stroke="#1b2a4a" stroke-width="3.5" stroke-linecap="round"/>`,"")}
    ${f(200,`<rect x="186" y="36" width="28" height="16" rx="2" fill="#ffd23f" stroke="#c99a00" stroke-width="1.5"/><text x="200" y="49" text-anchor="middle" font-size="13" font-weight="700" fill="#1b2a4a">?</text><ellipse cx="200" cy="79" rx="4" ry="5" fill="#1b2a4a"/><path d="M200 105 L176 86 L172 70 M200 105 L224 86 L228 70" stroke="#1b2a4a" stroke-width="3.5" stroke-linecap="round" fill="none"/>`,"dd-b")}
    ${f(330,`<path d="M322 76 Q330 82 338 76" stroke="#1b2a4a" stroke-width="2.5" fill="none" stroke-linecap="round"/><g class="dd-arm" style="transform-origin:330px 105px"><line x1="330" y1="105" x2="288" y2="92" stroke="#1b2a4a" stroke-width="3.5" stroke-linecap="round"/></g><line x1="330" y1="105" x2="352" y2="130" stroke="#1b2a4a" stroke-width="3.5" stroke-linecap="round"/>`,"dd-c")}
    ${b(10,4,120,"#e0218a","Tem na água! 🌊")}${b(146,0,108,"#1e6fe0","Hã?? 🤔")}${b(272,4,140,"#e0a800","É bem grande! 🐋")}
  </svg>`;
  document.body.appendChild(doodle);
})();
function paintPage(){document.body.classList.toggle("qse-on",location.hash==="#quemsoueu");}
window.addEventListener("hashchange",paintPage); paintPage();
init();
})();
