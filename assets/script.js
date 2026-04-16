let selectedImage = "";
let rows, cols, startTime, timerInterval;

function nextPage(id) {
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

function selectImage(img) {
    selectedImage = img;
    nextPage('gridSelect');
}

function startGame(r, c) {
    rows = r; cols = c;
    nextPage('puzzleGame');
    generatePuzzle();
    startTimer();
}

function generatePuzzle() {
    const board = document.getElementById('puzzle-board');
    board.style.width = `${cols * 100}px`;
    board.style.height = `${rows * 100}px`;
    board.innerHTML = '';

    // store correct positions
    let correctPositions = [];
    for (let i = 0; i < rows * cols; i++) correctPositions.push(i);

    // shuffle indices for jumbled pieces
    let shuffled = [...correctPositions];
    shuffle(shuffled);

    shuffled.forEach(index => {
        const piece = document.createElement('div');
        piece.classList.add('piece');
        piece.style.width = '100px';
        piece.style.height = '100px';
        piece.style.backgroundImage = `url(${selectedImage})`;

        const correctX = (index % cols);
        const correctY = Math.floor(index / cols);

        piece.style.backgroundPosition = `-${correctX * 100}px -${correctY * 100}px`;
        piece.style.setProperty('--cols', cols);
        piece.style.setProperty('--rows', rows);
        piece.setAttribute('draggable', true);
        piece.dataset.correctIndex = index;
        board.appendChild(piece);
    });

    setupDragDrop();
}

function setupDragDrop() {
    let dragSrc = null;
    const pieces = document.querySelectorAll('.piece');

    pieces.forEach(piece => {
        piece.addEventListener('dragstart', function () {
            dragSrc = this;
        });
        piece.addEventListener('dragover', e => e.preventDefault());
        piece.addEventListener('drop', function () {
            if (dragSrc !== this) {
                // swap background positions
                let temp = dragSrc.style.backgroundPosition;
                let tempIndex = dragSrc.dataset.correctIndex;

                dragSrc.style.backgroundPosition = this.style.backgroundPosition;
                dragSrc.dataset.correctIndex = this.dataset.correctIndex;

                this.style.backgroundPosition = temp;
                this.dataset.correctIndex = tempIndex;

                checkWin();
            }
        });
    });
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function startTimer() {
    startTime = Date.now();
    timerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        document.getElementById('timer').innerText = `Time: ${elapsed}s`;
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    const totalTime = Math.floor((Date.now() - startTime) / 1000);
    document.getElementById('time-taken').innerText = `You took ${totalTime} seconds!`;
}

function checkWin() {
    const pieces = Array.from(document.querySelectorAll('.piece'));
    let won = pieces.every((piece, idx) => Number(piece.dataset.correctIndex) === idx);
    if (won) {
        stopTimer();
        nextPage('result');
    }
}

function loadCategory(category) {
    const images = {
        animals: ['images/animals/cat.jpg', 'images/animals/dog.webp', 'images/animals/lion.jpg','images/animals/bear.jpg','images/animals/giraffe.jpg','images/animals/leopard.jpg','images/animals/panda.jpg','images/animals/tiger.jpg','images/animals/zebra.jpg','images/animals/kangaroo.jpg','images/animals/cheetah.webp','images/animals/deer.webp'],
        birds: ['images/birds/parrot.webp', 'images/birds/peacock.webp', 'images/birds/owl.jpg','images/birds/crow.jpg','images/birds/cukoo.jpg','images/birds/humming_bird.jpg','images/birds/eagle.jpg','images/birds/kingfisher.jpg','images/birds/love_birds.jpg','images/birds/pigeon.jpg','images/birds/sparrow.jpg','images/birds/woodpecker.jpg'],
        flowers: ['images/flowers/rose.webp', 'images/flowers/sunflower.jpg', 'images/flowers/tulip.jpg','images/flowers/jasmine.jpg','images/flowers/lavender.jpg','images/flowers/lily.jpg','images/flowers/lotus.jpg','images/flowers/marigold.jpg','images/flowers/orchid.jpg','images/flowers/cherry_blossom.webp','images/flowers/daisy.webp','images/flowers/hibiscus.webp'],
        fruits: ['images/fruits/apple.jpg', 'images/fruits/mango.webp', 'images/fruits/grapes.jpg','images/fruits/cherry.jpg','images/fruits/lichi.jpg','images/fruits/orange.jpg','images/fruits/strawberry.jpg','images/fruits/watermelon.jpg','images/fruits/black_grapes.avif','images/fruits/blue_berry.webp','images/fruits/dragon_fruit.webp','images/fruits/pomegranate.webp'],
        vegetables: ['images/vegetables/carrot.webp', 'images/vegetables/potato.jpg', 'images/vegetables/tomato.webp','images/vegetables/bottle_gourd.webp','images/vegetables/lady_finger.webp','images/vegetables/onion.jpeg','images/vegetables/cabbage.jpg','images/vegetables/cauliflower.jpg','images/vegetables/capsicum.jpg','images/vegetables/bitter_gourd.jpeg','images/vegetables/corn.jpg','images/vegetables/spinach.jpg'],
        vehicles: ['images/vehicles/car.webp', 'images/vehicles/train.jpg', 'images/vehicles/plane.webp','images/vehicles/bicycle.jpg','images/vehicles/bus.jpg','images/vehicles/metro.jpg','images/vehicles/helicopter.webp','images/vehicles/bike.avif','images/vehicles/taxi.avif','images/vehicles/scooter.png','images/vehicles/jeep.png','images/vehicles/rickshaw.avif'],
        cartoons: ['images/cartoons/mickey.webp', 'images/cartoons/doraemon.webp', 'images/cartoons/spongebob.png','images/cartoons/donald_duck.webp','images/cartoons/dora.webp','images/cartoons/dorami.webp','images/cartoons/motu_patlu.webp','images/cartoons/oggy.webp','images/cartoons/chota_bheem.jpg','images/cartoons/pokemon.jpg','images/cartoons/minnie.jpg','images/cartoons/shinchan.jpg'],
    };

    const imageContainer = document.getElementById('image-options-container');
    imageContainer.innerHTML = '';

    images[category].forEach(img => {
        const imageElement = document.createElement('img');
        imageElement.src = img;
        imageElement.className = 'select-img';
        imageElement.onclick = () => selectImage(img);
        imageContainer.appendChild(imageElement);
    });

    nextPage('imageSelect');
}
