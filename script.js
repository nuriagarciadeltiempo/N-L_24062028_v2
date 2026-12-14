document.addEventListener(
  "DOMContentLoaded",
  () => {


    const body =
      document.body;


    const html =
      document.documentElement;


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



    /* =====================================================
       TRADUCCIONES
       ===================================================== */

    const translations = {


      ca: {


        "gate.open":
          "Toca els cors per obrir la invitació",


        "inv.kicker":
          "Ens casem",


        "inv.date":
          "24 de juny de 2028",


        "inv.enter":
          "Descobriu la celebració",


        "nav.us":
          "Nosaltres",


        "nav.plan":
          "El pla",


        "nav.place":
          "El lloc",


        "nav.gift":
          "Regal",


        "nav.faq":
          "Preguntes",


        "nav.rsvp":
          "Confirmació",


        "hero.welcome":
          "Benvinguts",


        "hero.subtitle":
          "Ens casem!",


        "us.eyebrow":
          "Nosaltres",


        "us.title":
          "Ho volem celebrar amb vosaltres.",


        "us.lead":
          "El 24 de juny de 2028 volem reunir la nostra gent per celebrar una tarda d'estiu, una nit de revetlla i tot allò que ens ha portat fins aquí.",


        "us.body":
          "Aquesta web serà la nostra invitació i també l'espai on anirem afegint tota la informació pràctica a mesura que s'acosti el dia.",


        "photo.placeholder":
          "Espai reservat per a una foto vostra",


        "photo.one.alt":
          "Luis i Núria durant la seva sessió de parella",


        "photo.two.alt":
          "Luis i Núria durant la seva sessió de parella",


        "photo.three.alt":
          "Luis i Núria durant la seva sessió de parella",


        "plan.eyebrow":
          "24 de juny",


        "plan.title":
          "El pla",


        "plan.intro":
          "Encara no tenim els horaris definitius. Quan s'acosti la data us explicarem tots els detalls, però de moment us avancem com imaginem el dia.",


        "plan.arrival.title":
          "Arribada",


        "plan.arrival.text":
          "Ens retrobarem a Torre d'en Bru i començarem la tarda sense presses.",


        "plan.ceremony.title":
          "Cerimònia",


        "plan.ceremony.text":
          "Una cerimònia íntima, senzilla i molt nostra.",


        "plan.aperitif.title":
          "Aperitiu",


        "plan.aperitif.text":
          "Capvespre, conversa, copes i alguna cosa bona per compartir.",


        "plan.dinner.title":
          "Sopar a la fresca",


        "plan.dinner.text":
          "Una taula d'estiu, llums càlides i ambient de revetlla.",


        "plan.party.title":
          "Festa",


        "plan.party.text":
          "Música, brindis i ganes d'allargar la nit tant com puguem.",


        "plan.note":
          "Horaris i detalls definitius més endavant.",


        "place.eyebrow":
          "El lloc",


        "place.lead":
          "Ens casem a Casa Rural Torre d'en Bru, a Vic.",


        "place.copy":
          "Una masia envoltada de natura on celebrarem la tarda, soparem a la fresca i allargarem la revetlla.",


        "place.map":
          "Com arribar-hi",


        "place.info":
          "Informació pràctica",


        "place.alt":
          "Casa Rural Torre d'en Bru",


        "gift.eyebrow":
          "Un petit detall",


        "gift.title":
          "El millor regal és compartir aquest dia amb vosaltres.",


        "gift.copy":
          "Si, a més, us fa il·lusió regalar-nos alguna cosa, ens encantarà que ens ajudeu a omplir la maleta de records per a la nostra lluna de mel.",


        "gift.note":
          "Compartirem les dades per fer una aportació més endavant.",


        "faq.eyebrow":
          "Informació útil",


        "faq.title":
          "Preguntes freqüents",


        "faq.intro":
          "Anirem actualitzant aquesta secció a mesura que tinguem més detalls confirmats.",


        "faq.schedule.q":
          "Quan sabrem els horaris?",


        "faq.schedule.a":
          "Els compartirem més endavant, quan el planning del dia estigui tancat.",


        "faq.dress.q":
          "Hi ha dress code?",


        "faq.dress.a":
          "Elegant i festiu, però sobretot còmode. Imagineu una revetlla mediterrània al camp: color, teixits amb moviment, volants i algun toc una mica màgic si us ve de gust.",


        "faq.allergy.q":
          "Què passa si tinc alguna al·lèrgia o intolerància?",


        "faq.allergy.a":
          "Us demanarem aquesta informació més endavant, quan tinguem el menú definitiu.",


        "faq.parking.q":
          "Hi ha aparcament?",


        "faq.parking.a":
          "Sí, la finca té aparcament suficient per a tothom.",


        "faq.transport.q":
          "Hi haurà transport?",


        "faq.transport.a":
          "No hi haurà servei de transport organitzat. A Vic hi arriba el tren i, si ho necessiteu, ens podeu escriure. Intentarem posar-vos en contacte amb altres convidats perquè pugueu compartir cotxe.",


        "faq.updates.q":
          "Com sabrem si hi ha informació nova?",


        "faq.updates.a":
          "Anirem actualitzant tota la informació pel grup de WhatsApp!",


        "closing.eyebrow":
          "Us esperem",


        "closing.title":
          "Vindràs?",


        "closing.lead":
          "La confirmació d'assistència s'activarà aviat. Quan estigui preparada, podreu respondre des d'aquí mateix.",


        "closing.countdown":
          "Cada vegada falta menys...",


        "closing.button":
          "Confirmació disponible aviat",


        "count.days":
          "dies",


        "count.hours":
          "hores",


        "count.minutes":
          "min",


        "count.seconds":
          "seg",


        "footer.invitation":
          "Reobrir la invitació",


        "footer.date":
          "Luis i Núria · 24 de juny de 2028",


        "invitation.art.alt":
          "Aquarel·la de Torre d'en Bru",


        "aria.open":
          "Obrir la invitació",


        "aria.reopen":
          "Tornar a veure la invitació",


        "aria.menu":
          "Obrir menú"

      },



      es: {


        "gate.open":
          "Toca los corazones para abrir la invitación",


        "inv.kicker":
          "Nos casamos",


        "inv.date":
          "24 de junio de 2028",


        "inv.enter":
          "Descubrid la celebración",


        "nav.us":
          "Nosotros",


        "nav.plan":
          "El plan",


        "nav.place":
          "El lugar",


        "nav.gift":
          "Regalo",


        "nav.faq":
          "Preguntas",


        "nav.rsvp":
          "Confirmación",


        "hero.welcome":
          "Bienvenidos",


        "hero.subtitle":
          "¡Nos casamos!",


        "us.eyebrow":
          "Nosotros",


        "us.title":
          "Queremos celebrarlo con vosotros.",


        "us.lead":
          "El 24 de junio de 2028 queremos reunir a nuestra gente para celebrar una tarde de verano, una noche de verbena y todo lo que nos ha traído hasta aquí.",


        "us.body":
          "Esta web será nuestra invitación y también el espacio donde iremos añadiendo toda la información práctica a medida que se acerque el día.",


        "photo.placeholder":
          "Espacio reservado para una foto vuestra",


        "photo.one.alt":
          "Luis y Núria durante su sesión de pareja",


        "photo.two.alt":
          "Luis y Núria durante su sesión de pareja",


        "photo.three.alt":
          "Luis y Núria durante su sesión de pareja",


        "plan.eyebrow":
          "24 de junio",


        "plan.title":
          "El plan",


        "plan.intro":
          "Todavía no tenemos los horarios definitivos. Cuando se acerque la fecha os explicaremos todos los detalles, pero de momento os adelantamos cómo imaginamos el día.",


        "plan.arrival.title":
          "Llegada",


        "plan.arrival.text":
          "Nos reencontraremos en Torre d'en Bru y empezaremos la tarde sin prisas.",


        "plan.ceremony.title":
          "Ceremonia",


        "plan.ceremony.text":
          "Una ceremonia íntima, sencilla y muy nuestra.",


        "plan.aperitif.title":
          "Aperitivo",


        "plan.aperitif.text":
          "Atardecer, conversación, copas y algo rico para compartir.",


        "plan.dinner.title":
          "Cena al aire libre",


        "plan.dinner.text":
          "Una mesa de verano, luces cálidas y ambiente de verbena.",


        "plan.party.title":
          "Fiesta",


        "plan.party.text":
          "Música, brindis y ganas de alargar la noche todo lo que podamos.",


        "plan.note":
          "Horarios y detalles definitivos más adelante.",


        "place.eyebrow":
          "El lugar",


        "place.lead":
          "Nos casamos en Casa Rural Torre d'en Bru, en Vic.",


        "place.copy":
          "Una masía rodeada de naturaleza donde celebraremos la tarde, cenaremos al aire libre y alargaremos la verbena.",


        "place.map":
          "Cómo llegar",


        "place.info":
          "Información práctica",


        "place.alt":
          "Casa Rural Torre d'en Bru",


        "gift.eyebrow":
          "Un pequeño detalle",


        "gift.title":
          "El mejor regalo es compartir este día con vosotros.",


        "gift.copy":
          "Si, además, os hace ilusión regalarnos algo, nos encantará que nos ayudéis a llenar la maleta de recuerdos para nuestra luna de miel.",


        "gift.note":
          "Compartiremos los datos para hacer una aportación más adelante.",


        "faq.eyebrow":
          "Información útil",


        "faq.title":
          "Preguntas frecuentes",


        "faq.intro":
          "Iremos actualizando esta sección a medida que tengamos más detalles confirmados.",


        "faq.schedule.q":
          "¿Cuándo sabremos los horarios?",


        "faq.schedule.a":
          "Los compartiremos más adelante, cuando el planning del día esté cerrado.",


        "faq.dress.q":
          "¿Hay dress code?",


        "faq.dress.a":
          "Elegante y festivo, pero sobre todo cómodo. Imaginad una verbena mediterránea en el campo: color, tejidos con movimiento, volantes y algún toque un poco mágico si os apetece.",


        "faq.allergy.q":
          "¿Qué pasa si tengo alguna alergia o intolerancia?",


        "faq.allergy.a":
          "Os pediremos esta información más adelante, cuando tengamos el menú definitivo.",


        "faq.parking.q":
          "¿Hay aparcamiento?",


        "faq.parking.a":
          "Sí, la finca tiene aparcamiento suficiente para todos.",


        "faq.transport.q":
          "¿Habrá transporte?",


        "faq.transport.a":
          "No habrá servicio de transporte organizado. A Vic llega el tren y, si lo necesitáis, podéis escribirnos. Intentaremos poneros en contacto con otros invitados para que podáis compartir coche.",


        "faq.updates.q":
          "¿Cómo sabremos si hay información nueva?",


        "faq.updates.a":
          "¡Iremos actualizando toda la información por el grupo de WhatsApp!",


        "closing.eyebrow":
          "Os esperamos",


        "closing.title":
          "¿Vienes?",


        "closing.lead":
          "La confirmación de asistencia se activará pronto. Cuando esté preparada, podréis responder desde aquí mismo.",


        "closing.countdown":
          "Cada vez falta menos...",


        "closing.button":
          "Confirmación disponible pronto",


        "count.days":
          "días",


        "count.hours":
          "horas",


        "count.minutes":
          "min",


        "count.seconds":
          "seg",


        "footer.invitation":
          "Volver a abrir la invitación",


        "footer.date":
          "Luis i Núria · 24 de junio de 2028",


        "invitation.art.alt":
          "Acuarela de Torre d'en Bru",


        "aria.open":
          "Abrir la invitación",


        "aria.reopen":
          "Volver a ver la invitación",


        "aria.menu":
          "Abrir menú"

      }

    };



    /* =====================================================
       IDIOMA
       ===================================================== */

    function getStoredLanguage() {

      try {

        const stored =
          localStorage.getItem(
            "weddingLang"
          );


        return stored === "es"
          ? "es"
          : "ca";

      } catch {

        return "ca";

      }

    }



    function saveLanguage(
      language
    ) {

      try {

        localStorage.setItem(
          "weddingLang",
          language
        );

      } catch {

        /* nada */

      }

    }



    function applyLanguage(
      language
    ) {

      const dictionary =
        translations[language]
        || translations.ca;


      document.documentElement.lang =
        language;



      document
        .querySelectorAll(
          "[data-i18n]"
        )
        .forEach(
          element => {

            const key =
              element.dataset.i18n;


            if (
              Object.prototype.hasOwnProperty.call(
                dictionary,
                key
              )
            ) {

              element.textContent =
                dictionary[key];

            }

          }
        );



      document
        .querySelectorAll(
          "[data-i18n-alt]"
        )
        .forEach(
          element => {

            const key =
              element.dataset.i18nAlt;


            if (
              Object.prototype.hasOwnProperty.call(
                dictionary,
                key
              )
            ) {

              element.alt =
                dictionary[key];

            }

          }
        );



      document
        .querySelectorAll(
          "[data-i18n-aria-label]"
        )
        .forEach(
          element => {

            const key =
              element.dataset.i18nAriaLabel;


            if (
              Object.prototype.hasOwnProperty.call(
                dictionary,
                key
              )
            ) {

              element.setAttribute(
                "aria-label",
                dictionary[key]
              );

            }

          }
        );



      document
        .querySelectorAll(
          "[data-lang]"
        )
        .forEach(
          button => {

            const active =
              button.dataset.lang
              === language;


            button
              .classList
              .toggle(
                "is-active",
                active
              );


            button.setAttribute(
              "aria-pressed",
              String(active)
            );

          }
        );


      saveLanguage(
        language
      );

    }



    applyLanguage(
      getStoredLanguage()
    );



    document.addEventListener(
      "click",
      event => {

        const languageButton =
          event.target.closest(
            "[data-lang]"
          );


        if (!languageButton) {

          return;

        }


        const language =
          languageButton.dataset.lang;


        if (!translations[language]) {

          return;

        }


        event.preventDefault();


        applyLanguage(
          language
        );

      }
    );



    /* =====================================================
       INVITACIÓN
       ===================================================== */

    const invitationGate =
      document.querySelector(
        "#invitation-gate"
      );


    const envelopeClosed =
      document.querySelector(
        "#envelope-frame-closed"
      );


    const envelopeOpen =
      document.querySelector(
        "#envelope-frame-open"
      );


    const envelopeCard =
      document.querySelector(
        "#envelope-frame-card"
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


    const reopenInvitation =
      document.querySelector(
        "#reopen-invitation"
      );


    const footerReopenInvitation =
      document.querySelector(
        "#footer-reopen-invitation"
      );



    /* =====================================================
       CONTROL DE TIMERS
       ===================================================== */

    let invitationTimers =
      [];



    function clearInvitationTimers() {

      invitationTimers
        .forEach(
          timer => {

            window.clearTimeout(
              timer
            );

          }
        );


      invitationTimers =
        [];

    }



    function scheduleInvitation(
      callback,
      delay
    ) {

      const timer =
        window.setTimeout(
          callback,
          delay
        );


      invitationTimers
        .push(
          timer
        );

    }



    /* =====================================================
       MOSTRAR UNA ÚNICA IMAGEN DEL SOBRE
       ===================================================== */

    function showEnvelopeFrame(
      frame
    ) {


      if (
        !envelopeClosed ||
        !envelopeOpen ||
        !envelopeCard
      ) {

        return;

      }


      envelopeClosed.hidden =
        frame !== "closed";


      envelopeOpen.hidden =
        frame !== "open";


      envelopeCard.hidden =
        frame !== "card";

    }



    /* ESTADO INICIAL */

    showEnvelopeFrame(
      "closed"
    );



    /* =====================================================
       ABRIR INVITACIÓN
       ===================================================== */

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
              .contains(
                "is-opening"
              )
          ) {

            return;

          }


          clearInvitationTimers();


          invitationGate
            .classList
            .remove(
              "is-card-preview",
              "is-card-lifted",
              "is-card-handoff",
              "is-open"
            );


          invitationGate
            .classList
            .add(
              "is-opening"
            );


          invitationCard
            .setAttribute(
              "aria-hidden",
              "true"
            );


          invitationCard
            .setAttribute(
              "inert",
              ""
            );


          openInvitation.disabled =
            true;



          /* ===============================================
             2 · SOBRE ABIERTO
             =============================================== */

          scheduleInvitation(
            () => {

              showEnvelopeFrame(
                "open"
              );

            },
            90
          );



          /* ===============================================
             3 · SOBRE + INVITACIÓN
             =============================================== */

          scheduleInvitation(
            () => {

              showEnvelopeFrame(
                "card"
              );


              invitationGate
                .classList
                .add(
                  "is-card-preview"
                );

            },
            300
          );



          /* ===============================================
             4 · LA TARJETA SUBE
             =============================================== */

          scheduleInvitation(
            () => {

              invitationGate
                .classList
                .add(
                  "is-card-lifted"
                );

            },
            760
          );



          /* ===============================================
             5 · HANDOFF
             =============================================== */

          scheduleInvitation(
            () => {


              invitationGate
                .classList
                .add(
                  "is-card-handoff"
                );


              invitationCard
                .setAttribute(
                  "aria-hidden",
                  "false"
                );


              invitationCard
                .removeAttribute(
                  "inert"
                );


            },
            1220
          );



          /* ===============================================
             6 · INVITACIÓN FINAL
             =============================================== */

          scheduleInvitation(
            () => {

              invitationGate
                .classList
                .add(
                  "is-open"
                );

            },
            1680
          );



          /* FOCUS AL TERMINAR */

          scheduleInvitation(
            () => {

              enterSite
                ?.focus({
                  preventScroll: true
                });

            },
            1900
          );


        }
      );


    }



    /* =====================================================
       DESBLOQUEAR SCROLL

       Safari/iPhone puede conservar el bloqueo aunque
       eliminemos la clase del body. Por eso limpiamos
       explícitamente html + body.
       ===================================================== */

    function unlockPageScroll() {


      body
        .classList
        .remove(
          "invitation-locked"
        );


      body.style.overflow = "";
      body.style.overflowX = "";
      body.style.overflowY = "";

      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";

      body.style.width = "";
      body.style.height = "";

      body.style.touchAction = "";


      html.style.overflow = "";
      html.style.overflowX = "";
      html.style.overflowY = "";

      html.style.position = "";
      html.style.height = "";

      html.style.touchAction = "";

    }



    /* =====================================================
       ENTRAR EN LA WEB
       ===================================================== */

    if (
      invitationGate &&
      enterSite
    ) {


      enterSite.addEventListener(
        "click",
        () => {


          clearInvitationTimers();


          invitationGate
            .classList
            .add(
              "is-leaving"
            );



          /*
            IMPORTANTE:
            desbloqueamos el scroll inmediatamente.
          */

          unlockPageScroll();



          window.setTimeout(
            () => {


              invitationGate.hidden =
                true;


              /*
                Dejamos la página en el inicio,
                pero SIN scrollIntoView para evitar
                que Safari vuelva a enganchar el viewport.
              */

              window.scrollTo({
                top: 0,
                left: 0,
                behavior: "auto"
              });


              /*
                Una segunda limpieza en el siguiente frame
                ayuda especialmente en Safari móvil.
              */

              window.requestAnimationFrame(
                () => {

                  unlockPageScroll();

                }
              );


            },
            600
          );


        }
      );


    }



    /* =====================================================
       MENÚ
       ===================================================== */

    function closeMenu() {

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


      if (
        !body
          .classList
          .contains(
            "invitation-locked"
          )
      ) {

        body.style.overflow =
          "";

        html.style.overflow =
          "";

      }

    }



    /* =====================================================
       VOLVER A VER LA INVITACIÓN
       ===================================================== */

    function showInvitationAgain() {


      if (
        !invitationGate ||
        !invitationCard ||
        !openInvitation
      ) {

        return;

      }


      clearInvitationTimers();


      closeMenu();


      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "auto"
      });


      invitationGate.hidden =
        false;


      invitationGate
        .classList
        .add(
          "is-resetting"
        );


      invitationGate
        .classList
        .remove(
          "is-leaving",
          "is-opening",
          "is-card-preview",
          "is-card-lifted",
          "is-card-handoff",
          "is-open"
        );


      showEnvelopeFrame(
        "closed"
      );


      invitationCard
        .setAttribute(
          "aria-hidden",
          "true"
        );


      invitationCard
        .setAttribute(
          "inert",
          ""
        );


      openInvitation.disabled =
        false;



      /*
        Volvemos a bloquear la página mientras
        mostramos la invitación.
      */

      body
        .classList
        .add(
          "invitation-locked"
        );


      body.style.overflow =
        "";


      html.style.overflow =
        "";


      window.requestAnimationFrame(
        () => {

          window.requestAnimationFrame(
            () => {


              invitationGate
                .classList
                .remove(
                  "is-resetting"
                );


              openInvitation
                .focus({
                  preventScroll: true
                });


            }
          );

        }
      );


    }



    reopenInvitation
      ?.addEventListener(
        "click",
        showInvitationAgain
      );


    footerReopenInvitation
      ?.addEventListener(
        "click",
        showInvitationAgain
      );



    /* =====================================================
       HEADER
       ===================================================== */

    function updateHeader() {

      header
        ?.classList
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
        passive: true
      }
    );



    /* =====================================================
       MENÚ MÓVIL
       ===================================================== */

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


          /*
            Bloqueamos el fondo solamente mientras
            el menú está abierto.
          */

          if (open) {

            body.style.overflow =
              "hidden";

          } else {

            unlockPageScroll();

          }


        }
      );


    }



    /* =====================================================
       LINKS DEL MENÚ
       ===================================================== */

    navLinks.forEach(
      link => {

        link.addEventListener(
          "click",
          () => {


            closeMenu();


            /*
              Nos aseguramos de que Safari pueda
              seguir haciendo scroll después de
              navegar a una sección.
            */

            unlockPageScroll();


          }
        );

      }
    );



    /* =====================================================
       CERRAR MENÚ AL PASAR A ESCRITORIO
       ===================================================== */

    window.addEventListener(
      "resize",
      () => {

        if (
          window.innerWidth > 980
        ) {

          closeMenu();


          if (
            !body
              .classList
              .contains(
                "invitation-locked"
              )
          ) {

            unlockPageScroll();

          }

        }

      }
    );



    /* =====================================================
       FOTOS
       ===================================================== */

    const coupleImages =
      document.querySelectorAll(
        "[data-couple-image]"
      );


    function setPhotoPlaceholder(
      image
    ) {

      const container =
        image.closest(
          ".couple-photo"
        );


      if (!container) {

        return;

      }


      container
        .classList
        .add(
          "is-placeholder"
        );


      image.hidden =
        true;

    }



    coupleImages.forEach(
      image => {


        image.addEventListener(
          "error",
          () => {

            setPhotoPlaceholder(
              image
            );

          }
        );


        if (
          image.complete &&
          image.naturalWidth === 0
        ) {

          setPhotoPlaceholder(
            image
          );

        }

      }
    );



    /* =====================================================
       SCROLL REVEAL
       ===================================================== */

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

            threshold: .12,

            rootMargin:
              "0px 0px -6% 0px"

          }

        );


      revealElements.forEach(
        element => {

          revealObserver
            .observe(
              element
            );

        }
      );


    } else {


      revealElements.forEach(
        element => {

          element
            .classList
            .add(
              "is-visible"
            );

        }
      );


    }



    /* =====================================================
       COUNTDOWN
       ===================================================== */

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


        if (diff <= 0) {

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
            total / 86400
          );


        const remainingHours =
          Math.floor(
            (
              total % 86400
            )
            / 3600
          );


        const remainingMinutes =
          Math.floor(
            (
              total % 3600
            )
            / 60
          );


        const remainingSeconds =
          total % 60;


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


  }
);
