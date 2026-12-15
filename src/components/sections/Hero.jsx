import { heroImage } from '../../data/content.js'

export default function Hero() {
  return (
    <section id="home" className="relative mx-auto max-w-[1440px]">
      <img src={heroImage} alt="Rattan chair beside a potted palm" className="h-[300px] w-full object-cover object-[22%_50%] sm:h-[440px] lg:h-[min(50vw,720px)] lg:object-center" />
      <div className="relative mx-4 -mt-6 rounded-[10px] bg-cream p-6 sm:mx-10 sm:p-10 lg:absolute lg:top-[22%] lg:right-[4%] lg:m-0 lg:w-[min(643px,45%)] lg:p-[clamp(24px,2.8vw,40px)] lg:pb-[clamp(28px,4.2vw,60px)]">
        <p className="font-semibold tracking-[3px]">New Arrival</p>
        <h1 className="mt-1 text-[32px] leading-tight font-bold text-gold sm:text-[44px] lg:text-[clamp(32px,3.6vw,52px)] lg:leading-[1.25]">
          Discover Our <br /> New Collection
        </h1>
        <p className="mt-4 text-sm font-medium md:text-lg md:leading-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
        </p>
        <a href="#shop" className="mt-8 inline-block bg-gold px-[72px] py-4 font-bold text-white transition hover:brightness-110 lg:mt-[clamp(20px,3.2vw,46px)] lg:py-[clamp(14px,1.7vw,25px)]">
          BUY NOW
        </a>
      </div>
    </section>
  )
}
