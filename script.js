function sendMessage(){

let input=document.getElementById("userInput").value;

let chatbox=document.getElementById("chatbox");

chatbox.innerHTML+="<p><b>You:</b> "+input+"</p>";

let reply="";

if(input.toLowerCase().includes("hello")){
reply="Hello! How can I help you?";
}

else if(input.toLowerCase().includes("study")){
reply="Remember to take breaks while studying!";
}

else if(input.toLowerCase().includes("bye")){
reply="Goodbye! Have a nice day!";
}

else{
reply="I'm still learning. Try something else.";
}

chatbox.innerHTML+="<p><b>Bot:</b> "+reply+"</p>";

document.getElementById("userInput").value="";
}
