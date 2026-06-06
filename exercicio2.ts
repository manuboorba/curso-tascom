let idade : number = 61;

if ( 12 >= idade && idade >= 0) {
    console.log("Você é uma criança")
}
else if (17 >= idade && idade >= 13) {
    console.log("Você é adolescente")
}
else if (29 >= idade && idade >= 18 ){
    console.log("Você é adulto jovem")
}
else if (60 >= idade && idade >= 30){
    console.log("Você é adulto")
}
else if (104 >= idade && idade >= 61) {
    console.log("Você é idoso")
}
else {
    console.log("Idade inválida")
}