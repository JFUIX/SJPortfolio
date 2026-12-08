(function(){
  var form=document.getElementById('enquiry-form');
  if(!form)return;
  var steps=Array.from(form.querySelectorAll('.wizard-step'));
  var progress=form.querySelector('.wizard-progress');
  var error=form.querySelector('#wizard-error');
  var current=0;
  function showStep(index){
    current=index;
    steps.forEach(function(step,i){step.hidden=i!==index;step.classList.toggle('active',i===index)});
    Array.from(progress.children).forEach(function(dot,i){dot.classList.toggle('active',i<=index)});
    progress.setAttribute('aria-label','Step '+(index+1)+' of 3');
    error.textContent='';
    var heading=steps[index].querySelector('h3');
    if(heading)heading.focus();
  }
  function validateStep(){
    var required=steps[current].querySelectorAll('[required]');
    for(var i=0;i<required.length;i++){
      var field=required[i];
      if(field.type==='radio'){
        var group=steps[current].querySelectorAll('input[name="'+field.name+'"]');
        if(!Array.from(group).some(function(item){return item.checked})){
          error.textContent='Please choose an option to continue.';
          group[0].focus();
          return false;
        }
        break;
      }
      if(!field.checkValidity()){
        field.reportValidity();
        field.focus();
        return false;
      }
    }
    return true;
  }
  form.querySelectorAll('.wizard-next').forEach(function(button){
    button.addEventListener('click',function(){if(validateStep())showStep(Math.min(current+1,2))});
  });
  form.querySelectorAll('.wizard-back').forEach(function(button){
    button.addEventListener('click',function(){showStep(Math.max(current-1,0))});
  });
  form.addEventListener('submit',function(event){
    event.preventDefault();
    if(current!==2||!validateStep())return;
    var value=function(selector){var field=form.querySelector(selector);return field?field.value.trim():''};
    var selected=function(name){var field=form.querySelector('input[name="'+name+'"]:checked');return field?field.value:'Not provided'};
    var name=value('#n'),email=value('#e');
    var lines=[
      'Hello Seren, I’d like to discuss a project.',
      '',
      'Service: '+selected('service'),
      'Goal: '+selected('goal'),
      'Additional context: '+(value('#project-notes')||'Not provided'),
      '',
      'Name: '+name,
      'Email: '+email,
      'Phone / WhatsApp: '+(value('#phone')||'Not provided'),
      'Business / website: '+(value('#b')||'Not provided')
    ];
    var url='https://wa.me/18202008747?text='+encodeURIComponent(lines.join('\n'));
    window.location.href=url;
  });
  showStep(0);
})();