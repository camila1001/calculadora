const digitos = document.querySelector(".pantalla-digitos");
const botones = document.querySelectorAll(".btn");


function obtenerValor(textoBoton) {
    if (textoBoton === 'x') return '*'; 
    if (textoBoton === '÷') return '/';
    if (textoBoton === '%') return '%'; 
    return textoBoton;
}


botones.forEach(boton => {
    boton.addEventListener("click", () => {

        const textoDelBoton = boton.textContent;
        
        let valorParaEval = obtenerValor(textoDelBoton); 
        
        
        
        if (boton.id === "eliminar") {
            digitos.textContent = "0";
            return; 
        }

        
        if (boton.id === "borrar"){
            if (digitos.textContent.length <= 1 || digitos.textContent === "ERROR"){
                digitos.textContent="0";
            } else {
                digitos.textContent = digitos.textContent.slice(0, -1);
            }
            return; 
        }

        
        if (boton.id === "igual") {
            try {
                
                digitos.textContent = eval(digitos.textContent);
            } catch {
                digitos.textContent = "ERROR";
            }
            return; 
        }


        
        const esOperador = ['+', '-', '*', '/', '%'].includes(valorParaEval);


        if (digitos.textContent === "0" || digitos.textContent === "ERROR") {
            
            

            if (esOperador && valorParaEval !== '-' && valorParaEval !== '.') {
                return; 
            }
            
            
            digitos.textContent = valorParaEval; 

        } else {
            
            digitos.textContent += valorParaEval; 
        }
    })
})