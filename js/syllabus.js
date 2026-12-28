// on phones, start with modules closed so the contents are easy to scan
if(matchMedia('(max-width:767px)').matches)document.querySelectorAll('.mod').forEach(d=>d.open=false);
