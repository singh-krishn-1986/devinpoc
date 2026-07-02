import './Welcome.css'

function Welcome({ appName = 'DevinPOC' }) {
  return (
    <main className="welcome">
      <section className="welcome__card">
        <span className="welcome__badge">React + Vite</span>
        <h1 className="welcome__title">Welcome to {appName}</h1>
        <p className="welcome__subtitle">
          A simple sample React application to get you started.
        </p>
        <div className="welcome__actions">
          <a
            className="welcome__button welcome__button--primary"
            href="https://react.dev/"
            target="_blank"
            rel="noreferrer"
          >
            Learn React
          </a>
          <a
            className="welcome__button"
            href="https://vite.dev/"
            target="_blank"
            rel="noreferrer"
          >
            Learn Vite
          </a>
        </div>
      </section>
    </main>
  )
}

export default Welcome
