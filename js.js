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
