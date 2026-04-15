const statusCine=document.getElementById("saudacao-cinema");
const horaAtual=new Date().getHours()

if(horaAtual<12){
    statusCine.textContent="Bom dia! Bem-vindo à Sessão Matinê!"
} else if(horaAtual <18 ){
    statusCine.textContent="Boa tarde! Sessão da Tarde liberada!"
} else{
    statusCine.textContent="Boa noite! Prepare-se para a Sessão Coruja!"
};

const banner=document.getElementById=("banner-vip")
banner.addEventListener("mouseover",()=>{
    banner.classList.add("modo-vip")
});

banner.addEventListener("mouseout",()=>{
    banner.classList.remove("modo-vip")
})


const numIngresso=document.getElementById("qnt-ingressos")
const resultadoPreco=document.getElementById("total-pagar")

if (numIngresso && resultadoPreco) {
    numIngresso.addEventListener("input", () => {
        const precoUnitario = 35.0;
        const total = Number(numIngresso.value) * precoUnitario;
        precoTexto.textContent = `R$ ${total.toFixed(2)}` });
}

const btnPublicar=document. getElementById("btn-publicar")
const nomeFilme=document.getElementById("nome-filme")
const divMural=document.getElementById("mural-criticas")

btnPublicar.addEventListener("click",()=>{
        divMural.innerHTML+=`
        <article class="card-critica">
        <h3>🎬 Filme: [] ⭐</h3></article>.`
})


const btnLimparMural=document.getElementsById("btn-apagar")
btnLimparMural.addEventListener("click",()=>{
    divMural.innerHTML=""
    nomeFilme.value=""
    nomeFilme.focus()
})
   