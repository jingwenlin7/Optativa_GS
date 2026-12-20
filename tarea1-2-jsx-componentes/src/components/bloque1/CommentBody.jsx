// Ejercicio 10: JSX escapa por defecto cualquier texto, por seguridad.
// Si llega HTML de un editor, {html} se vería como texto plano con las
// etiquetas visibles. dangerouslySetInnerHTML lo interpreta como HTML, así
// que SOLO debe usarse con contenido de confianza o ya sanitizado en el servidor.
function CommentBody({ html }) {
  return <div className="comment-body" dangerouslySetInnerHTML={{ __html: html }} />
}

export default CommentBody
