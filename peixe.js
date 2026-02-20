//Configurando o tamanho da tela do jogo e o que vai ser visto nela.
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,

    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

//Definindo que o jogo vai usar a config definida
var game = new Phaser.Game(config);

//Criando o peixinho
var peixinho;

//Fazendo o preload das imagens que vão ser utilizadas, definindo o caminho e o nome utilizado para elas no projeto
function preload() {
    this.load.image('mar', 'assets/bg_azul-escuro.png');

    this.load.image('logo', 'assets/logo-inteli_branco.png');

    this.load.image('peixe', 'assets/peixes/tubarao.png');

    this.load.image('santos', 'assets/Santos_Logo.png');
}

//Criando as imagens na tela e definindo posição e escala
function create() {
    this.add.image(400, 300, 'mar');

    this.add.image(400, 525, 'logo').setScale(0.5);

    this.add.image(400, 300, 'santos').setScale(0.3);

    peixinho = this.add.image(400, 300, 'peixe');

    peixinho.setFlip(true, false)

    //Adicionei o texto falando que o Santos é o maior time da terra, defini o tamanho da fonte e a cor do texto
    const textocentralizado = this.add.text(200, 100, 'O MAIOR TIME DA TERRA', { 
            fontSize: '32px', 
            color: '#ffea00' 
        });
    
}

//Fazendo a imagem do peixinho seguir meu mouse, isso é feito igualando o x/y do peixinho ao x/y do meu mouse
function update() {
    peixinho.x = this.input.x;
    peixinho.y = this.input.y;
}

//COlocando a resposta da pergunta do professor no log
console.log(resposta);
