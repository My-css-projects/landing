// fetch api 
let ul = document.getElementById('ul');

    function show(apiFetching) {
      if (Array.isArray(apiFetching) && apiFetching.length > 0) {
        ul.innerHTML = apiFetching.map((item) => {
            let fakePrice = Math.floor(Math.random()*80)+1;
            let detail = ['vaporware iPhone mumblecore selvage raw denim slow-carb leggings gochujang helvetica man braid jianbing. Marfa thundercats',
    'ombucha chillwave fanny pack 3 wolf moon street art photo booth before they sold out organic viral.','on it tumblr kickstarter thundercats migas everyday carry squid palo santo leggings. Food truck truffaut'
    ,'carry jianbing normcore freegan. Viral single-origin coffee live-edge, pork belly cloud bread iceland put a bird'
]
let random = Math.floor(Math.random()*detail.length);
let need = detail[random];

          return `
            <li>
              <img src="${item.image}" alt="${item.name}">
              <h3>${item.name} : $${fakePrice}</h3>
              <p> ${need}</p>
            </li>
          `;
        }).join("");
      }
    }

    async function apiFetching() {
      try {
        const apiUrl = "https://dummyjson.com/recipes";
        let getApi = await fetch(apiUrl);
        let realData = await getApi.json();
        console.log(realData);
        show(realData.recipes);
      } catch (err) {
        console.log(err);
      }
    }

    apiFetching();
