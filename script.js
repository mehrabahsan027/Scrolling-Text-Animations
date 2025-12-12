




document.addEventListener("DOMContentLoaded", (event) => {

    function scrollText(){
        window.addEventListener('wheel', function (e){

            if (e.deltaY > 0) {
                gsap.to('#moving-text', {
                    transform:'translateX(-200%)',
                    duration:5,
                    
                    repeat:-1,
                    ease:'none'
            
                })
    
            }else {
                gsap.to('#moving-text', {
                    transform:'translateX(0%)',
                    duration:5,
                   
                    
                    repeat:-1,
                    ease:'none'
            
                })
    
            }
           
            
        })

    }

    scrollText()

   
    




   });