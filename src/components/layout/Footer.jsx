import Logo from '../ui/Logo.jsx'
import FooterColumn from './FooterColumn.jsx'
import Newsletter from './Newsletter.jsx'
import { footerColumns } from '../../data/content.js'

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-[#d9d9d9]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-10 px-4 py-12 md:grid-cols-3 md:px-8 xl:grid-cols-[1.4fr_1fr_1fr_1fr_1.5fr] xl:px-[60px] xl:pb-[110px]">
        <div className="col-span-2 md:col-span-3 xl:col-span-1">
          <Logo />
          <address className="mt-6 max-w-[280px] text-[#9f9f9f] not-italic">
            400 University Drive Suite 200 Coral Gables, FL 33134 USA
          </address>
        </div>
        {footerColumns.map((col) => (
          <FooterColumn key={col.title} {...col} />
        ))}
        <div className="col-span-2 md:col-span-2 xl:col-span-1">
          <Newsletter />
        </div>
      </div>
    </footer>
  )
}
