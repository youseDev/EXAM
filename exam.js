const hiiEL =document.querySelector('#hii')

onscroll=_=>{
  if(scrollY > 100){
    hiiEL.classList.add('cho')
  
  }else{
      hiiEL.classList.remove('cho')

  }
}