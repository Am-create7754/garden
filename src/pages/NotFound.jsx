import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-cream px-6 pt-28 text-center">
      <div>
        <p className="eyebrow justify-center text-turf">404</p>
        <h1 className="mt-5 text-5xl text-forest sm:text-6xl">This path is a little overgrown.</h1>
        <p className="mx-auto mt-5 max-w-md text-moss">The page you’re looking for doesn’t exist. Let’s get you back to the lawn.</p>
        <Link to="/" className="btn-forest mt-9">
          Back to home
        </Link>
      </div>
    </section>
  )
}
