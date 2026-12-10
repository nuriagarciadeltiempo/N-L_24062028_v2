/* =========================================================
   BODA NÚRIA & LUIS
   ========================================================= */

const body =
  document.body;

const header =
  document.querySelector(
    ".site-header"
  );

const menuToggle =
  document.querySelector(
    ".menu-toggle"
  );

const nav =
  document.querySelector(
    ".main-nav"
  );

const navLinks =
  document.querySelectorAll(
    ".main-nav a"
  );

const revealElements =
  document.querySelectorAll(
    ".reveal"
  );


/* =========================================================
   INVITACIÓN DE ENTRADA
   ========================================================= */

const invitationGate =
  document.querySelector(
    "#invitation-gate"
  );

const openInvitation =
  document.querySelector(
    "#open-invitation"
  );

const invitationCard =
  document.querySelector(
    "#invitation-card"
  );

const enterSite =
  document.querySelector(
    "#enter-site"
  );


if (
  invitationGate &&
  openInvitation &&
  invitationCard
) {

  openInvitation.addEventListener(
    "click",
    () => {

      if (
        invitationGate
          .classList
          .contains("is-opening")
      ) {
        return;
      }


      invitationGate
        .classList
        .add("is-opening");


      openInvitation.disabled =
        true;


      window.setTimeout(
        () => {

          invitationGate
            .classList
            .add("is-open");


          invitationCard
            .setAttribute(
              "aria-hidden",
              "false"
            );


          enterSite
            ?.focus({
              preventScroll:
                true
            });

        },

        2000

      );

    }

  );

}


if (
  invitationGate &&
  enterSite
) {

  enterSite.addEventListener(
    "click",
    () => {

      invitationGate
        .classList
        .add("is-leaving");


      body
        .classList
        .remove(
          "invitation-locked"
        );


      window.setTimeout(
        () => {

          invitationGate.hidden =
            true;


          document
            .querySelector(
              "#inici"
            )
            ?.scrollIntoView({
              block:
                "start"
            });

        },

        650

      );

    }

  );

}


/* =========================================================
   HEADER AL HACER SCROLL
   ========================================================= */

function updateHeader() {

  if (!header) {
    return;
  }


  header
    .classList
    .toggle(
      "is-scrolled",
      window.scrollY > 24
    );

}


updateHeader();


window.addEventListener(
  "scroll",
  updateHeader,
  {
    passive:
      true
  }
);


/* =========================================================
   MENÚ MÓVIL
   ========================================================= */

if (
  menuToggle &&
  nav
) {

  menuToggle.addEventListener(
    "click",
    () => {

      const open =
        nav
          .classList
          .toggle(
            "is-open"
          );


      menuToggle
        .classList
        .toggle(
          "is-open",
          open
        );


      menuToggle
        .setAttribute(
          "aria-expanded",
          String(open)
        );


      body.style.overflow =
        open
          ? "hidden"
          : "";

    }

  );

}


navLinks.forEach(
  link => {

    link.addEventListener(
      "click",
      () => {

        nav
          ?.classList
          .remove(
            "is-open"
          );


        menuToggle
          ?.classList
          .remove(
            "is-open"
          );


        menuToggle
          ?.setAttribute(
            "aria-expanded",
            "false"
          );


        body.style.overflow =
          "";

      }

    );

  }

);


/* =========================================================
   ANIMACIONES AL ENTRAR EN PANTALLA
   ========================================================= */

if (
  "IntersectionObserver"
  in window
) {

  const revealObserver =
    new IntersectionObserver(

      (
        entries,
        observer
      ) => {

        entries.forEach(
          entry => {

            if (
              !entry.isIntersecting
            ) {
              return;
            }


            entry.target
              .classList
              .add(
                "is-visible"
              );


            observer
              .unobserve(
                entry.target
              );

          }

        );

      },

      {

        threshold:
          .12,

        rootMargin:
          "0px 0px -6% 0px"

      }

    );


  revealElements
    .forEach(
      element => {

        revealObserver
          .observe(
            element
          );

      }

    );

} else {

  revealElements
    .forEach(
      element => {

        element
          .classList
          .add(
            "is-visible"
          );

      }

    );

}


/* =========================================================
   CUENTA ATRÁS
   ========================================================= */

const countdown =
  document.querySelector(
    "[data-countdown]"
  );


if (countdown) {

  const target =
    new Date(
      countdown.dataset.countdown
    );


  const days =
    countdown.querySelector(
      "[data-days]"
    );


  const hours =
    countdown.querySelector(
      "[data-hours]"
    );


  const minutes =
    countdown.querySelector(
      "[data-minutes]"
    );


  const seconds =
    countdown.querySelector(
      "[data-seconds]"
    );


  function tick() {

    const diff =
      target -
      new Date();


    if (
      diff <= 0
    ) {

      days.textContent =
        "000";

      hours.textContent =
        "00";

      minutes.textContent =
        "00";

      seconds.textContent =
        "00";

      return;

    }


    const total =
      Math.floor(
        diff / 1000
      );


    const remainingDays =
      Math.floor(
        total /
        86400
      );


    const remainingHours =
      Math.floor(
        (
          total %
          86400
        )
        /
        3600
      );


    const remainingMinutes =
      Math.floor(
        (
          total %
          3600
        )
        /
        60
      );


    const remainingSeconds =
      total %
      60;


    days.textContent =
      String(
        remainingDays
      )
      .padStart(
        3,
        "0"
      );


    hours.textContent =
      String(
        remainingHours
      )
      .padStart(
        2,
        "0"
      );


    minutes.textContent =
      String(
        remainingMinutes
      )
      .padStart(
        2,
        "0"
      );


    seconds.textContent =
      String(
        remainingSeconds
      )
      .padStart(
        2,
        "0"
      );

  }


  tick();


  window.setInterval(
    tick,
    1000
  );

}


/* =========================================================
   ÍNDICE LATERAL ACTIVO
   ========================================================= */

const pageSections =
  document.querySelectorAll(
    ".page-section"
  );


const sideLinks =
  document.querySelectorAll(
    ".side-nav a[data-section]"
  );


if (
  "IntersectionObserver"
  in window &&
  pageSections.length &&
  sideLinks.length
) {

  const sectionObserver =
    new IntersectionObserver(

      entries => {

        const visible =
          entries

            .filter(
              entry =>
                entry.isIntersecting
            )

            .sort(
              (a, b) =>
                b.intersectionRatio -
                a.intersectionRatio
            )[0];


        if (!visible) {
          return;
        }


        sideLinks
          .forEach(
            link => {

              link
                .classList
                .toggle(

                  "is-active",

                  link.dataset.section ===
                  visible.target.id

                );

            }

          );

      },

      {

        threshold:
          [
            .2,
            .45,
            .7
          ],

        rootMargin:
          "-20% 0px -55% 0px"

      }

    );


  pageSections
    .forEach(
      section => {

        sectionObserver
          .observe(
            section
          );

      }

    );

}
