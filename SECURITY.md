# Seguridad

Atlas Iconoclash es un sitio estático en GitHub Pages: no tiene servidor, base de datos, formularios ni cuentas de usuario.

## Medidas
- Política de seguridad de contenido (`Content-Security-Policy` en `index.html`): solo se ejecutan scripts del propio sitio; imágenes y datos externos se limitan a Hugging Face y Wikimedia.
- Sin secretos en el repositorio. El enlace privado del modo editor (`.enlace-editor.txt`) y el material con derechos de terceros (`fuentes/`) están en `.gitignore`.
- Dependencias mínimas y fijadas: d3 7.8.5 copiado en `assets/js/vendor/`, sin CDN.
- Validación automática en cada push (`.github/workflows/validar.yml`, `scripts/validar.py`): JSON, imágenes, miniaturas, créditos y comillas.

## Reportar un problema
Si encuentras una vulnerabilidad, un enlace roto o una imagen con un crédito incorrecto, escribe a través de https://elverchaparro.com. Para retirar una imagen por derechos, indica la obra y la URL.
