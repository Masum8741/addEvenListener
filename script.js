const forAlert = document.getElementById('forAlert');
forAlert.addEventListener('click',function makeAlert(){
    alert('Hello Alert')
});

const makeGreen = document.getElementById('makeGreen');
makeGreen.addEventListener('click', function () {
    document.body.style.backgroundColor ='green'
});

const chappa = document.getElementById('chappa');
chappa.addEventListener('click', function () {
    document.getElementById('heda').innerText ="Heda dao"
})

const forUpdate = document.getElementById('forUpdate');
forUpdate.addEventListener('click', function () {
  const  inputt = document.getElementById('inputt');
  const inputtvalue = inputt.value;

  console.log(inputt.value);
  const showing = document.getElementById('showing').innerText = inputtvalue;
  
})