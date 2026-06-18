    function showProduct(img,title,price,gramm,calories,info){
        document.getElementById("modalImg").src=img;
        document.getElementById("modalTitle").innerText=title;
        document.getElementById("modalPrice").innerText=price;
        document.getElementById("modalGramm").innerText=gramm;
        document.getElementById("modalCalories").innerText=calories;
        document.getElementById("modalInfo").innerText=info;

        document.getElementById("productModal").style.display="flex";
    }
    function closeModal(){
        document.getElementById("productModal").style.display="none";
    }
    function goToContact(){
        document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
        });
    }