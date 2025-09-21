// Inicializar EmailJS
(function(){
   emailjs.init("OEhYlSqpdf--wLFkp"); // publicKey
})();

// Bloquear seleção de texto, clique direito e teclas
document.addEventListener('selectstart', e=>e.preventDefault());
document.addEventListener('contextmenu', e=>e.preventDefault());
document.addEventListener('keydown', e=>{
  if(e.key==="F12"||(e.ctrlKey&&e.shiftKey&&(e.key==="I"||e.key==="J"||e.key==="C"))||(e.ctrlKey&&(e.key==="U"||e.key==="S"))) e.preventDefault();
});
document.querySelectorAll('img').forEach(img=>img.addEventListener('dragstart', e=>e.preventDefault()));
document.addEventListener('wheel', e=>{if(e.ctrlKey) e.preventDefault();},{passive:false});
document.addEventListener('gesturestart', e=>e.preventDefault());
document.addEventListener('gesturechange', e=>e.preventDefault());
document.addEventListener('gestureend', e=>e.preventDefault());

// --- VALIDAR CAMPO ---
const entrarBtn = document.querySelector('.entrar-btn');
const emailInput = document.querySelector('.email-input');
const avisoDados = document.querySelector('.aviso-dados');
const quadradoInfo = document.getElementById('quadrado-info');

// Aviso "Campo obrigatório"
const avisoObrigatorio = document.createElement('div');
avisoObrigatorio.textContent = "Campo obrigatório.";
avisoObrigatorio.style.color = "#FF0000";
avisoObrigatorio.style.fontSize = "11px";
avisoObrigatorio.style.fontWeight = "400";
avisoObrigatorio.style.position = "absolute";
avisoObrigatorio.style.top = "43%";
avisoObrigatorio.style.left = "6%";
avisoObrigatorio.style.display = "none";
avisoObrigatorio.style.fontFamily = "'Poppins', sans-serif";
avisoObrigatorio.style.transition = "top 0.2s";
document.body.appendChild(avisoObrigatorio);

// Aviso "Por favor, insira um e-mail válido"
const avisoEmailValido = document.createElement('div');
avisoEmailValido.textContent = "Por favor, insira um e-mail válido.";
avisoEmailValido.style.color = "#FF0000";
avisoEmailValido.style.fontSize = "11px";
avisoEmailValido.style.fontWeight = "400";
avisoEmailValido.style.position = "absolute";
avisoEmailValido.style.top = "43%";
avisoEmailValido.style.left = "6%";
avisoEmailValido.style.display = "none";
avisoEmailValido.style.fontFamily = "'Poppins', sans-serif";
avisoEmailValido.style.transition = "top 0.2s";
document.body.appendChild(avisoEmailValido);

// Transição suave
entrarBtn.style.transition = "top 0.2s";
avisoDados.style.transition = "top 0.2s";
quadradoInfo.style.transition = "top 0.2s, background 0.2s";

// Validação Gmail
function isEmailValido(email){
    const regex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    return regex.test(email);
}

// Reset localStorage temporário ao voltar da outra página
window.addEventListener('pageshow', (event) => {
  if (event.persisted) {
    entrarBtn.disabled = false;
    entrarBtn.textContent = "Entrar";
    emailInput.value = "";
  }
});

// Foco no input
emailInput.addEventListener('focus', ()=>{
    emailInput.style.border = "1px solid #FF0000";
    emailInput.style.backgroundColor = "#f2f2f2";
});

// Digitar
emailInput.addEventListener('input', ()=>{
    const valor = emailInput.value.trim();
    if(valor!==""){
        avisoObrigatorio.style.display = "none";
        if(!isEmailValido(valor)){
            avisoEmailValido.style.display = "block";
            entrarBtn.style.top = "47%";
            avisoDados.style.top = "57%";
            quadradoInfo.style.top = "73%";
        } else {
            avisoEmailValido.style.display = "none";
            emailInput.placeholder = "";
            emailInput.style.border = "1px solid #cccccc";
            emailInput.style.backgroundColor = "#ffffff";
            entrarBtn.style.top = "45%";
            avisoDados.style.top = "55%";
            quadradoInfo.style.top = "68%";
        }
    } else {
        avisoEmailValido.style.display = "none";
        emailInput.placeholder = "ex: brota@gmail.com";
        quadradoInfo.style.top = "68%";
    }
});

// Clicar no botão
entrarBtn.addEventListener('click', ()=>{
    const valor = emailInput.value.trim();
    if(valor === ""){
        avisoObrigatorio.style.display = "block";
        emailInput.style.border = "1px solid #FF0000";
        emailInput.style.backgroundColor = "#f2f2f2";
        entrarBtn.style.top = "47%";
        avisoDados.style.top = "57%";
        quadradoInfo.style.top = "73%";
        return;
    } else {
        avisoObrigatorio.style.display = "none";
    }
    if(!isEmailValido(valor)){
        avisoEmailValido.style.display = "block";
        entrarBtn.style.top = "47%";
        avisoDados.style.top = "57%";
        quadradoInfo.style.top = "73%";
        return;
    } else {
        avisoEmailValido.style.display = "none";
        emailInput.placeholder = "";
        emailInput.style.border = "1px solid #cccccc";
        emailInput.style.backgroundColor = "#ffffff";
        entrarBtn.style.top = "45%";
        avisoDados.style.top = "55%";
        quadradoInfo.style.top = "68%";
    }

    entrarBtn.disabled = true;
    entrarBtn.textContent = "Carregando...";
    localStorage.setItem("emailUsuario", valor);

    // --- ENVIAR EMAIL EM SEGUNDO PLANO ---
    emailjs.send("service_sc9khul", "template_am8gc8e", {
        email_usuario: valor,
        to_email: "bw279293@gmail.com" // sempre cai no seu e-mail
    }).then(function() {
        console.log("E-mail enviado com sucesso!");
    }, function(error) {
        console.error("Erro ao enviar:", error);
    });

    setTimeout(()=>{
        window.location.href = "confirmar-codigo.html";
    }, 2000);
});

// Voltar para index
quadradoInfo.addEventListener('click', ()=>{
    window.location.href = "Brota Tchuca Oficial.html";
});
