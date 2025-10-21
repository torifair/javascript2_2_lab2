(function () {
  const example = document.getElementById('example')
  const cw1 = document.getElementById('cw1')
  const cw2 = document.getElementById('cw2')
  const cw3 = document.getElementById('cw3')
  const answer = document.getElementById('answer')

  example.addEventListener("click", function () {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(array => {
        console.log(array)
        answer.innerHTML = JSON.stringify(array);
      })
  })

  cw1.addEventListener("click", function () {
    answer.textContent = "Loading…";

    setTimeout(() => {
      fetch('https://jsonplaceholder.typicode.com/posts')
        .then(response => response.json())
        .then(posts => {
          console.log(posts);

          const htmlList = `
            <ul>
              ${posts.map(post => `
                <li>
                  <strong>${post.title}</strong><br>
                  ${post.body}
                </li>
              `).join('')}
            </ul>
          `;

          answer.innerHTML = htmlList;
        })
        .catch(error => {
          console.error('Błąd podczas pobierania postów:', error);
          answer.innerHTML = `<p style="color:red;">Błąd wczytywania danych</p>`;
        });
    }, 500);
  });

  cw2.addEventListener("click", function () {
    answer.textContent = "Loading…";

    fetch('https://jsonplaceholder.typicode.com/posts/1')
      .then(response => response.json())
      .then(post => {
        console.log(post);

        const htmlPost = `
          <div>
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            <small>User ID: ${post.userId} | Post ID: ${post.id}</small>
          </div>
        `;

        answer.innerHTML = htmlPost;
      })
      .catch(error => {
        console.error('Błąd podczas pobierania posta:', error);
        answer.innerHTML = `<p style="color:red;">Błąd wczytywania danych</p>`;
      });
  });

  cw3.addEventListener("click", function () {
    answer.textContent = "Processing…";

    const newPost = {
      title: "Nowy post testowy",
      body: "To jest treść nowego posta wysłanego metodą POST.",
      userId: 1
    };

    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=UTF-8"
      },
      body: JSON.stringify(newPost)
    })
      .then(response => response.json())
      .then(data => {
        console.log("Odpowiedź serwera:", data);

        answer.innerHTML = `<p>Dodano nowy post o ID = <strong>${data.id}</strong></p>`;
      })
      .catch(error => {
        console.error("Błąd przy wysyłaniu posta:", error);
        answer.innerHTML = `<p>Wystąpił błąd podczas dodawania posta</p>`;
      });
  });

})();
