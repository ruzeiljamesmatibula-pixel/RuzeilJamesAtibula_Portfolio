//didn't know you couldn't place this head 

const home = document.getElementById('home-button');
const gohome = document.getElementById('section-one');

home.addEventListener("click", function(){
    gohome.scrollIntoView({behavior:"smooth"});
});

const skills = document.getElementById('skills-button');
const goskills = document.getElementById('section-two');

skills.addEventListener("click", function(){
    goskills.scrollIntoView({behavior:"smooth"});
});

const projects = document.getElementById('projects-button');
const goprojects = document.getElementById('section-three');

projects.addEventListener("click", function(){
    goprojects.scrollIntoView({behavior:"smooth"});
});

const contact = document.getElementById('contact-button');
const gocontact = document.getElementById('section-four');

contact.addEventListener("click", function(){
    gocontact.scrollIntoView({behavior:"smooth"});
});






const preview = document.getElementById("preview");
const previewImg = document.getElementById("previewImg");

document.querySelectorAll(".mga-container-ng-project img").forEach(img => {
    img.onclick = function() {
        previewImg.src = this.src;
        preview.style.display = "flex";
    };
});

document.getElementById("closePreview").onclick = function() {
    preview.style.display = "none";
};