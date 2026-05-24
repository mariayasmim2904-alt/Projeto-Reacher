const characters = [
    {
        name: "Jack Reacher",
        image: "./jack-reacher.jpeg",
        face: "./jack-reacher.jpeg",
        height: "1.91m",
        weight: "113kg",
        eyeColor: "Azuis",
        birthDate: "29 de Outubro de 1960",
        occupation: "Ex-policial militar",
        personality: "Inteligente, estratégico e solitário",
        relationship: "Nenhum",
        description: "Ex-policial militar extremamente inteligente e estratégico."
    },

    {
        name: "Roscoe Conklin",
        image: "./roscoe-conklin.jpeg",
        face: "./roscoe-conklin.jpeg",
        height:"1.65m",
        eyeColor:"Azul",
        occupation: "Policial de Margrave",
        personality: "Corajosa e determinada",
        relationship: "Aliada e interesse amoroso de Reacher",
        description: "Policial corajosa e determinada."
    },
        
    {
        name: "Oscar Finlay",
        image: "./oscar-finlay.jpeg",
        face: "./oscar-finlay.jpeg",
        height:"1.72m",
        eyeColor:"Castanho",
        occupation: "Detetive",
        personality: "Inteligente e reservado",
        relationship: "Aliado de Reacher",
        description: "Detetive inteligente e dedicado."
    },

    {
        name: "KJ Kliner",
        image: "./kj-kliner.jpeg",
        face: "./kj-kliner.jpeg",
        height: "1.82m",
        eyeColor: "Castanho",
        occupation: "Empresário criminoso",
        personality: "violento e manipulador",
        relationship: "Filho do Sr Kliner",
        description: "Antagonista principal da primeira temporada."
    },

    {
        name: "Joe Reacher",
        image: "./joe-reacher.jpeg",
        face: "./joe-reacher.jpeg",
        height:"1.85m",
        eyeColor:"Azul",
        occupation: "Agente do governo",
        personality: "Inteligente e estrátegico",
        relationship: "Irmão mais velho de Jack",
    },

    {
        name: "Jasper",
        image: "./jasper.jpeg",
        face: "./jasper.jpeg",
        eyeColor:"Castanho",
        occupation: "Policial local",
        personality: "Nervoso e inseguro",
        relationship: "Trabalha com Finlay e Roscoe",
    },

    {
        name: "Picard",
        image: "./picard.jpeg",
        face: "./picard.jpeg",
        eyeColor:"Castanho",
        occupation: "Detetive de Nova York",
        personality: "Misterioso e manipulador",
        relationship: "Ligado ao esquema criminoso",
    },

    {
        name: "Chapman Duke",
        image: "./chapman-duke.jpeg",
        face: "./chapman-duke.jpeg",
        occupation: "Morador local / envolvido em investigação",
        personality: "Discreto e desconfiado",
        relationship: "Personagem secundário ligado ao caso"
    },

    {
        name: "Charlie Hubble",
        image: "./charlie-hubble.jpeg",
        face: "./charlie-hubble.jpeg",
        occupation: "Civil envolvido em investigação de corrupção",
        personality: "Nervoso e facilmente pressionado",
        relationship: "Ligado diretamente ao caso central da temporada"
    },

    {
        name: "Chef Morrison",
        image: "./chef-morrison.jpeg",
        face: "./chef-morrison.jpeg",
        occupation: "Chef de policia",
        personality: "Reservado e observador",
        relationship: "Ligaddo diretamnte ao caso central da temporada"
    },  

    {
        name: "Hubble",
        image: "./hubble.jpeg",
        face: "./hubble.jpeg",
        occupation: "Executivo financeiro/empresário",
        personality: "Ambicioso, assustado e intável sob pressão",
        relationship: "Figura central em esquema de corrupção"
    },

    {
        name: "Hortense Fields",
        image: "./hortense-fields.jpeg",
        face: "./hortense-fields.jpeg",
        occupation: "Civil/testemunha",
        personality: "Cautelosa e colaborativa",
        relationship: "Testemunha do caso investigado"
    },

    {
        name: "Molly Beth",
        image: "./molly-beth.jpeg",
        face: "./molly-beth.jpeg",
        occupation: "Civil",
        personality: "Calma e emocional",
        relationship: "Personagem secundário da investigação"
    },

    {
        name: "Russo",
        image: "./russo.jpeg",
        face: "./russo.jpeg",
        occupation: "Policial/agente de campo",
        personality: "Direto e agressivo",
        relationship: "Trabalha em investigações paraalelas"
    },

    {
        name: "Senator Lavoy",
        image: "./senator-lavoy.jpeg",
        face: "./senator-lavoy.jpeg",
        occupation: "Senador (político)",
        personality: "Influente e estrtégico",
        relationship: "Ligado a corrupção polític da trama"
    },

    {
        name: "Spivey",
        image: "./spivey.jpeg",
        face: "./spivey.jpeg",
        occupation: "Agente de segurança", 
        personality: "Obediente e agressivo",
        relationship: "Ligado ao sistema de corrupção"
    }, 

    {
        name: "Sr Kliner",
        image: "./sr-kliner.jpeg",
        face: ".sr-kliner.jpeg",
        occupation: "Empresário criminoso",
        personality: "Frio, controlador e poderoso",
        relationship: "Pai de KJ Kliner"
    },

    {
        name: "Steve Elliot",
        image: "./steven-elliot.jpeg",
        face: "./steven-elliot.jpeg",
        occupation: "Investigador / agente",
        personality: "Metódico e profissional",
        relationship: "Envolvido em investigações secundárias"
        
    },

    {
        name: "Stevenson",
        image: "./stevenson.jpeg",
        face: "./stevenson.jpeg",
        occupation: "Militar / agente de segurança",
        personality: "Rígido e disciplinado",
        relationship: "Parte de operações de segurança"
    },

    {
        name: "Teale",
        image: "./teale.jpeg",
        face: "./teale.jpeg",
        occupation: "Investigador / agente governamental",
        personality: "Frio e obediente ao sistema",
        relationship: "Parte da estrutura investigativa oficial"
    },

    {
        name: "Tony Swan",
        image: "./tony-swan.jpeg",
        face: "./tony-swan.jpeg",
        occupation: "Ex-militar / investigador",
        personality: "Leal e experiente",
        relationship: "Ligado ao passado militar da equipe"
    },


    {
        name: "Frances Neagley",
        image: "./frances-neagley.jpeg",
        face: "./frances-neagley.jpeg",
        occupation: "Ex-militar / Investigadora",
        personality: "Leal, fria e altamente eficiente",
        relationship: "Aliada de Reacher",
        description: "Parceira leal de Reacher e especialista em combate."
    },

    {
        name: "Karla Dixon",
        image: "./karla-dixon.jpeg",
        face: "./karla-dixon.jpeg",
        height:"1.70m",
        eyeColor:"Azul",
        occupation: "Especialista financeira",
        personality: "Inteligente e confiante",
        relationship: "Ex-colega militar de Reacher",
    },

    {
        name: "David O'Donnell",
        image: "./david-odonnell.jpeg",
        face: "./david-odonnell.jpeg",
        height:"1.80m",
        eyeColor:"Castanho",
        occupation: "Ex-investigador militar",
        personality: "Engraçado e impulsivo",
        relationship: "Amigo de Reacher",
        description: "Ex-militar habilidoso e parceiro fiel."
    },

    {
        name: "Shane Langston",
        image: "./shane-langston.jpeg",
        face: "./shane-langston.jpeg",
        height:"1.82m",
        eyeColor:"Azul",
        occupation: "Segurança privada corrupta",
        personality: "Cruel e arrogante",
        relationship: "Principal vilão da temporada",
    },

    {
        name: "A.M",
        image: "./a-m.jpeg",
        face: "./a-m.jpeg",
        eyeColor:"Castanho",
        occupation: "Mercenário internacional",
        personality: "Frio e calculista",
    },

    {
        name: "Calvin Franz",
        image: "./calvin-franz.jpeg",
        face: "./calvin-franz.jpeg",
        occupation: "Ex-militar da 110 unidade",
        personality: "Leal e confiável",
        relationship: "Antigo parceiro de Reacher",
    },

    {
        name: "Susan Duffy",
        image: "./susan-duffy.jpeg",
        face: "./susn-duffy.jpeg",
        height:"1.70m",
        eyeColor:"Azul",
        occupation: "Agente federal",
        personality: "Inteligente e determinada",
    },

    {
        name: "Paulie",
        image: "./paulie.jpeg",
        face: "./paulie.jpeg",
        height:"2.18m",
        eyeColor:"Azul",
        occupation: "Guarda-costas",
        personality: "Brutal e intimidador",
    },

    {
        name: "Zachary Beck",
        image: "./zachary-beck.jpeg",
        face: "./zachary-beck.jpeg",
        height:"1.88m",
        eyeColor:"Castanho",
        occupation: "Empresário",
        personality: "Frio e manipulador",
        relationship: "Pai de Richard Beck",
    },

    {
        name: "Richard Beck",
        image: "./richard-beck.jpeg",
        face: "./richard-beck.jpeg",
        eyeColor:"Castanho",
        occupation: "Estudante",
        personality: "Tímido e inteligente",
        relationship: "Filho de Zachary Beck",
    },

    {
        name: "Xavier Quinn",
        image: "./xavier-quinn.jpeg",
        face: "./xavier-quinn.jpeg",
        height:"1.78m",
        eyeColor:"Castanho",
        occupation: "Ex-militar corrupto",
        personality: "Violento e vingativo",
        relationship: "Inimigo antigo de Reacher",
    }
]


