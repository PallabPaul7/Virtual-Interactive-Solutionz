import ThemeToggle from "./ThemeToggle"

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4">
      <h1 className="text-xl font-bold">ViSolutionz</h1>

      <div className="flex gap-6 items-center">
        <a href="#services">Services</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
        <ThemeToggle />
      </div>
    </nav>
  )
}
