import React from "react";
import { Link } from "react-router-dom";

export const AvisoLegal = () => {
  const handleClickArrow = (e) => {
    const section = document.querySelector("#aviso-legal");

    window.scrollTo({
      top: section.offsetTop,
      behavior: "smooth",
    });
  };

  return (
    <section id="aviso-legal" className="container-proyectos">
      <h2 className="container-proyectos-titulo">Aviso legal</h2>
      <p><strong>Última actualización:</strong> 25/08/2026</p>

      <h3 className="about-proyect">1. Datos identificativos</h3>
      <p>
        En cumplimiento del deber de información recogido en el artículo 10 de
        la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la
        Información y de Comercio Electrónico (LSSI-CE), se facilitan los
        siguientes datos:
      </p>
      <p>
        <strong>Titular:</strong> Francisco Roldán<br />
        <strong>Correo electrónico de contacto:</strong>{" "}
        roldanordonez.francisco@gmail.com<br />
        <strong>Nombre de dominio:</strong> www.froldanweb.es<br />
        <strong>Actividad:</strong> Portfolio profesional y desarrollo web
      </p>

      <h3 className="about-proyect">2. Objeto</h3>
      <p>
        El presente sitio web tiene como finalidad mostrar el trabajo,
        proyectos y servicios profesionales de Francisco Roldán. El acceso y
        uso de este sitio web atribuye la condición de usuario e implica la
        aceptación plena de las condiciones incluidas en este Aviso Legal.
      </p>

      <h3 className="about-proyect">3. Condiciones de uso</h3>
      <p>
        El usuario se compromete a hacer un uso adecuado de los contenidos y
        servicios que se ofrecen a través del sitio web y a no emplearlos para:
      </p>
      <ul>
        <li>Incurrir en actividades ilícitas, ilegales o contrarias a la buena fe y al orden público.</li>
        <li>Difundir contenidos o propaganda de carácter racista, xenófobo, pornográfico, de apología del terrorismo o que atenten contra los derechos humanos.</li>
        <li>Provocar daños en los sistemas físicos y lógicos del titular, de sus proveedores o de terceras personas.</li>
        <li>Intentar acceder y, en su caso, utilizar las cuentas de correo electrónico de otros usuarios.</li>
      </ul>

      <h3 className="about-proyect">4. Propiedad intelectual e industrial</h3>
      <p>
        Todos los contenidos del sitio web (textos, imágenes, fotografías,
        logotipos, diseños, código fuente y demás elementos) son propiedad de
        Francisco Roldán o de terceros que han autorizado su uso, y están
        protegidos por la normativa de propiedad intelectual e industrial.
      </p>
      <p>
        Queda prohibida la reproducción, distribución, comunicación pública,
        transformación o cualquier otra forma de explotación, total o parcial,
        de los contenidos de este sitio web sin la autorización previa y por
        escrito del titular, salvo que se indique expresamente lo contrario.
      </p>
      <p>
        Los proyectos mostrados en el portfolio pueden pertenecer a clientes;
        en ese caso se muestran con su consentimiento a modo de referencia
        profesional.
      </p>

      <h3 className="about-proyect">5. Exclusión de responsabilidad</h3>
      <p>Francisco Roldán no se hace responsable de:</p>
      <ul>
        <li>Los daños y perjuicios de cualquier naturaleza que pudieran derivarse de la falta de disponibilidad o continuidad del funcionamiento del sitio web.</li>
        <li>Los contenidos de páginas web de terceros a las que se pueda acceder mediante enlaces desde este sitio.</li>
        <li>Los errores u omisiones en los contenidos, sin perjuicio de adoptar las medidas necesarias para evitarlos y corregirlos con la mayor brevedad posible.</li>
      </ul>

      <h3 className="about-proyect">6. Enlaces (links)</h3>
      <p>
        El sitio web puede contener enlaces a páginas de terceros. El titular no
        asume responsabilidad alguna por el contenido, informaciones o
        servicios que pudieran aparecer en dichos sitios, que tendrán
        exclusivamente carácter informativo.
      </p>

      <h3 className="about-proyect">7. Protección de datos</h3>
      <p>
        Los datos personales que puedan recabarse a través de este sitio web
        (por ejemplo, mediante formularios de contacto) se tratarán conforme a
        lo establecido en la Política de Privacidad, disponible en [enlace a
        política de privacidad], en cumplimiento del Reglamento (UE) 2016/679
        (RGPD) y la Ley Orgánica 3/2018 de Protección de Datos Personales y
        garantía de los derechos digitales (LOPDGDD).
      </p>

      <h3 className="about-proyect">8. Política de cookies</h3>
      <p>
        Este sitio web puede utilizar cookies propias y/o de terceros.
      </p>

      <h3 className="about-proyect">9. Legislación aplicable y jurisdicción</h3>
      <p>
        Las presentes condiciones se rigen por la legislación española. Para
        la resolución de cualquier controversia derivada del acceso o uso de
        este sitio web, las partes se someten a los Juzgados y Tribunales del
        domicilio del usuario, cuando la normativa aplicable así lo permita, o
        en su defecto, a los correspondientes según fuero legal.
      </p>

      <h3 className="about-proyect">10. Modificaciones</h3>
      <p>
        Francisco Roldán se reserva el derecho a modificar el presente Aviso
        Legal para adaptarlo a novedades legislativas o jurisprudenciales, así
        como a prácticas del sector. Se recomienda a los usuarios revisar
        periódicamente este documento.
      </p>
      <div className="arrow">
        <Link to="#aviso-legal" onClick={(e) => handleClickArrow(e)}>
          <i className="fas fa-arrow-circle-up"></i>
        </Link>
      </div>
    </section>
  );
};
