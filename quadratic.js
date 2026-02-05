let mcq = {
q: "What is the degree of a quadratic equation?",
options: ["1","2","3","4"],
answer: 1,
reason: "Highest power is 2"
};

document.getElementById("q").innerText = mcq.q;

function check(i){
if(i===mcq.answer){
res.innerText="Correct ✅";
}else{
res.innerText="Wrong ❌";

let mistakes = JSON.parse(localStorage.getItem("mistakes")) || [];
mistakes.push({
q: mcq.q,
your: mcq.options[i],
correct: mcq.options[mcq.answer],
why: mcq.reason
});
localStorage.setItem("mistakes",JSON.stringify(mistakes));
}
}

function show(){
ans.style.display="block";
}

function saveChapter(){
localStorage.setItem("lastPage","quadratic-equations.html");
alert("Progress Saved");
}
