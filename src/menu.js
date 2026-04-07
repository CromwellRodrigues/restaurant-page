import foodImage from './food2.jpg';


export default function loadMenu() {

    // content > main section > menuheading-h2 + menuItems-div > menuItem-div*3 > menuItemHeading-h3 + menuItemDesc-p
    const content = document.getElementById("content");

    const menuSection = document.createElement("section");
    menuSection.className = "py-12";

    const menuHeading = document.createElement("h2");
    menuHeading.className = "text-3xl font-semibold text-center text-yellow-400 mb-8 uppercase tracking-wide";
    menuHeading.textContent = "Our Menu";

    menuSection.appendChild(menuHeading);

    content.appendChild(menuSection);

    const menuCat = document.createElement("div");
    menuCat.className = "flex flex-col gap-8";
    menuSection.appendChild(menuCat);

    const breakfastCat = document.createElement("div");
    breakfastCat.className = " p-6 rounded shadow-md items-center";

    const breakfastHeading = document.createElement("h3");
    breakfastHeading.className = "bg-white/10 p-4 text-2xl font-semibold mb-4 text-zinc-200 w-9/12 mx-auto max-w-[1400px] text-center uppercase tracking-wide";
    breakfastHeading.textContent = "Breakfast";
    breakfastCat.appendChild(breakfastHeading);
    menuCat.appendChild(breakfastCat);

    const categoryBreakfast = ["Poached Smoked Haddock", "Scottish Smoked Salmon", "Hot Potato Crisps", "Fresh Focaccia", "Honey-Toasted Granola", "Crushed Avocado on Sourdough Toast", "Free-Range Eggs Benedict", "Crispy Bacon and Egg Brioche", "Mushroom and Spinach Omelette", "Classic French Toast with Maple Syrup", "Caponata Shakshuka", "Lobster and Gruyère Quiche", "Chorizo and Potato Hash with Fried Egg", "Ricotta Pancakes with Berry Compote", "Smoked Salmon and Cream Cheese Bagel", "Huevos Rancheros with Black Beans and Salsa", "Banana and Nutella Crepes", "Eggs Florentine with Spinach and Hollandaise Sauce", "Sourdough Breakfast Sandwich with Egg, Bacon, and Cheese", "Shakshuka with Feta and Fresh Herbs"];

    const breakfastList = document.createElement("ul");
    categoryBreakfast.forEach((item) => {
        const breakfastItem = document.createElement("li");
        breakfastItem.textContent = item;
        breakfastItem.className = "text-lg text-zinc-300 mb-2 w-9/12 mx-auto max-w-[1400px] text-center tracking-wide";
        breakfastList.appendChild(breakfastItem);
    })

    breakfastCat.appendChild(breakfastList);
    
    
}