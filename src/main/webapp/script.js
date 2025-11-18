/**
 * 
 */

function anyadirPersona(){
	const nombre = document.getElementById("entrada").value;
	if (nombre==""){
		alert("Error");
	}
	else{
	document.getElementById("lista").innerHTML+=("<li>"+nombre+": "+ "Presente" +"</li>");
	document.getElementById("entrada").value=""; //Vaciar el campo de entrada
	}
}

function validarCondiciones(){
	const estadoCheck = document.getElementById("validacion").checked;
	if(estadoCheck){//si estan aceptadas
		document.getElementById("boton").disabled=false;
	}
	else{//no estan aceptadas
		document.getElementById("boton").disabled=true;
	}
}