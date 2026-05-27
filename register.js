document.getElementById('tampilkanbtn').onclick=function(){
	var nama=document.getElementById('nama').value.trim();
	if(nama==""){
		nama="(nama mu kosong woi....)";
	}
	var gender="";
	var radios=document.getElementByName('gender');
	for( var i=0; i<radios.length; i++){
	if(radios[i].checked){
		gender=radios[i].value;
        	break;
	   }
    }
    if(gender===""){
    	gender="(Kamu Laki-laki atau Perempuan)";
    }
    var setuju=document.getElementById('setuju').checked ? "ya" :"Tidak";   
	var hasil="Nama:" + nama + "\nGender:" + gender +"\nPersetujuan: " + setuju;
	document.getElementById('show').innerText =hasil;
}
	