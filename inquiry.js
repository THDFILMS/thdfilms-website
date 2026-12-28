'use strict';
const params=new URLSearchParams(location.search),market=params.get('market');
if(['Chicago','Texas','New Mexico','Colorado','Mexico','Other / remote'].includes(market))document.getElementById('market').value=market;
if(params.get('service')==='dealership')document.getElementById('service').value='Dealership advertising';
const packages={essential:'Essential — $995/month',growth:'Growth — $1,995/month',premier:'Premier — $3,495/month',custom:'Custom Video Production — starting at $750'};const requestedPackage=params.get('package');const packageField=document.getElementById('package');if(packageField&&Object.hasOwn(packages,requestedPackage)){packageField.value=packages[requestedPackage];const service=document.getElementById('service');const desired=requestedPackage==='custom'?'Brand video or commercial':'Dealership social media management';if(Array.from(service.options).some(o=>o.value===desired))service.value=desired;}
const form=document.getElementById('inquiry-form'),status=document.getElementById('email-status'),submit=document.getElementById('submit-inquiry'),fallback=document.getElementById('inquiry-fallback'),copy=document.getElementById('copy-inquiry'),emailFallback=document.getElementById('email-inquiry');
const labels={name:'Full name',email:'Work email',company:'Company / dealership',phone:'Phone',market:'Market',service:'Service / project',package:'Selected package',timing:'Timeframe',budget:'Budget',details:'Details',website:'Website / social media'};
let message='';
form.addEventListener('submit',async e=>{
 e.preventDefault(); if(submit.disabled||!form.reportValidity())return;
 const data=new FormData(form);message=Array.from(data.entries()).filter(([key,value])=>labels[key]&&String(value).trim()).map(([key,value])=>labels[key]+': '+value).join('\n\n');
 submit.disabled=true;submit.textContent='Submitting…';fallback.hidden=true;status.className='notice';status.textContent='Sending your inquiry…';
 const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),20000);
 try{
  const response=await fetch('https://formsubmit.co/ajax/info@thdfilms.com',{method:'POST',headers:{'Accept':'application/json','Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(data)),signal:controller.signal});
  const result=await response.json();
  if(!response.ok||!(result.success===true||result.success==='true'))throw new Error('Submission not confirmed');
  form.reset();status.className='notice status-success';status.textContent='Thank you! Your inquiry has been submitted. Our team will be in touch.';submit.textContent='Submit another inquiry';
 }catch(error){
  status.className='notice status-error';status.textContent='We could not confirm your submission. Your information is still here. Please try again or use the direct email option below.';fallback.hidden=false;submit.textContent='Retry Submission';
 }finally{clearTimeout(timer);submit.disabled=false}
});
copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message);status.textContent='Inquiry details copied. You can paste them into an email to info@thdfilms.com.'}catch{status.textContent='Copying is unavailable. You can use the direct email option.'}});
emailFallback.addEventListener('click',()=>{location.href='mailto:info@thdfilms.com?subject='+encodeURIComponent(document.title.split(' | ')[0]+' — THD MEDIA')+'&body='+encodeURIComponent(message)});
