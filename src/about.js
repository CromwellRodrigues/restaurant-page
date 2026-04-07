export default function loadAbout() {

    const content = document.getElementById("content");
    const aboutSection = document.createElement("section");
    aboutSection.className = "py-12";   
    const aboutHeading = document.createElement("h2");
    aboutHeading.className = "text-3xl font-semibold text-center  mb-8 uppercase tracking-wide text-yellow-400";
    aboutHeading.textContent = "About Us";
    aboutSection.appendChild(aboutHeading);
    content.appendChild(aboutSection);

    const aboutDesc = document.createElement("p");
    aboutDesc.className = "text-lg text-zinc-300 mb-6 w-9/12 mx-auto max-w-[1400px] text-center leading-8 tracking-wide";
    aboutDesc.textContent = "At The Gourmand, we are passionate about delivering an exceptional dining experience that tantalizes your taste buds and leaves you craving for more. Our culinary team is dedicated to crafting exquisite dishes using the freshest ingredients sourced from local farms and markets. We believe in the art of gastronomy, where every plate is a masterpiece that combines flavors, textures, and presentation to create a symphony of taste. Whether you're joining us for a romantic dinner, a family celebration, or a casual meal with friends, we strive to provide impeccable service and an inviting atmosphere that makes every visit memorable. Join us on a culinary journey that celebrates the joy of food and the pleasure of dining at The Gourmand.";
    aboutSection.appendChild(aboutDesc);



}
