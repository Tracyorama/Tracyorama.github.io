var Typer={text: null,accessCountimer:null,index:0,speed:2,file:"",accessCount:0,deniedCount:0,init: function(){accessCountimer=setInterval(function(){Typer.updLstChr();},500);$.get(Typer.file,function(data){Typer.text=data;Typer.text = Typer.text.slice(0, Typer.text.length-1);});},
content:function(){  
	return $("#console").html();  
},  

write:function(str){  
	$("#console").append(str);  
	return false;  
},  

addText:function(key){  
	  
	if(key.keyCode==18){  
		Typer.accessCount++;   
		  
		if(Typer.accessCount>=3){  
			Typer.makeAccess();   
		}  
	}  
	  
		else if(key.keyCode==20){  
		Typer.deniedCount++;   
		  
		if(Typer.deniedCount>=3){  
			Typer.makeDenied();   
		}  
	}  
	  
		else if(key.keyCode==27){   
		Typer.hidepop();  
	}  
	  
		else if(Typer.text){   
		var cont=Typer.content();   
		if(cont.substring(cont.length-1,cont.length)=="|")   
			$("#console").html($("#console").html().substring(0,cont.length-1));   
		if(key.keyCode!=8){   
			Typer.index+=Typer.speed;	  
		}  
  		else {  
		if(Typer.index>0)   
			Typer.index-=Typer.speed;  
		}  
		var text=Typer.text.substring(0,Typer.index)  
		var rtn= new RegExp("\\n", "g");   
  
		$("#console").html(text.replace(rtn,"<br/>"));  
		window.scrollBy(0,50);   
	}  
	  
	if (key.preventDefault && key.keyCode != 122) {   
		key.preventDefault()  
	};    
	  
	if(key.keyCode != 122){ // otherway prevent keys default behavior  
		key.returnValue = false;  
	}  
},  

updLstChr:function(){   
	var cont=this.content();   
	  
	if(cont.substring(cont.length-1,cont.length)=="|")   
		$("#console").html($("#console").html().substring(0,cont.length-1));   
	  
	else  
		this.write("|"); // else write it  
} 

}

function replaceUrls(text) {var http = text.indexOf("http://");var space = text.indexOf(".me ", http);
if (space != -1) {   
	var url = text.slice(http, space-1);  
	return text.replace(url, "<a href=\""  + url + "\">" + url + "</a>");  
}   
  
else {  
	return text  
} 

}


Typer.speed=3;Typer.file="Tracyorama.txt";
Typer.init();
var timer = setInterval("t();", 30);function t() {Typer.addText({"keyCode": 123748});
if (Typer.text && Typer.index > Typer.text.length) {  
	clearInterval(timer);  
} 

}

function renderThelemicDate(){
	var el=document.getElementById("thelemic");
	if(!el||!window.ThelemaTime)return;
	var td=ThelemaTime.compute(new Date());
	var short=function(pos){return pos.sign.english.slice(0,3);};
	el.textContent="Sun "+td.sun.degree+" "+short(td.sun)+" : Moon "+td.moon.degree+" "+short(td.moon)+" \u00b7 "+ThelemaTime.formatYear(td.year.docosade,td.year.yearInDocosade)+" A.L.";
}
renderThelemicDate();
setInterval(renderThelemicDate,60000);

function isLeapYear(year){
	return (year%4===0&&year%100!==0)||year%400===0;
}

function renderDiscordianDate(){
	var el=document.getElementById("discordian");
	if(!el)return;
	var now=new Date();
	var year=now.getFullYear();
	var matrix=now.getMonth();
	var day=now.getDate();
	var yold=year+1166;
	if(isLeapYear(year)&&matrix===1&&day===29){
		el.textContent="St. Tib's Day, "+yold+" YOLD";
		return;
	}
	var seasons=["Chaos","Discord","Confusion","Bureaucracy","Aftermath"];
	var weekdays=["Sweetmorn","Boomtime","Pungenday","Prickle-Prickle","Setting Orange"];
	var d=Math.floor((Date.UTC(year,matrix,day)-Date.UTC(year,0,1))/86400000)+1;
	if(isLeapYear(year)&&matrix>=2)d-=1;
	var idx=d-1;
	el.textContent=weekdays[idx%5]+", "+seasons[Math.floor(idx/73)]+" "+(idx%73+1)+" \u00b7 "+yold+" YOLD";
}
renderDiscordianDate();
setInterval(renderDiscordianDate,60000);
