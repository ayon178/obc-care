"use client"

import Navbar from "@/components/shared/Navbar"
import Footer from "@/components/footer"
import AboutTeam from "@/components/about/about-team"
import AboutBanner from "@/components/about/about-banner"
import AboutIntro from "@/components/about/about-intro"
import AboutWhyChooseUs from "@/components/about/about-why-choose-us"
import AboutMissionVision from "@/components/about/about-mission-vision"
import AboutStats from "@/components/about/about-stats"
import AboutTestimonials from "@/components/about/about-testimonials"
import AboutCTA from "@/components/about/about-cta"
import { useTranslations } from "next-intl"
import { Check, ExternalLink } from "lucide-react"

export default function AboutUsPage() {
  const t = useTranslations("AboutUsPage")

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <AboutBanner />
      <AboutIntro />
      <AboutWhyChooseUs />
      <AboutMissionVision />
      <AboutStats />
      <AboutTeam />

      {/* SECTION 4: EXPLORE THE OBC CARE */}
      <section className="py-20 lg:py-24 bg-background relative border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-secondary dark:text-white leading-tight uppercase">
              {t("section4.title")}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-medium">
              {t("section4.subtitle")}
            </p>
          </div>

          {/* Company Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8 max-w-7xl mx-auto items-stretch">
            
            {/* Card 1: OBC Care (Current Website) */}
            <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:shadow-lg hover:border-[#92c83e]/50 transition-all duration-300 group">
              <div className="flex flex-col">
                {/* Brand Logo Image */}
                <div className="h-[80px] w-full relative flex items-center justify-start overflow-hidden">
                  <img
                    src="/images/design-mode/Whats-App-Image-2025-11-03-at-19-02-48-fd85551c.jpg"
                    alt={t("section4.opt3Title")}
                    className="h-16 w-auto object-contain object-left"
                  />
                </div>
                <h4 className="text-lg font-normal tracking-tight text-foreground group-hover:text-[#92c83e] transition-colors uppercase leading-snug mt-0">
                  {t("section4.opt3Title")}
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-medium mt-4">
                  {t("section4.opt3Desc")}
                </p>
              </div>
              <div className="pt-4 border-t border-border/45 flex items-center gap-2 text-xs sm:text-sm font-black text-[#92c83e]">
                <Check className="w-5 h-5" />
                <span>{t("section4.opt3Current")}</span>
              </div>
            </div>

            {/* Card 2: OBC Pet Care (External link) */}
            <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:shadow-lg hover:border-[#92c83e]/50 transition-all duration-300 group">
              <div className="flex flex-col">
                {/* Brand Logo Image */}
                <div className="h-[80px] w-full relative flex items-center justify-start overflow-hidden">
                  <img
                    src="/about/obc_petcare_logo.png"
                    alt={t("section4.opt1Title")}
                    className="h-[46px] w-auto object-contain object-left"
                  />
                </div>
                <h4 className="text-lg font-normal tracking-tight text-foreground group-hover:text-[#92c83e] transition-colors uppercase leading-snug mt-0">
                  {t("section4.opt1Title")}
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-medium mt-4">
                  {t("section4.opt1Desc")}
                </p>
              </div>
              <div className="pt-4 border-t border-border/45">
                <a
                  href="https://www.obc-petcare.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#92c83e]/10 group-hover:bg-[#92c83e] text-[#142e19] group-hover:text-white font-extrabold text-xs sm:text-sm px-4 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{t("section4.opt1Btn")}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Card 3: OBC Life Care (External link) */}
            <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:shadow-lg hover:border-[#92c83e]/50 transition-all duration-300 group">
              <div className="flex flex-col">
                {/* Brand Logo Image */}
                <div className="h-[80px] w-full relative flex items-center justify-start overflow-hidden">
                  <img
                    src="/about/obc_lifecare_logo.png"
                    alt={t("section4.opt2Title")}
                    className="h-10 w-auto object-contain object-left"
                  />
                </div>
                <h4 className="text-lg font-normal tracking-tight text-foreground group-hover:text-[#92c83e] transition-colors uppercase leading-snug mt-0">
                  {t("section4.opt2Title")}
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-medium mt-4">
                  {t("section4.opt2Desc")}
                </p>
              </div>
              <div className="pt-4 border-t border-border/45">
                <a
                  href="https://obc-lifecare.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#92c83e]/10 group-hover:bg-[#92c83e] text-[#142e19] group-hover:text-white font-extrabold text-xs sm:text-sm px-4 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{t("section4.opt2Btn")}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Card 4: OBC Angels Care (External link) */}
            <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:shadow-lg hover:border-[#92c83e]/50 transition-all duration-300 group">
              <div className="flex flex-col">
                {/* Brand Logo Image */}
                <div className="h-[80px] w-full relative flex items-center justify-start overflow-hidden">
                  <img
                    src="/about/obc_angelscare_logo.png"
                    alt={t("section4.opt4Title")}
                    className="h-14 w-auto object-contain object-left"
                  />
                </div>
                <h4 className="text-lg font-normal tracking-tight text-foreground group-hover:text-[#92c83e] transition-colors uppercase leading-snug mt-0">
                  {t("section4.opt4Title")}
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-medium mt-4">
                  {t("section4.opt4Desc")}
                </p>
              </div>
              <div className="pt-4 border-t border-border/45">
                <a
                  href="https://obc-angelscare.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#92c83e]/10 group-hover:bg-[#92c83e] text-[#142e19] group-hover:text-white font-extrabold text-xs sm:text-sm px-4 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{t("section4.opt4Btn")}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      <AboutTestimonials />
      <AboutCTA />
      <Footer />
    </main>
  )
}
