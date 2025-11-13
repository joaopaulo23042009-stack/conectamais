//função de atalho para pegar elementos por ID
const $l = id => document.getElementById(id);

//função para exibir mensagens de login
//mensagens de erro ou sucesso
function showLoginMessage(text, type = 'error'){
    const el = document.getElementById('loginMensagens');//busca o container de mensagens
    if(!el) return;
    el.innerHTML = `<div class="alert ${type === 'error' ? 'alert-danger' : 'alert-success'}">${text}</div>`;
}

//pegar o formulário de login pelo ID
const formLogin = $l('formLogin');

//verifica se o formulario existe na página
if(formLogin){
    //adiciona o evento de envio (submit) ao formulário
    formLogin.addEventListener('submit', async (e) => {
        //impede que a página seja recarregada
        e.preventDefault(); 

        //pegar os valores digitados pelo usuário
        const email = $l('loginEmail').value.trim();
        const senha = $l('loginSenha').value;

        //verificar se email ou senha estão vazios
        if(!email || !senha)
            return showLoginMessage('Preencha email e senha.');

        try{
            //faz a requisição POST para o 
            //backend enviando email e senha
            const res = await fetch('http://localhost:3000/login', {
                //Método POST para enviar os dados
                method: 'POST', 
                //tipo de conteúdo é JSON
                headers:{'Content-Type': 'application/json'},
                //transformma os dados em string JSON
                body: JSON.stringify({email, senha})
            });

            //converte a resposta em JSON
            const data = await res.json();

            //se a resposta não for "ok", exibir mensagem de erro
            if(!res.ok){
                return showLoginMessage(data.message || 'Erro no login.');
            }

            //salva os dados do usuário no localStorage
            //isso não deve ser feito em produção, por
            // questões de segurança
            localStorage.setItem('conectamais_user', JSON.stringify(data.user));

            //mostrar mensagem de sucesso
            showLoginMessage('Login efetuado com sucesso!', 'success');

            //redireciona o usuário para a página inicial após 800ms
            setTimeout(() => {window.location = '/';}, 800);
        } catch (err){
            //se houver erro na comunicação com o servidor
            console.error(' Erro fetch /login', err);
            showLoginMessage('Erro de conexão com o servidor.');
        }

    });
}