const canvas = document.getElementById("tela");
const ctx = canvas.getContext("2d");

let x = 150;
let y = 150;
let tamanho = 40;

canvas.addEventListener("mousemove", function(event){
    const rect = canvas.getBoundingClientRect();

    x = event.clientX - rect.left;
    y = event.clientY - rect.top;

    // deixa o ponteiro no centro da imagem
    x = x - tamanho / 2;
    y = y - tamanho / 2;

    // não deixa sair do canvas
    if(x < 0){
        x = 0;
    }

    if(y < 0){
        y = 0;
    }

    if(x > canvas.width - tamanho){
        x = canvas.width - tamanho;
    }

    if(y > canvas.height - tamanho){
        y = canvas.height - tamanho;
    }

    desenhar();
});

function desenhar(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // imagem simples feita no próprio canvas
    ctx.fillStyle = "blue";
    ctx.fillRect(x, y, tamanho, tamanho);

    ctx.fillStyle = "yellow";
    ctx.beginPath();
    ctx.arc(x + 20, y + 20, 12, 0, Math.PI * 2);
    ctx.fill();
}

desenhar();