const Form=document.getElementById('simple-form');
Form.addEventListener('submit',(e)=>{
    e.preventDefault();

    const name=document.getElementById('name').value;
    const age=document.getElementById('age').value;
    const python=document.getElementById('python').checked;
    const javascript=document.getElementById('javascript').checked;

    let skills=[];
    if(python) skills.push('Python');
    if(javascript) skills.push('Javascript');

    let skillText="no programming language";
    if(skills.length===1) skillText=skills[0];
    if(skills.length===2) skillText=skills.join(' and ');

    document.getElementById("output").textContent=`My name is ${name}, I am ${age} years old and can code in ${skillText}.`

})