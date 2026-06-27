// let numero = Number(prompt())

// if(numero % 2 === 0){
// console.log("eh par");
//  return
// }
//     console.log("eh impar");
    






// let valor = 3

// if (valor % 3=== 0 && valor % 4===0) {
// console.log("mar menino");

// } else if (valor % 4===0){
// console.log("menino");

// } else if (valor % 3===0){
// console.log("mar");

// }














// let nota1 = 7
// let nota2 = 5
// let media = (nota1 + nota2)/2

// if(media > 0 && media <= 4) {
//     console.log("REPROVADO");
    
// } else if(media > 4 && media <= 6) {
//     console.log("REPROVADO");

// } else if(media >6 && media <= 7.5) {
//     console.log("APROVADO");
// } else if (media > 7.5 && media <= 9){
//     console.log("APROVADO");

// } else if (media < 9 && media >= 10) {
//     console.log("APROVADO");

// }















// let numerolitros = 10
// let tipocombustivel = "alcool"

// if (tipocombustivel === "alcool" && numerolitros <= 20) {
// let valortotal = numerolitros * 1.9
// console.log(`valor total : R$ ${valortotal}`);

// } else if (tipocombustivel === "alcool" && numerolitros > 20) {
//     let valortotal = numerolitros * 1.9 * 0.97
//     console.log(`valor total : R$ ${valortotal}`);

// } else if (tipocombustivel === "Gasolina" && numerolitros <= 20) {
//     let valortotal = numerolitros * 2.5 * 0.96
//     console.log(`valor total : R$ ${valortotal}`);

// } else if (tipocombustivel === "Gasolina" && numerolitros > 20) {
//     let valortotal = numerolitros * 2.5 * 0.94
//     console.log(`valor total : R$ ${valortotal}`);

// }








// let array = ["laranja", "uva", "morango", "pessego", "abacate", "pera"]


// for (let index = 0; index < array.length; index++) {
//     console.log("oi");
    
// }






// for (let index = 1; index <= 20; index+=2) {
//    console.log(index);
// } 

// for (let index = 1; index <= 21; index+=2) {
//      console.log(index);
// }



// for (let index = 1; index <= 101; index+=2) {
//     console.log(index);
    


    
// }



// for (let index = 0; index <= 200; index+=4) {
//     console.log(index);
// }




// for (let index = 15; index <= 200; index++) {
//     console.log(index * index);
// }


// const carrinho = [
//   {
//     id: 1,
//     nome: "Mouse Gamer",
//     preco: 149.90,
//     quantidade: 2,
//     valorMinimo: 100
//   },
//   {
//     id: 2,
//     nome: "Teclado Mecânico",
//     preco: 399.90,
//     quantidade: 1,
//     valorMinimo: 250
//   },
//   {
//     id: 3,
//     nome: "Headset",
//     preco: 279.90,
//     quantidade: 1,
//     valorMinimo: 200
//   },
//   {
//     id: 4,
//     nome: "Monitor 24\"",
//     preco: 999.90,
//     quantidade: 1,
//     valorMinimo: 800
//   },
//   {
//     id: 5,
//     nome: "Mousepad XXL",
//     preco: 89.90,
//     quantidade: 3,
//     valorMinimo: 50
//   }
// ];

// let soma = 0
// for (let index = 0; index < carrinho.length; index++) {
//     soma = soma + carrinho[inde].preco

    
// }


// const alunos = [
//   {
//     id: 1,
//     nome: "Ana Silva",
//     idade: 18,
//     curso: "Desenvolvimento Full Stack",
//     nota: 9.2,
//     aprovado: true
//   },
//   {
//     id: 2,
//     nome: "Bruno Costa",
//     idade: 20,
//     curso: "Análise e Desenvolvimento de Sistemas",
//     nota: 7.8,
//     aprovado: true
//   },
//   {
//     id: 3,
//     nome: "Carla Souza",
//     idade: 19,
//     curso: "Ciência da Computação",
//     nota: 5.9,
//     aprovado: false
//   },
//   {
//     id: 4,
//     nome: "Diego Lima",
//     idade: 22,
//     curso: "Engenharia de Software",
//     nota: 8.5,
//     aprovado: true
//   },
//   {
//     id: 5,
//     nome: "Eduarda Martins",
//     idade: 21,
//     curso: "Sistemas de Informação",
//     nota: 6.4,
//     aprovado: true
//   },
//   {
//     id: 6,
//     nome: "Felipe Rocha",
//     idade: 23,
//     curso: "Redes de Computadores",
//     nota: 4.8,
//     aprovado: false
//   },
//   {
//     id: 7,
//     nome: "Gabriela Almeida",
//     idade: 20,
//     curso: "Banco de Dados",
//     nota: 9.7,
//     aprovado: true
//   },
//   {
//     id: 8,
//     nome: "Henrique Santos",
//     idade: 18,
//     curso: "Segurança da Informação",
//     nota: 7.1,
//     aprovado: true
//   },
//   {
//     id: 9,
//     nome: "Isabela Ferreira",
//     idade: 24,
//     curso: "Design Gráfico",
//     nota: 8.9,
//     aprovado: true
//   },
//   {
//     id: 10,
//     nome: "João Pedro",
//     idade: 19,
//     curso: "Marketing Digital",
//     nota: 6.0,
//     aprovado: true
//   }
// ];

