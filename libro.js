function Libro (titulo, autor, boolean){
    this.titulo = titulo;
    this.autor = autor;
    this.prestado = false;

    this.prestar =  function (){
        if(this.prestado === false){
            this.prestado = true;
            console.log("Disponible");
            
        }else {
            console.log(`No Disponible`)
        }; 
    }
};

libro1 = new  Libro(`It`, `Stephen King`);

console.log(libro1);
libro1.prestar();




