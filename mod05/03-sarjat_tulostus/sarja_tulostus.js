'use strict';

const searchForm = document.querySelector('#search-form');

const resultsDiv = document.querySelector("#results");

searchForm.addEventListener("submit", async function (evt) {
    
    evt.preventDefault();
    
    const value_from_input = document.querySelector("input[name=q]").value;
    try {
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${value_from_input}`);
        const jsonData = await response.json(); 
        
        resultsDiv.innerHTML = '';

        jsonData.forEach(tvShow => {

            const article = document.createElement('article');

            const name = document.createElement('h2');
            name.textContent = tvShow.show.name;

            const link = document.createElement('a');
            link.href = tvShow.show.url;
            link.target = '_blank';
            link.textContent = 'Lisätietoja sarjasta';

            const image = document.createElement('img');
            image.src = tvShow.show.image?.medium || '';
            image.alt = tvShow.show.name;

            const summary = document.createElement('div');
            summary.innerHTML = tvShow.show.summary || '';

            article.appendChild(name);
            article.appendChild(link);
            article.appendChild(image);
            article.appendChild(summary);

            resultsDiv.appendChild(article);
        });
      
        console.log(jsonData); 
    } catch (error) {
        console.log(error.message);
    }
  });