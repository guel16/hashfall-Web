      /* 01 e 02 */
      const formLogin = document.getElementById('login');
      const inputHeroi = document.getElementById('heroi');

      formLogin.addEventListener('submit', (event) => {
          /* 01 */
          event.preventDefault();
          alert('O formulário foi bloqueado!');

          /* 02 */
          console.log(inputHeroi.value);
      });

      /* 03 */
      const formIdade = document.getElementById('form-idade');
      const inputIdade = document.getElementById('idade');
      const msgIdade = document.getElementById('mensagem-idade');

      formIdade.addEventListener('submit', (event) => {
          event.preventDefault();
          
          if (Number(inputIdade.value) < 18) {
              msgIdade.innerText = "Acesso Negado: Muito jovem";
          } else {
              msgIdade.innerText = "Acesso Permitido";
          }
      });

      /* 04 */
      const formSenha = document.getElementById('form-senha');
      const senha1 = document.getElementById('senha1');
      const senha2 = document.getElementById('senha2');

      formSenha.addEventListener('submit', (event) => {
          event.preventDefault();

          if (senha1.value !== senha2.value) {
              senha1.style.border = "2px solid red";
              senha2.style.border = "2px solid red";
              alert("As senhas não coincidem!");
          } else {
              senha1.style.border = "";
              senha2.style.border = "";
          }
      });