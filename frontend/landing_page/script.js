document.getElementById('takeTestBtn').addEventListener('click',()=>{
  window.location.href = '/test';
});

document.getElementById('year').textContent = new Date().getFullYear();
