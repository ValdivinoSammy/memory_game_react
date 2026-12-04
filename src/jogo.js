let jogo = {

    packs: [
        [
            "01_gato", "02_cachorro", "03_coelho", "14_pinguim", "13_sapo",
            "06_panda", "07_leao", "08_elefante", "09_macaco", "10_porco",
            "11_vaca", "12_ovelha", "05_urso", "04_raposa", "15_coruja",
        ].map(nome => `assets/animais_soft_pastel_pixel_art/${nome}.png`),
        [
            "01_morango", "02_maca", "03_banana", "04_uva", "05_melancia",
            "06_abacaxi", "07_laranja", "08_pera", "09_cereja", "10_kiwi",
            "11_pessego", "12_manga", "13_limao", "14_mirtilo", "15_coco",
        ].map(nome => `assets/frutas_soft_pastel_pixel_art/${nome}.png`),
    ],

    tamanhoDaGrid: null,
    lockMode: false,
    firstCard: null,
    secondCard: null,
    cards: null,
    moves: 0,

    whatIsGrid: function (tamanho) {
        this.tamanhoDaGrid = tamanho;
    },

    setCard: function (id) {

        let card = this.cards.filter(card => card.id === id)[0];
        if (card.flipped || this.lockMode) {
            return false;
        }

        if (!this.firstCard) {
            this.firstCard = card;
            this.firstCard.flipped = true;
            return true;
        } else {
            this.secondCard = card;
            this.secondCard.flipped = true;
            this.lockMode = true;
            return true;
        }

    },

    checkMatch: function () {
        if (!this.firstCard || !this.secondCard) {
            return false;
        }
        this.moves++;
        return this.firstCard.icon === this.secondCard.icon;
    },

    clearCards: function () {
        this.firstCard = null;
        this.secondCard = null;
        this.lockMode = false;
    },
    unflipCards() {
        this.firstCard.flipped = false;
        this.secondCard.flipped = false;
        this.clearCards();
    },

    checkGameOver() {

        return this.cards.filter(card => !card.flipped).length == 0;
    },


    createCards: function () {
        const pack = this.packs[Math.floor(Math.random() * this.packs.length)];
        const quantidade = this.tamanhoDaGrid === 20 ? 10 : 15;
        const imagens = pack.slice(0, quantidade);

        this.cards = imagens.flatMap(imagem => this.createPair(imagem));
        this.shuffleCards();
        return this.cards;
    },

    createPair: function (tech) {

        return [{
            id: this.createIdWith(),
            icon: tech,
            flipped: false,
        }, {
            id: this.createIdWith(),
            icon: tech,
            flipped: false,
        }]

    },

    createIdWith: function () {
        return parseInt(Math.random() * 10000);
    },

    shuffleCards: function (cards) {
        let currentIndex = this.cards.length;
        let randomIndex = 0;

        while (currentIndex !== 0) {

            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;

            [this.cards[randomIndex], this.cards[currentIndex]] = [this.cards[currentIndex], this.cards[randomIndex]]
        }

    }



}

export default jogo