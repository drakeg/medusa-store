import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function Hero() {
  return (
    <section className="bg-[#e8ece7]">
      <div className="content-container grid items-center small:grid-cols-2 gap-8 py-12 small:py-20">
        <div className="max-w-[540px]">
          <p className="text-sm font-medium text-[#405950] mb-5">The everyday collection</p>
          <h1 className="text-5xl small:text-6xl leading-[1.05] tracking-tight font-semibold text-[#203a32]">Good basics.<br/>Better days.</h1>
          <p className="mt-6 text-lg leading-relaxed text-[#405950]">Explore comfortable clothing and simple essentials for wherever the day takes you.</p>
          <LocalizedClientLink href="/store" className="inline-flex mt-8 bg-[#253b36] text-white px-7 py-4 text-sm font-semibold hover:bg-[#162c26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Shop the collection</LocalizedClientLink>
        </div>
        <div className="relative aspect-[5/4] overflow-hidden bg-[#d5ddd5]">
          {/* Demo image from the Medusa starter catalog. */}
          <img src="https://medusa-public-images.s3.eu-west-1.amazonaws.com/sweatshirt-vintage-front.png" alt="Classic crewneck sweatshirt" className="absolute inset-0 h-full w-full object-contain" />
        </div>
      </div>
    </section>
  )
}
