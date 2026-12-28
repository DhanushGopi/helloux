(()=>{
const FORM_URL='https://forms.gle/kdvNaX3GBDLFLCrC8'; // paste the Google Form link here
const b=document.getElementById('gform'),s=b.parentNode.querySelector('.soon');
b.addEventListener('click',()=>{
  if(!FORM_URL){s.textContent='The form link will be added soon.';return}
  const a=document.createElement('a');a.href=FORM_URL;a.target='_blank';a.rel='noopener';a.click();
});
})();
