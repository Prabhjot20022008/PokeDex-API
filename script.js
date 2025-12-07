const btn = document.querySelector("#btn");
const baseURL = "https://pokeapi.co/api/v2/pokemon/";
const input = document.querySelector("#input");
const pokeGo = document.querySelector(".poke-go");
const loader = document.querySelector(".loader");
const output =  document.querySelector(".output");
const pokeName = document.querySelector("#poke-name");  
const pokeHeight = document.querySelector("#poke-height");
const pokeWeight = document.querySelector("#poke-weight");
const pokeType = document.querySelector("#poke-type");
const pokeAbilities = document.querySelector("#poke-abilities");
const pokeImg = document.querySelector("#poke-img");

const heightConv = (height) =>{
    if(height<1){
        return `${height*100} cm`;
    }
    else{
        return `${height} m`;
    }
}

const weightConv = (weight) =>{
    if(weight<1){
        return `${weight*1000} g`;
    }
    else{
        return `${weight} kg`;
    }
}
btn.addEventListener('click',async () => {{
    console.log('Button clicked');
    let inputValue = input.value.toLowerCase();
    console.log(`Input value: ${inputValue}`);
    pokeGo.classList.add("hide");
    loader.classList.remove("hide");
    output.classList.add("hide");

    if(inputValue===""){
        pokeGo.classList.remove("hide");
        loader.classList.add("hide");
        output.classList.add("hide");
        alert("Enter a valid Pokemon name");
        return;
    }

    else{
        try{
            let URL = `${baseURL}${inputValue}`;
            const response = await fetch(URL);
            console.log(response);
            const data = await response.json();
            console.log(data);

            let nameVal = data.name[0].toUpperCase() + data.name.slice(1); // Capitalize the first letter
            let heightVal = heightConv(data.height / 10); // Convert to meters
            let weightVal= weightConv(data.weight / 10); // convert to kg
            let type = data.types[0].type.name; // get the first type
            let typeVal = type[0].toUpperCase() + type.slice(1); // Capitalize the first letter of type
            let abilitiesVal = data.abilities.map(ability => {
                ability.ability.name;
                return ability.ability.name[0].toUpperCase() + ability.ability.name.slice(1);
            }).join(", "); // get all abilities
            let imageVal = data.sprites.front_default; // get the front image

            console.log(nameVal);  // name
            console.log(heightVal);  // height
            console.log(weightVal); // weight
            console.log(typeVal);   // type
            console.log(abilitiesVal); // Abilities
            console.log(imageVal);  // Image URL 
            
            // output.style.backgroundImage = `url(${pokeImage})`;

            setTimeout(() => {
                pokeGo.classList.add("hide");
                loader.classList.add("hide");   
                output.classList.remove("hide");
                // Update the output section with the fetched data
                pokeImg.src = imageVal;
                pokeName.textContent = nameVal;
                pokeHeight.textContent = `Height: ${heightVal}`;    
                pokeWeight.textContent = `Weight: ${weightVal}`;
                pokeType.textContent = `Type: ${typeVal}`;
                pokeAbilities.textContent = `Abilities: ${abilitiesVal}`;
            },2500);
        }
        catch(err){
            console.log(err);
            alert("Pokemon not found, please try again with a valid name.");
            pokeGo.classList.remove("hide");
            loader.classList.add("hide");
            output.classList.add("hide");
        }
    }
}});