const creators = [

    {
        name: "Diretor Nick Santora",
        image: "./diretor-nick-santora.jpeg",
        occupation: "Showrunner / Produtor",
        personality: "Criativo, focado em ação e narrativa intensa",
        relationship: "Responsável pela adaptação da série Reacher",
        description: "Showrunner da série Reacher, conhecido por séries de ação e suspense."
    },

    {
        name: "Escritor Lee Child",
        image: "./escritor-lee-child.jpeg",
        occupation: "Escritor",
        personality: "Detalhista e focado em suspense investigativo",
        relationship: "Criador de Jack Reacher",
        description: "Autor da série de livros que originou Reacher."
    },
]

const allItems = [...characters, ...creators]

// ELEMENTOS
const mainContent = document.getElementById('main-content')
const modal = document.getElementById('modal')
const modalContent = document.getElementById('modal-content')

const backButton = document.getElementById('back-button')
const nextButton = document.getElementById('next-button')

// CONFIGURAÇÃO DAS PÁGINAS
let currentPage = 1

// AJUSTE AQUI: Como criamos 3 páginas fixas no seu if/else, definimos o total como 3
const totalPages = 3

function loadCharacters() {
    mainContent.innerHTML = ''
    let currentItems = []

    // PRIMEIRA PÁGINA (Personagens de 0 a 17)
    if(currentPage === 1){
        currentItems = characters.slice(0, 17)
    }

    // SEGUNDA PÁGINA (Personagens de 17 a 34)
    else if(currentPage === 2){
        currentItems = characters.slice(17, 34)
    }

    // TERCEIRA PÁGINA (Apenas os Criadores)
    else if(currentPage === 3){
        currentItems = creators
    }

    currentItems.forEach(character => {

        const card = document.createElement('div')
        card.className = 'cards'

        card.style.backgroundImage = `url('${character.image}')`

        const nameBg = document.createElement('div')
        nameBg.className = 'character-name-bg'

        const name = document.createElement('span')
        name.className = 'character-name'

        name.innerText = character.name

        nameBg.appendChild(name)
        card.appendChild(nameBg)

        card.onclick = () => showModal(character)

        card.addEventListener("click", () => {
            modal.style.display = "block";
        });

        mainContent.appendChild(card)
    })

    updateButtons()
}


