function myClicker() {
  console.log("function is running now!");
  
  // use the bootstrap modal component's javascript interface to initialize a modal
  let myoptions = { keyboard: false };
  let mymodal = new bootstrap.Modal(document.getElementById('modal1'), myoptions);
  // show the modal getElementById
  mymodal.show();
}

document.getElementById('button1').addEventListener('click', myClicker);