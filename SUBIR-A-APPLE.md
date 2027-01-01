# Subir la app a Apple desde GitHub, sin Mac

GitHub compila la app en un Mac suyo y Apple la firma en la nube. Solo hay que hacer los pasos 1 a 4 una vez.

Las claves se pegan **solo** en los secretos de GitHub. Nunca en un archivo del repositorio, que es público, ni en un chat.

## 1. Cuenta

Hace falta el Apple Developer Program de pago, con los acuerdos aceptados en developer.apple.com y en App Store Connect. Decide antes con qué equipo se publica: la app será de ese equipo.

## 2. Identificador y ficha de la app

1. En developer.apple.com > Account > Identifiers, pulsa + > App IDs > App. Bundle ID explícito: `app.grandslamfield.game`. No marques ninguna capacidad.
2. En appstoreconnect.apple.com > Apps, pulsa + > New App. Plataforma iOS, nombre, idioma, ese identificador y un SKU cualquiera, por ejemplo `gsf-1`.

## 3. Clave de la API

1. En App Store Connect > Users and Access > Integrations > App Store Connect API > Team Keys, el titular de la cuenta puede tener que pedir acceso la primera vez.
2. Crea una clave con acceso **Admin**. Con permisos menores, la firma en la nube puede fallar con «Cloud signing permission error».
3. Descarga el archivo `.p8`. Solo se puede descargar una vez.
4. Apunta el **Key ID** de la clave y el **Issuer ID**, que sale encima de la lista.

Esta clave da mucho control sobre la cuenta. Guárdala como una contraseña y revócala ahí mismo si se filtra.

## 4. Secretos en GitHub

En el repositorio: Settings > Secrets and variables > Actions > New repository secret. Cuatro:

| Nombre | Valor |
|---|---|
| `APPLE_TEAM_ID` | Team ID, de 10 caracteres, en developer.apple.com > Account > Membership details |
| `ASC_KEY_ID` | Key ID |
| `ASC_ISSUER_ID` | Issuer ID |
| `ASC_KEY_P8` | Todo el contenido del `.p8`, abierto con un editor de texto, incluidas las líneas BEGIN y END |

## 5. Subir

1. En Actions > Subir a App Store Connect > Run workflow, marca **Subir a Apple**, pon la versión y pulsa Run workflow.
2. Al terminar, la app aparece en App Store Connect > TestFlight cuando Apple la procesa.
3. Instala TestFlight en el iPhone, añádete como probador interno y pruébala antes de enviarla a revisión.

El número de compilación sube solo. Subir a TestFlight no publica nada: la revisión se envía aparte, desde App Store Connect.

## Si falla

- **Cloud signing permission error:** la clave no es Admin o faltan acuerdos por aceptar.
- **No suitable application records were found:** falta crear la ficha del paso 2 o el identificador no coincide.
- **The job was not acquired by Runner:** no había Macs libres en GitHub. Pulsa Re-run jobs.
