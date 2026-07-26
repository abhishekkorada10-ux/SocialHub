function like(b){b.innerText=b.innerText.includes('Liked')?'❤ Like':'❤ Liked'}
function preview(e){const f=e.target.files[0];if(f){let i=document.getElementById('img');i.src=URL.createObjectURL(f);i.style.display='block';}}
