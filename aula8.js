// Selecionando elementos do HTML
const main = document.querySelector('main');
const section = document.querySelector('#hero');
console.log(main);
console.log(section);

//criando um novo elemento html
let titulo = document.createElement('h1');
console.log(titulo);
//inserir o elemento criado na section
section.appendChild(titulo);
//adicionando texto em um elemento
titulo.textContent ='Hello World!';
//adicionando classes ao elemento
titulo.classList.add('titulo')
let container = document.createElement('div');
section.appendChild(container);
let counter = 0;

titulo.addEventListener('click', (e)=>{

    //adiciona ou remove a classe
    titulo.classList.toggle('active');
    counter++;
    let containerValue = container.innerHTML;
    //mantem o conteudo anterior da div e concatena novo html
    container.innerHTML = containerValue + `<p>${counter} º Texto adicionado pelo evento!</p>`;
})