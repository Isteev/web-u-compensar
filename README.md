# Proyecto Web U Compensar con Sass

Para la etapa de profundizacion ahora se debe utilizar Sass como preprocesador de CSS.

## Estructura de archivos Sass
para utilizar esta estructura se creo una carpeta scss con dos archivos 
```
scss/
├── style.scss          # aqui se encuentra todo el diseño de la web
└── _variables.scss     # Se craron unas variables globales para reutulizarlas 
```

## Características implementadas

### 5 Variables Sass
- `$color-naranja: #ff6b35`
- `$color-azul: #2c5aa0`
- `$color-celeste: #4dd0e1`
- `$color-gris: #333`
- `$espaciado: 40px`

### Selectores para diferentes partes de la web
- Header con `.header`, `.header-top`, `.header-bottom`
- Banner con `.banner`, `.banner-content`, `.banner-text`
- Footer con `.footer`, `.footer-hero`, `.footer-main`

### Interpolación para componentes genericos
1. **Botones dinámicos por tamaño**: Genera `.btn-small`, `.btn-medium`, `.btn-large`
2. **Clases de colores**: Genera `.btn-primary`, `.text-primary`, etc.

## Comandos disponibles

```bash
# Para compilar el sass y generar style.css
npm run build-css

# Con este se compila y se ven los cambios de una vez
npm run sass
```

## Instalación

```bash
npm install
```