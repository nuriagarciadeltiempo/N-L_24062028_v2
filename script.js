/* =========================================================
   BODA NÚRIA & LUIS
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {


  /* =======================================================
     ELEMENTOS PRINCIPALES
     ======================================================= */

  const body = document.body;

  const header =
    document.querySelector(".site-header");

  const menuToggle =
    document.querySelector(".menu-toggle");

  const mainNav =
    document.querySelector(".main-nav");

  const gate =
    document.getElementById("invitation-gate");

  const openInvitationButton =
    document.getElementById("open-invitation");

  const reopenInvitationButton =
    document.getElementById("reopen-invitation");

  const footerReopenInvitationButton =
    document.getElementById("footer-reopen-invitation");


  /* =======================================================
     INVITACIÓ D'ENTRADA
     ======================================================= */

  let invitationAnimating = false;


  function showInvitation() {

    if (!gate) {
      return;
    }


    invitationAnimating = false;


    /*
     * Reiniciamos las clases para que
     * el sobre vuelva a aparecer cerrado.
     */

    gate.classList.remove(
      "is-hidden",
      "is-opening"
    );


    gate.style.display =
      "flex";


    /*
     * Forzamos un pequeño recalculado
     * antes de bloquear el scroll.
     */

    void gate.offsetWidth;


    body.classList.add(
      "gate-open"
    );


    /*
     * Cerramos el menú móvil si estaba abierto.
     */

    if (mainNav) {

      mainNav.classList.remove(
        "is-open"
      );

    }


    if (menuToggle) {

      menuToggle.classList.remove(
        "is-open"
      );

      menuToggle.setAttribute(
        "aria-expanded",
        "false"
      );

    }

  }



  function openInvitation() {

    if (
      !gate ||
      invitationAnimating
    ) {

      return;

    }


    invitationAnimating =
      true;


    /*
     * 1. Abre la solapa.
     * 2. La carta sube.
     */

    gate.classList.add(
      "is-opening"
    );


    /*
     * Después dejamos desaparecer
     * toda la pantalla de invitación.
     */

    window.setTimeout(
      () => {

        gate.classList.add(
          "is-hidden"
        );

        body.classList.remove(
          "gate-open"
        );

      },
      1600
    );


    /*
     * Una vez invisible,
     * la sacamos del flujo visual.
     */

    window.setTimeout(
      () => {

        gate.style.display =
          "none";

        invitationAnimating =
          false;

      },
      2450
    );

  }



  if (openInvitationButton) {

    openInvitationButton.addEventListener(
      "click",
      openInvitation
    );

  }



  /*
   * SELLO DE ARRIBA A LA IZQUIERDA
   *
   * Al pulsarlo vuelve a aparecer
   * la invitación desde cero.
   */

  if (reopenInvitationButton) {

    reopenInvitationButton.addEventListener(
      "click",
      () => {

        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });


        showInvitation();

      }
    );

  }



  /*
   * También permitimos abrirla
   * desde el footer.
   */

  if (footerReopenInvitationButton) {

    footerReopenInvitationButton.addEventListener(
      "click",
      showInvitation
    );

  }



  /* =======================================================
     HEADER AL HACER SCROLL
     ======================================================= */

  function updateHeader() {

    if (!header) {
      return;
    }


    if (window.scrollY > 30) {

      header.classList.add(
        "is-scrolled"
      );

    } else {

      header.classList.remove(
        "is-scrolled"
      );

    }

  }


  updateHeader();


  window.addEventListener(
    "scroll",
    updateHeader,
    {
      passive: true
    }
  );



  /* =======================================================
     MENÚ MÓVIL
     ======================================================= */

  if (
    menuToggle &&
    mainNav
  ) {


    menuToggle.addEventListener(
      "click",
      () => {


        const isOpen =
          mainNav.classList.toggle(
            "is-open"
          );


        menuToggle.classList.toggle(
          "is-open",
          isOpen
        );


        menuToggle.setAttribute(
          "aria-expanded",
          String(isOpen)
        );


      }
    );



    /*
     * Cerramos el menú al pulsar
     * cualquier enlace.
     */

    const menuLinks =
      mainNav.querySelectorAll("a");


    menuLinks.forEach(
      link => {


        link.addEventListener(
          "click",
          () => {


            mainNav.classList.remove(
              "is-open"
            );


            menuToggle.classList.remove(
              "is-open"
            );


            menuToggle.setAttribute(
              "aria-expanded",
              "false"
            );


          }
        );


      }
    );


  }



  /* =======================================================
     ANIMACIONES AL HACER SCROLL
     ======================================================= */

  const revealElements =
    document.querySelectorAll(
      ".reveal"
    );


  /*
   * Si el navegador no soportara
   * IntersectionObserver,
   * mostramos todo directamente.
   */

  if (
    !("IntersectionObserver" in window)
  ) {


    revealElements.forEach(
      element => {

        element.classList.add(
          "is-visible"
        );

      }
    );


  } else {


    const revealObserver =
      new IntersectionObserver(
        entries => {


          entries.forEach(
            entry => {


              if (
                entry.isIntersecting
              ) {


                entry.target.classList.add(
                  "is-visible"
                );


                revealObserver.unobserve(
                  entry.target
                );


              }


            }
          );


        },
        {

          threshold: 0.12,

          rootMargin:
            "0px 0px -30px 0px"

        }
      );


    revealElements.forEach(
      element => {

        revealObserver.observe(
          element
        );

      }
    );


  }



  /* =======================================================
     COMPTE ENRERE
     ======================================================= */

  const countdown =
    document.querySelector(
      "[data-countdown]"
    );


  if (countdown) {


    const targetDate =
      new Date(
        countdown.dataset.countdown
      );


    const daysElement =
      countdown.querySelector(
        "[data-days]"
      );


    const hoursElement =
      countdown.querySelector(
        "[data-hours]"
      );


    const minutesElement =
      countdown.querySelector(
        "[data-minutes]"
      );


    const secondsElement =
      countdown.querySelector(
        "[data-seconds]"
      );



    function padNumber(
      number,
      length = 2
    ) {


      return String(number)
        .padStart(
          length,
          "0"
        );


    }



    function updateCountdown() {


      const now =
        new Date();


      let difference =
        targetDate.getTime() -
        now.getTime();


      /*
       * Si ya hemos llegado
       * al día de la boda.
       */

      if (difference <= 0) {


        daysElement.textContent =
          "000";


        hoursElement.textContent =
          "00";


        minutesElement.textContent =
          "00";


        secondsElement.textContent =
          "00";


        return;

      }



      const totalSeconds =
        Math.floor(
          difference / 1000
        );


      const days =
        Math.floor(
          totalSeconds /
          86400
        );


      const hours =
        Math.floor(
          (
            totalSeconds %
            86400
          ) /
          3600
        );


      const minutes =
        Math.floor(
          (
            totalSeconds %
            3600
          ) /
          60
        );


      const seconds =
        totalSeconds %
        60;



      daysElement.textContent =
        padNumber(
          days,
          3
        );


      hoursElement.textContent =
        padNumber(
          hours
        );


      minutesElement.textContent =
        padNumber(
          minutes
        );


      secondsElement.textContent =
        padNumber(
          seconds
        );


    }



    updateCountdown();


    window.setInterval(
      updateCountdown,
      1000
    );


  }


});
