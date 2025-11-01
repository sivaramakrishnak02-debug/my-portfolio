const sr=Scrollreveal(
{
	distance: '60px',
	duration: 2500,
	delay: 400,
	reset: true
})
s.reveal('.tex',{delay:200,origin:'top'})
/*<!--
let regex = /^[a-zA-Z]+$/;
				if(uname.test(regex)){ 
					document.getElementById("umsg").innerHTML="";
					return true;}
				else{
				document.getElementById("umsg").innerHTML="enter only alphabets";
				return false;} 
				
				
				
				
				
				
				
				
				
				
				<script type="text/javascript">
			function fun1()
			{
			  let n=document.getElementById("username").value;
			  if(n==""){
				document.getElementById("umsg").innerHTML="*this field required";				 
				document.getElementById("umsg").style.color="red";
				return false;
			  }
			  else{
				document.getElementById("umsg").innerHTML="";
				return true;
			  }
			}
			function fun2()
			{
			  let n=document.getElementById("fname").value;
			  if(n==""){
				document.getElementById("fmsg").innerHTML="*this field required";				 
				document.getElementById("fmsg").style.color="red";
				return false;
			  }
			  else{
				document.getElementById("fmsg").innerHTML="";
				return true;
			  }
			}
			function fun3()
			{
			  let n=document.getElementById("lname").value;
			  if(n==""){
				document.getElementById("lmsg").innerHTML="*this field required";				 
				document.getElementById("lmsg").style.color="red";
				return false;
			  }
			  else{
				document.getElementById("lmsg").innerHTML="";
				return true;
			  }
			}
			
			
			function fun4()
			{
			  let n=document.getElementById("email").value;
			  if(n==""){
				document.getElementById("emsg").innerHTML="*this field required";				 
				document.getElementById("emsg").style.color="red";
				return false;
			  }
			  else{
				document.getElementById("emsg").innerHTML="";
				return true;
			  }
			}
			function fun5()
			{
			  let n=document.getElementById("psw").value;
			  if(n==""){
				document.getElementById("pmsg").innerHTML="*this field required";				 
				document.getElementById("pmsg").style.color="red";
				return false;
			  }
			  else{
				document.getElementById("pmsg").innerHTML="";
				return true;
			  }
			}
			function fun6()
			{
			  let n=document.getElementById("psw1").value;
			  if(n==""){
				document.getElementById("rpmsg").innerHTML="*this field required";				 
				document.getElementById("rpmsg").style.color="red";
				return false;
			  }
			  else{
				document.getElementById("rpmsg").innerHTML="";
				return true;
			  }
			}
			function fun7()
			{
			  let n=document.getElementById("phn").value;
			  if(n==""){
				document.getElementById("pnmsg").innerHTML="*this field required";				 
				document.getElementById("pnmsg").style.color="red";
				return false;
			  }
			  else{
				document.getElementById("pnmsg").innerHTML="";
				return true;
			  }
			}
			function validation(){
				let uname=document.getElementById("username").value;
				let ps=document.getElementById("psw").value;
				let ps1=document.getElementById("psw1").value;
				let num=document.getElementById("phn").value;
				
				
				let n=document.getElementById("username").value;
			  if(n==""){
				document.getElementById("umsg").innerHTML="*this field required";				 
				document.getElementById("umsg").style.color="red";
				return false;
			  }
			  else{
				document.getElementById("umsg").innerHTML="";
				return true;
			  }
			  let n=document.getElementById("fname").value;
			  if(n==""){
				document.getElementById("fmsg").innerHTML="*this field required";				 
				document.getElementById("fmsg").style.color="red";
				return false;
			  }
			  else{
				document.getElementById("fmsg").innerHTML="";
				return true;
			  }
			  let n=document.getElementById("lname").value;
			  if(n==""){
				document.getElementById("lmsg").innerHTML="*this field required";				 
				document.getElementById("lmsg").style.color="red";
				return false;
			  }
			  else{
				document.getElementById("lmsg").innerHTML="";
				return true;
			  }
			  let n=document.getElementById("email").value;
			  if(n==""){
				document.getElementById("emsg").innerHTML="*this field required";				 
				document.getElementById("emsg").style.color="red";
				return false;
			  }
			  else{
				document.getElementById("emsg").innerHTML="";
				return true;
			  }
			   let n=document.getElementById("psw").value;
			  if(n==""){
				document.getElementById("pmsg").innerHTML="*this field required";				 
				document.getElementById("pmsg").style.color="red";
				return false;
			  }
			  else{
				document.getElementById("pmsg").innerHTML="";
				return true;
			  }
			  let n=document.getElementById("psw1").value;
			  if(n==""){
				document.getElementById("rpmsg").innerHTML="*this field required";				 
				document.getElementById("rpmsg").style.color="red";
				return false;
			  }
			  else{
				document.getElementById("rpmsg").innerHTML="";
				return true;
			  }
			  let n=document.getElementById("phn").value;
			  if(n==""){
				document.getElementById("pnmsg").innerHTML="*this field required";				 
				document.getElementById("pnmsg").style.color="red";
				return false;
			  }
			  else{
				document.getElementById("pnmsg").innerHTML="";
				return true;
			  }
			  
				<!--letters checking -->
				 
				if(isNaN(uname)){ 
					document.getElementById("umsg").innerHTML="enter only alphabets";
				document.getElementById("umsg").style.color="red";
				return false;}
				else{
				document.getElementById("umsg").innerHTML="";
				 
				return true;} 
				 
				 
				<!--password matching -->
				if(ps==ps1)
				{
					 document.getElementById("rpmsg").innerHTML="";
					 return true;
				}
				 else
				 {
				   document.getElementById("rpmsg").innerHTML="*Not Matched";
				   document.getElementById("rpmsg").style.color="red";
				   return false;
				 }
				 <!--number checking -->
				 
				 if((isNaN(num))||(num=="")){
					document.getElementById("pnmsg").innerHTML="*enter only digits";
					document.getElementById("pnmsg").style.color="red";
					return false;
				 }
				 else{
				 document.getElementById("pnmsg").innerHtML=" ";
					return true;
				 }
				 if(num.length==10)
				 	 document.getElementById("pnmsg").innerHtML=" ";
					 else{
					 document.getElementById("pnmsg").innerHTML="*must be 10 numbers";
					document.getElementById("pnmsg").style.color="red";
					return false;
					}

				 
			}
	 
	
	
	
	
	
	
	
	document.getElementById("username").addEventListener("onmouseover",ucheck());
				document.getElementById("phn").addEventListener("onclick",phcheck());
				document.getElementById("phngjg").addEventListener("onclick",pncheck());
				document.getElementById("psw").addEventListener("onclick",pswcheck());
				
				 
				let n=document.getElementById("username").value;
			    if(n==""){
				document.getElementById("umsg").innerHTML="*this field required";				 
				document.getElementById("umsg").style.color="red";
				return false;
			    }
			  else{
				document.getElementById("umsg").innerHTML="";
				return true;
			  }
			  
			  
				 //letters checking -->
				function ucheck(event){
				if(isNaN(uname)){ 
					document.getElementById("umsg").innerHTML="";
				 
				return true;}
				else{
				 document.getElementById("umsg").innerHTML="enter only alphabets";
				document.getElementById("umsg").style.color="red";
				return false;} 
				}
				 
				//password matching -->
				function pswcheck(){
				if(ps==ps1)
				{
					 document.getElementById("rpmsg").innerHTML="";
					 return true;
				}
				 else
				 {
				   document.getElementById("rpmsg").innerHTML="*Not Matched";
				   document.getElementById("rpmsg").style.color="red";
				   return false;
				 }
				 }
				 //number checking -->(
				 if(num==""){
				    document.getElementById("pnmsg").innerHTML="*enter only digits";
					document.getElementById("pnmsg").style.color="red";
					return false;
					}
				 function phcheck(){
				 if(isNaN(num)){
					document.getElementById("pnmsg").innerHTML="*enter only digits";
					document.getElementById("pnmsg").style.color="red";
					return false;
				 }
				 else{
				 document.getElementById("pnmsg").innerHtML=" ";
					return true;
				 }
				 }
				 if(num.length==10)
				 {
				 	 document.getElementById("pnmsg").innerHtML=" ";
					 }
					 else{
					 document.getElementById("pnmsg").innerHTML="*must be 10 numbers";
					document.getElementById("pnmsg").style.color="red";
					return false;
					}







//codde 
form.addEventListener('submit',(e)=>{
			    e.preventDefault();
				validation();
			});
  
			function validation(){
					//username checking
					let unameval=uname.value.trim();
					if(unameval==""){
						 document.getElementById("umsg").innerHTML="*this field required";				 
						 document.getElementById("umsg").style.color="red";
					}
					 
					else if(!isNaN(unameval)){
						 document.getElementById("umsg").innerHTML="*enter alphabets only";				 
						 document.getElementById("umsg").style.color="red";
					}
					else
					{
						document.getElementById("umsg").innerHTML="";
						 
						return true;
						 
					}
					
					let lnameval=lname.value.trim();
					if(lnameval==""){
						 document.getElementById("lmsg").innerHTML="*this field required";				 
						 document.getElementById("lmsg").style.color="red";
					}
					 
					else if(!isNaN(lnameval)){
						 document.getElementById("lmsg").innerHTML="*enter alphabets only";				 
						 document.getElementById("lmsg").style.color="red";
					}
					else
					{
						document.getElementById("lmsg").innerHTML="";
						return true;
						 
					}
					
					let fnameval=fname.value.trim();
					if(fnameval==""){
						 document.getElementById("fmsg").innerHTML="*this field required";				 
						 document.getElementById("fmsg").style.color="red";
					}
					 
					else if(!isNaN(fnameval)){
						 document.getElementById("fmsg").innerHTML="*enter alphabets only";				 
						 document.getElementById("fmsg").style.color="red";
					}
					else
					{
						document.getElementById("fmsg").innerHTML="";
						return true;
						 
					}
					
					//phn number checking
					let phnval=phn.value.trim();
					if(phnval==""){
						 document.getElementById("pnmsg").innerHTML="*this field required";				 
						 document.getElementById("pnmsg").style.color="red";
					}
					 
					else if(isNaN(phnval)){
						 document.getElementById("pnmsg").innerHTML="*enter numbers only";				 
						 document.getElementById("pnmsg").style.color="red";
					}
					else if(phnval.length!=10)
					{
						document.getElementById("pnmsg").innerHTML="*numbers exactly 10 numbers like 1234567898";				 
						document.getElementById("pnmsg").style.color="red";
					}
					else
					{
						document.getElementById("pnmsg").innerHTML="";
						return true;
						 
					}
					
					//password checking
					let pswval=psw.value.trim();
					if(pswval==""){
						 document.getElementById("pmsg").innerHTML="*this field required";				 
						 document.getElementById("pmsg").style.color="red";
					}
					 
					else
					{
						document.getElementById("pmsg").innerHTML="";
						return true;
						 
					}
					let psw1val=psw1.value.trim();
					if(psw1val==""){
						 document.getElementById("rpmsg").innerHTML="*this field required";				 
						 document.getElementById("rpmsg").style.color="red";
					}
					else if(pswval!=psw1val)
					{
						document.getElementById("rpmsg").innerHTML="*Not Matched";				 
						 document.getElementById("rpmsg").style.color="red";
					}
					else
					{
						document.getElementById("pnmsg").innerHTML="";
						return true;
						 
					}*/
