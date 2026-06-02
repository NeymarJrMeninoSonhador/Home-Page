function logar(){
    var login = document.getElementById("login").value;
    var senha = document.getElementById("senha").value;

    if(login == "admin" && senha == "admin"){
        alert("Usuário Cadastrado com Sucesso!")
        location.href = "pagina.html";
    }else{
        alert('Usuário ou Senha Incorreto');
    }
}