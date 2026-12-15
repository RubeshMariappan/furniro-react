export default function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="mb-6 text-lg font-semibold text-black md:mb-9">{title}</h3>
      <ul className="space-y-4 md:space-y-6">
        {links.map((link) => (
          <li key={link}>
            <a href="#home" className="text-[#777] hover:text-gold">{link}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}