// for (let index = 0; index < alunos.length; index++) {
//     if (!alunos[index].aprovado){
//  console.log(alunos[index].nome);
//     }
// }



// const carrinho = [
//   {
//     id: 1,
//     nome: "Mouse Gamer",
//     preco: 149.90,
//     quantidade: 2,
//     valorMinimo: 100
//   },
//   {
//     id: 2,
//     nome: "Teclado Mecânico",
//     preco: 399.90,
//     quantidade: 1,
//     valorMinimo: 250
//   },
//   {
//     id: 3,
//     nome: "Headset",
//     preco: 279.90,
//     quantidade: 1,
//     valorMinimo: 200
//   },
//   {
//     id: 4,
//     nome: "Monitor 24\"",
//     preco: 999.90,
//     quantidade: 1,
//     valorMinimo: 800
//   },
//   {
//     id: 5,
//     nome: "Mousepad XXL",
//     preco: 89.90,
//     quantidade: 3,
//     valorMinimo: 50
//   }
// ];


// const alunos = [
//   {
//     id: 1,
//     nome: "Ana Silva",
//     idade: 18,
//     curso: "Desenvolvimento Full Stack",
//     nota: 9.2,
//     aprovado: true
//   },
//   {
//     id: 2,
//     nome: "Bruno Costa",
//     idade: 20,
//     curso: "Análise e Desenvolvimento de Sistemas",
//     nota: 7.8,
//     aprovado: true
//   },
//   {
//     id: 3,
//     nome: "Carla Souza",
//     idade: 19,
//     curso: "Ciência da Computação",
//     nota: 5.9,
//     aprovado: false
//   },
//   {
//     id: 4,
//     nome: "Diego Lima",
//     idade: 22,
//     curso: "Engenharia de Software",
//     nota: 8.5,
//     aprovado: true
//   },
//   {
//     id: 5,
//     nome: "Eduarda Martins",
//     idade: 21,
//     curso: "Sistemas de Informação",
//     nota: 6.4,
//     aprovado: true
//   },
//   {
//     id: 6,
//     nome: "Felipe Rocha",
//     idade: 23,
//     curso: "Redes de Computadores",
//     nota: 4.8,
//     aprovado: false
//   },
//   {
//     id: 7,
//     nome: "Gabriela Almeida",
//     idade: 20,
//     curso: "Banco de Dados",
//     nota: 9.7,
//     aprovado: true
//   },
//   {
//     id: 8,
//     nome: "Henrique Santos",
//     idade: 18,
//     curso: "Segurança da Informação",
//     nota: 7.1,
//     aprovado: true
//   },
//   {
//     id: 9,
//     nome: "Isabela Ferreira",
//     idade: 24,
//     curso: "Design Gráfico",
//     nota: 8.9,
//     aprovado: true
//   },
//   {
//     id: 10,
//     nome: "João Pedro",
//     idade: 19,
//     curso: "Marketing Digital",
//     nota: 6.0,
//     aprovado: true
//   }
// ];

// const alunos = [
//   { nome: "Lucas", nota: 7 },
//   { nome: "Carla", nota: 9 },
//   { nome: "Pedro", nota: 5 },
//   { nome: "Ana", nota: 8 },
//   { nome: "Marcos", nota: 6 },
//   { nome: "Beatriz", nota: 10 },
//   { nome: "Rafael", nota: 4 },
//   { nome: "Fernanda", nota: 7 },
//   { nome: "Gustavo", nota: 6 },
//   { nome: "Julia", nota: 9 }
// ]; 

// for (let index = 0; index < alunos.length; index++) {
//     if (alunos[index].nota >= 7) {
//         console.log(alunos[index].nome);
        
        
//     }
// }
 
const carros = [
  { marca: "Ford", ano: 2010 },
  { marca: "Chevrolet", ano: 2020 },
  { marca: "Fiat", ano: 2005 },
  { marca: "Volkswagen", ano: 2018 },
  { marca: "Toyota", ano: 2015 },
  { marca: "Honda", ano: 2012 },
  { marca: "Nissan", ano: 2019 },
  { marca: "Hyundai", ano: 2016 },
  { marca: "Kia", ano: 2021 },
  { marca: "Jeep", ano: 2008 }
];
  for (let index = 0; index < carros.length; index++) {
    if (alunos[index].ano >= 7) {
        console.log(alunos[index].nome);
        
        
    }
}