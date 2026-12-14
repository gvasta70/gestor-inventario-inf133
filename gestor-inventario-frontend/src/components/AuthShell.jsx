// Marco visual compartido por Login, Registro y Recuperar contraseña
export default function AuthShell({ titulo, subtitulo, children }) {
  return (
    <div className="auth">
      <section className="auth-lado">
        <span className="marca-logo grande">G</span>
        <h1>Tu tienda, siempre en orden.</h1>
        <p>Registra productos, controla el stock y mira cómo se mueve tu negocio día a día.</p>
      </section>
      <section className="auth-form">
        <div className="auth-caja">
          <h2>{titulo}</h2>
          <p className="auth-sub">{subtitulo}</p>
          {children}
        </div>
      </section>
    </div>
  )
}
