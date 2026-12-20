// Ejercicio 9: atributos SVG en camelCase:
// fill-rule -> fillRule, clip-rule -> clipRule, stroke-width -> strokeWidth,
// stroke-linecap -> strokeLinecap, stroke-linejoin -> strokeLinejoin.
function IconBadge() {
  return (
    <span className="icon-badge">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="32"
        height="32"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path fillRule="evenodd" clipRule="evenodd" d="M8 12l3 3 5-6" />
      </svg>
      Verificado
    </span>
  )
}

export default IconBadge
