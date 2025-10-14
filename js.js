  function buscarPersonaje() {
      let input = document.querySelector("#nombre");
      let resultado = document.querySelector("#resultado");
      let texto = input.value.trim();
      resultado.innerHTML = "";

      if (texto === "") {
        resultado.innerHTML = " Por favor escribí un nombre.";
        return;
      }

      fetch("https://www.swapi.tech/api/people")
        .then(res => res.json())
        .then(data => {
          let personajes = data.results;
          let encontrado = null;

          for (let i = 0; i < personajes.length; i++) {
            if (personajes[i].name === texto) { // búsqueda exacta, sin toLowerCase
              encontrado = personajes[i];
              break;
            }
          }

          if (encontrado) {
            fetch(`https://www.swapi.tech/api/people/${encontrado.uid}`)
              .then(res => res.json())
              .then(data => {
                let info = data.result.properties;
                resultado.innerHTML = `
                  <div class="personaje">
                    <h2>${info.name}</h2>
                    <p>Altura: ${info.height} cm</p>
                    <p>Peso: ${info.mass} kg</p>
                    <p>Color de pelo: ${info.hair_color}</p>
                    <p>Color de ojos: ${info.eye_color}</p>
                    <p>Año de nacimiento: ${info.birth_year}</p>
                  </div>
                `;
              });
          } else {
            resultado.innerHTML = " No se encontró ese personaje.";
          }
        });
    }

     function buscarNave() {
      let input = document.querySelector("#nombre");
      let resultado = document.querySelector("#resultado");
      let texto = input.value.trim();
      resultado.innerHTML = "";

      if (texto === "") {
        resultado.innerHTML = " Por favor escribí un nombre.";
        return;
      }

      fetch("https://swapi.dev/api/starships/")
        .then(res => res.json())
        .then(data => {
          let naves = data.results;
          let encontrada = null;

          for (let i = 0; i < naves.length; i++) {
            if (naves[i].name === texto) { 
              encontrada = naves[i];
              break;
            }
          }

          if (encontrada) {
            resultado.innerHTML = `
              <div class="nave">
                <h2>${encontrada.name}</h2>
                <p>Modelo: ${encontrada.model}</p>
                <p>Fabricante: ${encontrada.manufacturer}</p>
                <p>Coste en créditos: ${encontrada.cost_in_credits}</p>
                <p>Velocidad máxima atmosférica: ${encontrada.max_atmosphering_speed}</p>
                <p>Tripulación: ${encontrada.crew}</p>
                <p>Pasajeros: ${encontrada.passengers}</p>
              </div>
            `;
          } else {
            resultado.innerHTML = " No se encontró esa nave.";
          }
        });
    }

fetch("https://www.swapi.tech/api/people")
  .then(res => res.json())
  .then(data => {
    let personajes = data.results;

    personajes.forEach(personaje => {
      fetch(`https://www.swapi.tech/api/people/${personaje.uid}`)
        .then(res => res.json())
        .then(data => {
          let  p = data.result.properties;
          console.log(`${p.name} — Altura: ${p.height}`);
        });
    });
  });

