 import foodImage from "./food1.jpg";

// create function loadHome() 

   

export default  function loadHome() {


//  content > hero div > image + overlay div + textWrap > heading + heroDesc
    const content = document.getElementById("content");

    const hero = document.createElement("div");
    hero.className = "relative mt-0 h-[500px] overflow-hidden rounded "; 

    const image = document.createElement("img");
    image.src = foodImage;
    image.alt = "Delicious food";
    image.className = "absolute inset-0 w-full h-full object-cover ";

    const overlay = document.createElement("div");
    overlay.className = 'absolute inset-0 bg-black/70';

    const textWrap = document.createElement("div");
    textWrap.className =  "relative z-2 flex flex-col h-full items-center justify-center w-9/12 mx-auto max-w-[1400px]";

    const heading = document.createElement("h1");
    heading.className = "text-4xl font-bold text-center text-zinc-100";
    heading.textContent = "Welcome to The Gourmand";

    content.appendChild(hero);
    hero.appendChild(image);
    hero.appendChild(overlay);
    hero.appendChild(textWrap);


    textWrap.appendChild(heading)
  


    const heroDesc = document.createElement("p");
    heroDesc.className = "mt-6 text-center text-lg text-zinc-200 max-w-2xl mx-auto";
    heroDesc.textContent = "Experience the finest dining with our exquisite menu, crafted from the freshest ingredients and served in an elegant atmosphere. Join us for an unforgettable culinary journey at The Gourmand.  Our menus are refreshed on a weekly basis and serve food from around the world.";

    textWrap.appendChild(heroDesc);

  


}