// BOTÃO PRÓXIMA PÁGINA
nextButton.addEventListener('click', () => {
    if(currentPage < totalPages){
        currentPage++
        loadCharacters()
    }
})

// BOTÃO VOLTAR
backButton.addEventListener('click', () => {
    if(currentPage > 1){
        currentPage--
        loadCharacters()
    }
})

// ATUALIZA BOTÕES
function updateButtons() {
    backButton.disabled = currentPage === 1
    nextButton.disabled = currentPage === totalPages
}

// FUNÇÃO DO MODAL
function showModal(character) {

    modal.style.display = 'flex';
    modal.style.visibility = 'visible';

    // AJUSTE AQUI: Se o criador não tiver a foto específica "face", ele usa a "image" normal de fundo.
    const fotoModal = character.face ? character.face : character.image;

    modalContent.innerHTML = `
        <div class="modal-character">

            <img src="${fotoModal}" class="character-face">
            <div class="character-info">

            <h2>${character.name}</h2>

            <div class="character-details">
                  ${character.height ? `<p><strong>Altura:</strong> ${character.height}</p>` : ''}
                  ${character.weight ? `<p><strong>Peso:</strong> ${character.weight}</p>` : ''}
                  ${character.eyeColor ? `<p><strong>Cor dos olhos:</strong> ${character.eyeColor}</p>` : ''}
                  ${character.birthDate ? `<p><strong>Data de nascimento:</strong> ${character.birthDate}</p>` : ''}
                  ${character.occupation ? `<p><strong>Ocupação:</strong> ${character.occupation}</p>` : ''}
                  ${character.personality ? `<p><strong>Personalidade:</strong> ${character.personality}</p>` : ''}
                  ${character.relationship ? `<p><strong>Relacionamento:</strong> ${character.relationship}</p>` : ''}
                  ${character.description ? `<p><strong>Descrição:</strong> ${character.description}</p>` : ''}
            </div>
            
        </div>    
    `
}

// FECHA MODAL
function hideModal() {
    modal.style.visibility = "hidden";
    modal.style.display = "none";
}

console.log(characters)

// INICIA A PRIMEIRA PÁGINA
loadCharacters()