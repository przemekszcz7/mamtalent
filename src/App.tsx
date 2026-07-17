import { useState } from 'react';
import { Phone, Mail, MapPin, Facebook, Clock, ArrowRight, Check } from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const logoUrl = "https://i.ibb.co/zVCvzDmQ/292448133-335712222094603-7112011036858169805-n.jpg";

  return (
    <div className="min-h-screen bg-[#FBF9F0] text-[#5C5636] font-sans selection:bg-[#CCBC6F]/30 selection:text-[#2A2618]" id="top">
      
      {/* 2. NAVIGATION (sticky) */}
      <header className="sticky top-0 z-50 bg-[#FBF9F0]/96 backdrop-blur-[14px] border-b border-[#E8E0C4] transition-all duration-300">
        <div className="max-w-[1080px] mx-auto px-6 h-16 flex items-center justify-between">
          
          {/* Left Brand Area */}
          <a href="#top" className="flex items-center gap-3.5 group">
            <img 
              src={logoUrl} 
              alt="Logo Mam Talent" 
              className="w-10 h-10 rounded-full object-cover border border-[#E8E0C4] shadow-sm transition-transform duration-300 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-[0.68rem] font-light text-[#8A8460] uppercase tracking-[0.16em] font-sans">
                Ognisko Muzyczne
              </span>
              <span className="text-xl font-dancing font-semibold text-[#9C8A42] tracking-wide">
                Mam Talent
              </span>
            </div>
          </a>

          {/* Navigation Toggle Button */}
          <button 
            onClick={() => setIsMenuOpen(true)}
            className={`md:hidden p-1 text-2xl select-none focus:outline-none transition-all duration-300 text-[#5C5636] hover:text-[#9C8A42] ${isMenuOpen ? 'opacity-0 pointer-events-none scale-75' : 'opacity-100 scale-100'}`}
            aria-label="Menu"
          >
            ≡
          </button>

          {/* Nav Links */}
          <nav className={`
            md:flex md:items-center md:gap-6
            fixed inset-0 bg-[#FBF9F0] flex flex-col justify-center items-center gap-8 z-50 p-10 h-screen shadow-lg
            transition-all duration-300 ease-out md:static md:bg-transparent md:flex-row md:p-0 md:h-auto md:shadow-none
            ${isMenuOpen 
              ? 'opacity-100 translate-y-0 pointer-events-auto visible' 
              : 'opacity-0 -translate-y-5 pointer-events-none invisible md:opacity-100 md:translate-y-0 md:pointer-events-auto md:visible'
            }
          `}>
            {/* Close button for mobile inside the overlay */}
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-6 right-6 text-3xl font-light cursor-pointer text-[#5C5636] hover:text-[#9C8A42] md:hidden focus:outline-none transition-colors duration-200"
              aria-label="Zamknij menu"
            >
              ×
            </button>
            
            <a 
              href="#about" 
              onClick={() => setIsMenuOpen(false)}
              className="font-sans font-medium text-[0.85rem] tracking-[0.06em] text-[#5C5636] hover:text-[#9C8A42] transition-colors duration-200"
            >
              O Nas
            </a>
            <a 
              href="#lessons" 
              onClick={() => setIsMenuOpen(false)}
              className="font-sans font-medium text-[0.85rem] tracking-[0.06em] text-[#5C5636] hover:text-[#9C8A42] transition-colors duration-200"
            >
              Nauka
            </a>
            <a 
              href="#gallery" 
              onClick={() => setIsMenuOpen(false)}
              className="font-sans font-medium text-[0.85rem] tracking-[0.06em] text-[#5C5636] hover:text-[#9C8A42] transition-colors duration-200"
            >
              Galeria
            </a>
            <a 
              href="#hours" 
              onClick={() => setIsMenuOpen(false)}
              className="font-sans font-medium text-[0.85rem] tracking-[0.06em] text-[#5C5636] hover:text-[#9C8A42] transition-colors duration-200"
            >
              Godziny
            </a>
            <a 
              href="#contact" 
              onClick={() => setIsMenuOpen(false)}
              className="font-sans font-medium text-[0.85rem] tracking-[0.06em] text-[#5C5636] hover:text-[#9C8A42] transition-colors duration-200 mr-2"
            >
              Kontakt
            </a>

            {/* Sticky Far Right Button */}
            <a 
              href="#contact" 
              onClick={() => setIsMenuOpen(false)}
              className="gold-gradient text-white font-sans font-semibold text-[0.85rem] py-2.5 px-6 rounded-full soft-glow-shadow hover:scale-[1.03] transition-all duration-300"
            >
              Zapisz się
            </a>
          </nav>

        </div>
      </header>

      {/* 3. HERO (min-height: 100vh) */}
      <section className="relative min-h-[calc(100vh-70px)] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#2A2618] via-[#5C5636] to-[#9C8A42] py-24 border-none">
        
        {/* Soft gold radial glows */}
        <div className="absolute top-[10%] left-[5%] w-[350px] h-[350px] rounded-full filter blur-[100px] bg-[#CCBC6F]/20 pointer-events-none" />
        <div className="absolute bottom-[10%] right-[5%] w-[450px] h-[450px] rounded-full filter blur-[100px] bg-[#C4B162]/25 pointer-events-none" />
        
        {/* Subtle music grid lines decoration */}
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#C4B162_1px,transparent_1px)] [background-size:16px_16px]" />

        {/* Content */}
        <div className="relative z-10 max-w-[760px] mx-auto px-6 text-center flex flex-col items-center">
          
          <span className="font-sans font-medium text-[0.75rem] sm:text-[0.82rem] tracking-[0.22em] text-[#CCBC6F] uppercase mb-4">
            Rawa Mazowiecka · ul. Zwolińskiego 10A
          </span>

          <div className="ornament">
            <span className="orn-line bg-[#CCBC6F]/40"></span>
            <span className="orn-note text-[#CCBC6F]">♪</span>
            <span className="orn-line bg-[#CCBC6F]/40"></span>
          </div>

          <h1 className="mt-2 text-center flex flex-col gap-1 sm:gap-3">
            <span className="font-serif font-light text-white text-[0.8rem] sm:text-[1.05rem] tracking-[0.32em] uppercase">
              OGNISKO MUZYCZNE
            </span>
            <span className="text-6xl sm:text-7xl lg:text-8xl font-dancing font-semibold text-[#CCBC6F] py-2 drop-shadow-md">
              Mam Talent
            </span>
          </h1>

          <p className="mt-6 font-sans font-light text-white/85 text-[1.05rem] sm:text-[1.15rem] leading-[1.8] max-w-[500px]">
            Nauka gry na pianinie, keyboardzie i akordeonie. Odkryj swój talent razem z nami w przyjaznej atmosferze.
          </p>

          {/* Instrument Chips */}
          <div className="flex flex-wrap gap-2.5 sm:gap-3 justify-center my-8 max-w-[550px]">
            <span className="bg-[#CCBC6F]/15 border border-[#CCBC6F]/40 rounded-full px-4.5 py-1.5 text-white font-sans text-[0.85rem] tracking-wide flex items-center gap-1.5 shadow-sm">
              Pianino
            </span>
            <span className="bg-[#CCBC6F]/15 border border-[#CCBC6F]/40 rounded-full px-4.5 py-1.5 text-white font-sans text-[0.85rem] tracking-wide flex items-center gap-1.5 shadow-sm">
              Keyboard
            </span>
            <span className="bg-[#CCBC6F]/15 border border-[#CCBC6F]/40 rounded-full px-4.5 py-1.5 text-white font-sans text-[0.85rem] tracking-wide flex items-center gap-1.5 shadow-sm">
              Akordeon
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-3">
            <a 
              href="tel:695625157" 
              className="gold-gradient text-[#2A2618] font-sans font-semibold text-[0.92rem] tracking-wide py-4 px-9 rounded-full soft-glow-shadow hover:scale-[1.03] transition-all duration-300"
            >
              ZAPISZ SIĘ NA LEKCJĘ
            </a>
            <a 
              href="#gallery" 
              className="border-1.5 border-white/30 text-white font-sans font-medium text-[0.92rem] tracking-wide py-4 px-9 rounded-full hover:border-white hover:bg-white/5 transition-all duration-300"
            >
              ZOBACZ GALERIĘ
            </a>
          </div>

        </div>
      </section>

      {/* 4. ABOUT SECTION & LESSONS */}
      <section className="bg-white py-24 border-b border-[#E8E0C4]" id="about">
        <div className="max-w-[1080px] mx-auto px-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column (55% width approx -> 7 cols) */}
            <div className="lg:col-span-7 flex flex-col">
              
              <span className="section-label mb-2">O NAS</span>
              
              <div className="flex items-center gap-4 my-2">
                <span className="w-10 h-px bg-gradient-to-r from-[#C4B162] to-transparent"></span>
                <span className="font-serif text-[#9C8A42] text-[1.05rem] italic">Uwolnij swoją pasję</span>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-[2.6rem] font-serif font-bold text-[#2A2618] leading-tight mt-2">
                Każdy ma talent — trzeba go tylko odkryć.
              </h2>
              
              <div className="h-[3px] bg-gradient-to-r from-[#C4B162] to-[#CCBC6F] w-[56px] my-6 rounded-full" />

              <div className="space-y-4 font-sans text-[#5C5636] leading-[1.8] text-[1rem]">
                <p>
                  Ognisko Muzyczne <strong className="font-semibold text-[#2A2618]">Mam Talent</strong> w Rawie Mazowieckiej to miejsce, gdzie uczymy gry na pianinie, keyboardzie i akordeonie — indywidualnie, w przyjaznej atmosferze.
                </p>
                <p>
                  Niezależnie od wieku i doświadczenia, pomożemy Ci rozwinąć muzyczny talent krok po kroku. Nasz program zajęć dostosowujemy do indywidualnych możliwości oraz oczekiwań każdego ucznia — od klasycznych etiud po nowoczesne aranżacje rozrywkowe.
                </p>
              </div>

              {/* Feature Rows */}
              <div className="mt-10 border-t border-[#E8E0C4] divide-y divide-[#E8E0C4]" id="lessons">
                <div className="py-4.5 flex items-start gap-4">
                  <span className="text-[#9C8A42] text-lg font-serif mt-0.5">♪</span>
                  <div>
                    <h3 className="font-sans font-semibold text-[#2A2618] text-[1.05rem] flex items-center gap-2">
                      Pianino
                    </h3>
                    <p className="text-sm text-[#8A8460] mt-1 font-sans">
                      Nauka klasyczna i nowoczesna, dla dzieci, młodzieży i dorosłych. Opanuj technikę i poczuj radość z gry na instrumencie klawiszowym o głębokim brzmieniu.
                    </p>
                  </div>
                </div>

                <div className="py-4.5 flex items-start gap-4">
                  <span className="text-[#9C8A42] text-lg font-serif mt-0.5">♪</span>
                  <div>
                    <h3 className="font-sans font-semibold text-[#2A2618] text-[1.05rem] flex items-center gap-2">
                      Keyboard
                    </h3>
                    <p className="text-sm text-[#8A8460] mt-1 font-sans">
                      Szybki start w świat muzyki elektronicznej. Poznaj akompaniament, syntezę dźwięku i nowoczesną aranżację muzyczną w przystępny sposób.
                    </p>
                  </div>
                </div>

                <div className="py-4.5 flex items-start gap-4">
                  <span className="text-[#9C8A42] text-lg font-serif mt-0.5">♪</span>
                  <div>
                    <h3 className="font-sans font-semibold text-[#2A2618] text-[1.05rem] flex items-center gap-2">
                      Akordeon
                    </h3>
                    <p className="text-sm text-[#8A8460] mt-1 font-sans">
                      Tradycja i niezwykła wszechstronność instrumentu. Odkryj sekrety gry na akordeonie klawiszowym lub guzikowym, od klasyki po muzykę ludową i rozrywkową.
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column (45% width approx -> 5 cols) */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              
              <div className="bg-gradient-to-br from-[#2A2618] to-[#353018] p-8 sm:p-9 rounded-xl soft-glow-shadow text-white relative overflow-hidden border border-[#C4B162]/30">
                
                {/* Visual decoration inside card */}
                <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-[#CCBC6F]/5 filter blur-2xl pointer-events-none" />
                
                <div className="flex items-center gap-4 mb-8">
                  <img 
                    src={logoUrl} 
                    alt="Logo Mam Talent" 
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#CCBC6F]"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="font-sans font-medium text-[#CCBC6F] text-[0.72rem] tracking-[0.22em] uppercase block">
                      ZAPISY TRWAJĄ
                    </span>
                    <h4 className="font-dancing text-2xl font-semibold text-white mt-0.5">
                      Rozpocznij naukę
                    </h4>
                  </div>
                </div>

                <p className="font-sans font-light text-white/70 text-sm leading-[1.7] mb-8">
                  Zajęcia prowadzone są w trybie indywidualnym, co zapewnia maksymalną efektywność oraz dopasowanie tempa nauki do ucznia. Zadzwoń lub wyślij e-mail, aby zarezerwować termin!
                </p>

                <div className="space-y-6">
                  
                  {/* Phone Item */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#CCBC6F] border border-white/10 group-hover:bg-[#C4B162]/20 group-hover:border-[#CCBC6F]/40 transition-all duration-300">
                      <Phone className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="text-[0.68rem] tracking-[0.1em] text-white/40 uppercase block font-sans">
                        Telefon kontaktowy
                      </span>
                      <a 
                        href="tel:695625157" 
                        className="font-serif font-bold text-white text-[1.45rem] hover:text-[#CCBC6F] transition-colors duration-200 block mt-0.5"
                      >
                        695 625 157
                      </a>
                    </div>
                  </div>

                  {/* Email Item */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#CCBC6F] border border-white/10 group-hover:bg-[#C4B162]/20 group-hover:border-[#CCBC6F]/40 transition-all duration-300">
                      <Mail className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="text-[0.68rem] tracking-[0.1em] text-white/40 uppercase block font-sans">
                        Adres E-Mail
                      </span>
                      <a 
                        href="mailto:daniel1865@wp.pl" 
                        className="font-sans font-medium text-white/90 text-sm hover:text-[#CCBC6F] transition-colors duration-200 block mt-1"
                      >
                        daniel1865@wp.pl
                      </a>
                    </div>
                  </div>

                  {/* Address Item */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#CCBC6F] border border-white/10 group-hover:bg-[#C4B162]/20 group-hover:border-[#CCBC6F]/40 transition-all duration-300">
                      <MapPin className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="text-[0.68rem] tracking-[0.1em] text-white/40 uppercase block font-sans">
                        Lokalizacja ogniska
                      </span>
                      <span className="font-sans text-white/90 text-sm block mt-1 leading-relaxed">
                        ul. Zwolińskiego 10A,<br />
                        96-200 Rawa Mazowiecka
                      </span>
                    </div>
                  </div>

                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <a 
                    href="#contact" 
                    className="font-sans font-medium text-[#CCBC6F] hover:text-white text-xs tracking-wider uppercase flex items-center gap-1.5 transition-colors duration-200"
                  >
                    Przejdź do formularza i mapy <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 5. GALLERY SECTION — CSS-only expandable */}
      <section className="bg-[#F5F0DC] py-24 border-b border-[#E8E0C4]" id="gallery">
        <div className="max-w-[1080px] mx-auto px-6 text-center">
          
          <span className="section-label mb-2">GALERIA WYSTĘPÓW</span>
          
          <div className="ornament">
            <span className="orn-line"></span>
            <span className="orn-note">♪</span>
            <span className="orn-line"></span>
          </div>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#2A2618]">
            Nasi uczniowie na scenie
          </h2>
          
          <p className="mt-4 font-sans font-light text-[#5C5636] max-w-[500px] mx-auto text-sm sm:text-base leading-relaxed mb-14">
            Zobacz zdjęcia z naszych lekcji, recitali oraz występów publicznych. Jesteśmy dumni z każdego kroku naprzód, jaki stawiają nasi utalentowani uczniowie!
          </p>

          {/* Sibling Checkbox for CSS-Only Hack */}
          <input type="checkbox" id="gallery-expand" className="gallery-cb" />

          {/* 3 Columns Desktop, 2 Tablet, 1 Mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left gallery-grid">
            
            {/* Image 1 */}
            <div className="relative overflow-hidden rounded-xl bg-white p-2.5 border border-[#E8E0C4] shadow-sm group">
              <div className="overflow-hidden rounded-lg aspect-[4/3]">
                <img 
                  src="https://i.ibb.co/s9pfwpXs/487303462-966482355684250-8643473588898530321-n.jpg" 
                  alt="Zajęcia w Ognisku Muzycznym" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:outline-[3px] group-hover:outline-[#C4B162]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Image 2 */}
            <div className="relative overflow-hidden rounded-xl bg-white p-2.5 border border-[#E8E0C4] shadow-sm group">
              <div className="overflow-hidden rounded-lg aspect-[4/3]">
                <img 
                  src="https://i.ibb.co/YFXSZnQG/487061421-966482419017577-5948893885703795107-n.jpg" 
                  alt="Uczeń gra na pianinie" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:outline-[3px] group-hover:outline-[#C4B162]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Image 3 */}
            <div className="relative overflow-hidden rounded-xl bg-white p-2.5 border border-[#E8E0C4] shadow-sm group">
              <div className="overflow-hidden rounded-lg aspect-[4/3]">
                <img 
                  src="https://i.ibb.co/cHpGsBj/487096501-966482435684242-6746274114710023913-n.jpg" 
                  alt="Koncert akordeonowy" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:outline-[3px] group-hover:outline-[#C4B162]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Image 4 */}
            <div className="relative overflow-hidden rounded-xl bg-white p-2.5 border border-[#E8E0C4] shadow-sm group">
              <div className="overflow-hidden rounded-lg aspect-[4/3]">
                <img 
                  src="https://i.ibb.co/TDj09rtK/486716234-966482472350905-624350668540176963-n.jpg" 
                  alt="Występ ucznia" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:outline-[3px] group-hover:outline-[#C4B162]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Image 5 */}
            <div className="relative overflow-hidden rounded-xl bg-white p-2.5 border border-[#E8E0C4] shadow-sm group">
              <div className="overflow-hidden rounded-lg aspect-[4/3]">
                <img 
                  src="https://i.ibb.co/M5xB207X/578582478-1148143634184787-2973568060919465449-n.jpg" 
                  alt="Uczniowie na scenie" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:outline-[3px] group-hover:outline-[#C4B162]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* EXTRA IMAGE 7 (Hidden initially) */}
            <div className="relative overflow-hidden rounded-xl bg-white p-2.5 border border-[#E8E0C4] shadow-sm group gallery-extra">
              <div className="overflow-hidden rounded-lg aspect-[4/3]">
                <img 
                  src="https://i.ibb.co/mCGDVJ0X/578973348-1148143744184776-4265783444068110166-n.jpg" 
                  alt="Występ dyplomowy" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:outline-[3px] group-hover:outline-[#C4B162]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* EXTRA IMAGE 8 (Hidden initially) */}
            <div className="relative overflow-hidden rounded-xl bg-white p-2.5 border border-[#E8E0C4] shadow-sm group gallery-extra">
              <div className="overflow-hidden rounded-lg aspect-[4/3]">
                <img 
                  src="https://i.ibb.co/bRvZ0s74/581960354-1148143787518105-7079770734603629769-n.jpg" 
                  alt="Konkurs muzyczny" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:outline-[3px] group-hover:outline-[#C4B162]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* EXTRA IMAGE 9 (Hidden initially) */}
            <div className="relative overflow-hidden rounded-xl bg-white p-2.5 border border-[#E8E0C4] shadow-sm group gallery-extra">
              <div className="overflow-hidden rounded-lg aspect-[4/3]">
                <img 
                  src="https://i.ibb.co/208HSbcS/579678585-1148143820851435-6032703291275655046-n.jpg" 
                  alt="Zakończenie roku ogniska" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:outline-[3px] group-hover:outline-[#C4B162]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

          </div>

          {/* Toggle Button Container */}
          <div className="flex justify-center mt-12 gallery-toggle-container">
            <label 
              htmlFor="gallery-expand" 
              className="gallery-toggle-btn border border-[#C4B162] text-[#9C8A42] hover:bg-[#C4B162] hover:text-[#2A2618] font-sans font-semibold text-xs tracking-wider uppercase rounded-full px-8 py-3.5 select-none transition-all duration-300 shadow-sm"
            >
              <span className="show-all">POKAŻ WSZYSTKIE (8) ↓</span>
              <span className="hide-all">ZWIŃ ↑</span>
            </label>
          </div>

        </div>
      </section>

      {/* 6. HOURS SECTION */}
      <section className="bg-[#2A2618] py-24 border-b border-[#353018] relative overflow-hidden" id="hours">
        
        {/* Soft background glow */}
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full filter blur-[150px] bg-[#CCBC6F]/10 pointer-events-none" />

        <div className="relative z-10 max-w-[1080px] mx-auto px-6 text-center">
          
          <span className="font-sans font-medium text-[0.72rem] tracking-[0.22em] text-[#CCBC6F] uppercase mb-2 block">
            KIEDY UCZYMY
          </span>
          
          <div className="ornament">
            <span className="orn-line bg-[#CCBC6F]/30"></span>
            <span className="orn-note text-[#CCBC6F]">♪</span>
            <span className="orn-line bg-[#CCBC6F]/30"></span>
          </div>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-14">
            Godziny zajęć ogniska
          </h2>

          {/* Schedule Card */}
          <div className="max-w-[650px] mx-auto bg-[#353018] rounded-xl border border-[#CCBC6F]/20 shadow-xl overflow-hidden">
            
            {/* Gold Accent Header Bar */}
            <div className="h-1.5 bg-gradient-to-r from-[#C4B162] to-[#CCBC6F] w-full" />
            
            <div className="p-8 sm:p-10">
              
              <div className="flex items-center justify-center gap-3 text-[#CCBC6F] mb-6">
                <Clock className="w-5 h-5" />
                <span className="font-sans font-medium text-sm tracking-wide uppercase">Godziny otwarcia</span>
              </div>

              {/* Responsive 7-day table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left font-sans text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-[#CCBC6F] font-semibold">
                      <th className="py-4.5 font-medium tracking-wider uppercase text-xs w-[55%]">Dzień tygodnia</th>
                      <th className="py-4.5 font-medium tracking-wider uppercase text-xs">Godziny zajęć</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-white/95">
                    <tr className="hover:bg-white/5 transition-colors duration-150">
                      <td className="py-4 font-medium">Poniedziałek</td>
                      <td className="py-4 tracking-wide text-white/80">09:00 – 20:00</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors duration-150">
                      <td className="py-4 font-medium">Wtorek</td>
                      <td className="py-4 tracking-wide text-white/80">09:00 – 20:00</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors duration-150">
                      <td className="py-4 font-medium">Środa</td>
                      <td className="py-4 tracking-wide text-white/80">09:00 – 20:00</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors duration-150">
                      <td className="py-4 font-medium">Czwartek</td>
                      <td className="py-4 tracking-wide text-white/80">09:00 – 20:00</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors duration-150">
                      <td className="py-4 font-medium">Piątek</td>
                      <td className="py-4 tracking-wide text-white/80">09:00 – 20:00</td>
                    </tr>
                    <tr className="bg-[#C4B162]/5 hover:bg-[#C4B162]/10 transition-colors duration-150 text-[#CCBC6F]">
                      <td className="py-4 font-semibold">Sobota</td>
                      <td className="py-4 font-semibold tracking-wide">09:00 – 17:00</td>
                    </tr>
                    <tr className="text-white/40 hover:bg-white/2 transition-colors duration-150">
                      <td className="py-4 font-light italic">Niedziela</td>
                      <td className="py-4 font-light tracking-wider italic text-xs uppercase">ZAMKNIĘTE</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5 text-center">
                <p className="text-xs text-white/60 font-sans leading-relaxed">
                  Zajęcia indywidualne ustalane są bezpośrednio z nauczycielem prowadzącym.<br />
                  Istnieje możliwość elastycznego dopasowania godzin lekcyjnych.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 7. CONTACT SECTION */}
      <section className="bg-white py-24 border-b border-[#E8E0C4]" id="contact">
        <div className="max-w-[1080px] mx-auto px-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column (Contact details) */}
            <div className="lg:col-span-6 flex flex-col">
              
              <span className="section-label mb-2">KONTAKT</span>
              
              <div className="flex items-center gap-4 my-2">
                <span className="w-10 h-px bg-gradient-to-r from-[#C4B162] to-transparent"></span>
                <span className="font-serif text-[#9C8A42] text-[1.05rem] italic">Zacznijmy wspólną grę</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#2A2618] mt-2 mb-6">
                Skontaktuj się z nami
              </h2>

              <p className="font-sans font-light text-[#5C5636] leading-relaxed mb-10 text-[0.98rem]">
                Masz pytania dotyczące zajęć, cen lub chcesz umówić się na spotkanie? Jesteśmy do Twojej dyspozycji! Skontaktuj się z nami telefonicznie, napisz e-mail lub odwiedź nas osobiście w Rawie Mazowieckiej.
              </p>

              {/* Rows */}
              <div className="space-y-6.5 font-sans mb-10">
                
                {/* Phone row */}
                <div className="flex items-center gap-4.5 group">
                  <div className="w-11 h-11 rounded-full bg-[#F5F0DC] flex items-center justify-center text-[#9C8A42] group-hover:bg-[#C4B162] group-hover:text-[#2A2618] transition-all duration-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-[#8A8460] uppercase tracking-[0.08em] block font-medium">Zadzwoń do nas</span>
                    <a href="tel:695625157" className="text-lg font-bold text-[#2A2618] hover:text-[#9C8A42] transition-colors duration-150">
                      695 625 157
                    </a>
                  </div>
                </div>

                {/* Email row */}
                <div className="flex items-center gap-4.5 group">
                  <div className="w-11 h-11 rounded-full bg-[#F5F0DC] flex items-center justify-center text-[#9C8A42] group-hover:bg-[#C4B162] group-hover:text-[#2A2618] transition-all duration-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-[#8A8460] uppercase tracking-[0.08em] block font-medium">Napisz wiadomość</span>
                    <a href="mailto:daniel1865@wp.pl" className="text-base font-semibold text-[#2A2618] hover:text-[#9C8A42] transition-colors duration-150">
                      daniel1865@wp.pl
                    </a>
                  </div>
                </div>

                {/* Address row */}
                <div className="flex items-center gap-4.5 group">
                  <div className="w-11 h-11 rounded-full bg-[#F5F0DC] flex items-center justify-center text-[#9C8A42] group-hover:bg-[#C4B162] group-hover:text-[#2A2618] transition-all duration-300">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-[#8A8460] uppercase tracking-[0.08em] block font-medium">Adres stacjonarny</span>
                    <span className="text-base font-semibold text-[#2A2618]">
                      ul. Zwolińskiego 10A, 96-200 Rawa Mazowiecka
                    </span>
                  </div>
                </div>

                {/* Facebook row */}
                <div className="flex items-center gap-4.5 group">
                  <div className="w-11 h-11 rounded-full bg-[#F5F0DC] flex items-center justify-center text-[#9C8A42] group-hover:bg-[#C4B162] group-hover:text-[#2A2618] transition-all duration-300">
                    <Facebook className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-[#8A8460] uppercase tracking-[0.08em] block font-medium">Nasz profil społecznościowy</span>
                    <a 
                      href="https://www.facebook.com/profile.php?id=100063574932311" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-base font-semibold text-[#2A2618] hover:text-[#9C8A42] transition-colors duration-150 flex items-center gap-1"
                    >
                      Ognisko Muzyczne Mam Talent na Facebooku <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

              </div>

              {/* Action Button */}
              <div>
                <a 
                  href="tel:695625157" 
                  className="gold-gradient text-[#2A2618] font-sans font-bold text-[0.92rem] tracking-wide py-4 px-10 rounded-full inline-flex items-center gap-3.5 soft-glow-shadow hover:scale-[1.02] transition-all duration-300"
                >
                  <Phone className="w-4.5 h-4.5" /> ZADZWOŃ: 695 625 157
                </a>
              </div>

            </div>

            {/* Right Column (Google Maps embed) */}
            <div className="lg:col-span-6 w-full">
              <div className="bg-[#F5F0DC] p-3 rounded-2xl border border-[#E8E0C4] shadow-sm overflow-hidden h-full">
                <div className="map-responsive shadow-inner">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2469.559317888989!2d20.248851712654652!3d51.759381392146246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4719705650567caf%3A0x2b286bf1a1f53073!2sZwoli%C5%84skiego%2010A%2C%2096-200%20Rawa%20Mazowiecka!5e0!3m2!1spl!2spl!4v1784278564971!5m2!1spl!2spl" 
                    width="100%" 
                    height="380" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
                <div className="p-4 bg-white/50 rounded-xl mt-3 text-center border border-[#E8E0C4]/40">
                  <p className="text-xs text-[#8A8460] font-sans">
                    Nasz lokal mieści się na ul. Zwolińskiego 10A w Rawie Mazowieckiej.<br />
                    Łatwy dojazd i wygodne parkowanie dla rodziców dowożących dzieci.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-[#2A2618] text-white py-16">
        <div className="max-w-[1080px] mx-auto px-6">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start border-b border-white/10 pb-12">
            
            {/* Left Area - Brand */}
            <div className="md:col-span-5 flex flex-col gap-4">
              <div className="flex items-center gap-3.5">
                <img 
                  src={logoUrl} 
                  alt="Logo Mam Talent" 
                  className="w-12 h-12 rounded-full object-cover border border-[#CCBC6F]"
                  referrerPolicy="no-referrer"
                />
                <div className="flex flex-col">
                  <span className="text-[0.65rem] font-light text-[#CCBC6F] uppercase tracking-[0.16em] font-sans">
                    Ognisko Muzyczne
                  </span>
                  <span className="text-2xl font-dancing font-semibold text-white">
                    Mam Talent
                  </span>
                </div>
              </div>
              <p className="font-sans font-light text-white/50 text-sm max-w-[340px] leading-relaxed">
                Indywidualne lekcje gry na instrumentach klawiszowych i akordeonie w Rawie Mazowieckiej. Odkrywamy i rozwijamy talenty muzyczne od podstaw.
              </p>
            </div>

            {/* Middle Area - Address/Contact */}
            <div className="md:col-span-4 flex flex-col gap-3">
              <h4 className="font-sans font-semibold text-[#CCBC6F] text-xs uppercase tracking-wider mb-2">
                Kontakt i adres
              </h4>
              <div className="space-y-2 text-sm font-sans text-white/75">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#CCBC6F] shrink-0 mt-0.5" />
                  <span>ul. Zwolińskiego 10A, 96-200 Rawa Mazowiecka</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#CCBC6F] shrink-0" />
                  <a href="tel:695625157" className="hover:text-[#CCBC6F] transition-colors duration-150">
                    695 625 157
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#CCBC6F] shrink-0" />
                  <a href="mailto:daniel1865@wp.pl" className="hover:text-[#CCBC6F] transition-colors duration-150">
                    daniel1865@wp.pl
                  </a>
                </p>
              </div>
            </div>

            {/* Right Area - Quick Navigation */}
            <div className="md:col-span-3 flex flex-col gap-3">
              <h4 className="font-sans font-semibold text-[#CCBC6F] text-xs uppercase tracking-wider mb-2">
                Nawigacja
              </h4>
              <div className="grid grid-cols-2 gap-2 text-sm font-sans text-white/60">
                <a href="#about" className="hover:text-white transition-colors duration-150">O nas</a>
                <a href="#lessons" className="hover:text-white transition-colors duration-150">Nauka</a>
                <a href="#gallery" className="hover:text-white transition-colors duration-150">Galeria</a>
                <a href="#hours" className="hover:text-white transition-colors duration-150">Godziny</a>
                <a href="#contact" className="hover:text-white transition-colors duration-150 col-span-2">Zapisz się</a>
                <a 
                  href="https://www.facebook.com/profile.php?id=100063574932311" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-[#CCBC6F] hover:text-white transition-colors duration-150 col-span-2 flex items-center gap-1.5 mt-2"
                >
                  <Facebook className="w-4 h-4" /> Facebook Profile
                </a>
              </div>
            </div>

          </div>

          {/* Bottom Area - Copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 text-xs font-sans text-white/40">
            <p>© {new Date().getFullYear()} Ognisko Muzyczne "Mam Talent". Wszelkie prawa zastrzeżone.</p>
            <p className="flex items-center gap-1.5">
              Projekt i wykonanie · <span className="font-dancing text-white/60 text-sm">Mam Talent Academy</span>
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}
