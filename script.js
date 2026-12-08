(function(){
  var form=document.getElementById('enquiry-form');
  if(!form)return;
  var steps=Array.from(form.querySelectorAll('.enquiry-step'));
  var progress=form.querySelector('.enquiry-progress');
  var error=form.querySelector('.enquiry-error');
  var current=0;
  function showStep(index){
    current=index;
    steps.forEach(function(step,i){step.hidden=i!==index;});
    Array.from(progress.children).forEach(function(dot,i){dot.classList.toggle('is-active',i<=index);});
    progress.setAttribute('aria-label','Question '+(index+1)+' of 3');
    error.textContent='';
    var heading=steps[index].querySelector('h3');
    if(heading)heading.focus();
  }
  function selected(name){
    var choice=form.querySelector('input[name="'+name+'"]:checked');
    return choice?choice.value:'';
  }
  function validateCurrent(){
    if(current===0&&!selected('service')){
      error.textContent='Please choose the service you need.';
      form.querySelector('input[name="service"]').focus();
      return false;
    }
    if(current===1&&!selected('stage')){
      error.textContent='Please choose the stage of your project.';
      form.querySelector('input[name="stage"]').focus();
      return false;
    }
    if(current===2){
      var name=form.querySelector('#enquiry-name');
      var phone=form.querySelector('#enquiry-whatsapp');
      if(!name.value.trim()){error.textContent='Please enter your name.';name.focus();return false;}
      if(!phone.value.trim()){error.textContent='Please enter your WhatsApp number.';phone.focus();return false;}
      if(!phone.checkValidity()){error.textContent='Please check your WhatsApp number.';phone.reportValidity();phone.focus();return false;}
    }
    return true;
  }
  form.querySelectorAll('.enquiry-next').forEach(function(button){
    button.addEventListener('click',function(){if(validateCurrent())showStep(Math.min(current+1,2));});
  });
  form.querySelectorAll('.enquiry-back').forEach(function(button){
    button.addEventListener('click',function(){showStep(Math.max(current-1,0));});
  });
  form.addEventListener('submit',function(event){
    event.preventDefault();
    if(current!==2||!validateCurrent())return;
    var name=form.querySelector('#enquiry-name').value.trim();
    var phone=form.querySelector('#enquiry-whatsapp').value.trim();
    var message=[
      'Hi, I’d like to discuss a project.',
      '',
      'What I need: '+selected('service'),
      'Project stage: '+selected('stage'),
      '',
      'Name: '+name,
      'WhatsApp: '+phone
    ].join('\n');
    window.location.href='https://wa.me/18202008747?text='+encodeURIComponent(message);
  });
  form.querySelectorAll('input[type="radio"]').forEach(function(input){
    input.addEventListener('change',function(){error.textContent='';});
  });
  showStep(0);
})();