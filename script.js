var m=document.getElementById('menu');
if(m){m.addEventListener('click',function(){document.getElementById('links').classList.toggle('open')})}
function validateForm(e,id){
  e.preventDefault();
  var f=document.getElementById(id),out=f.querySelector('.msg'),bad=[];
  if(f.elements['name'].value.trim().length<3)bad.push('Please enter a name with at least 3 characters.');
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.elements['email'].value))bad.push('Please enter a valid email address.');
  if(f.elements['message']&&f.elements['message'].value.trim().length<10)bad.push('Your message must be at least 10 characters long.');
  if(bad.length){out.className='msg bad';out.textContent=bad.join(' ');}
  else{out.className='msg ok';out.textContent='Thank you, '+f.elements['name'].value.trim()+'! Your form has been received.';f.reset();}
}
