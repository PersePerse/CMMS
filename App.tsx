
import React, { useState } from 'react';
import { 
  Settings, 
  BarChart3, 
  Package, 
  CalendarCheck, 
  Users, 
  Activity, 
  PieChart, 
  Zap, 
  Building2, 
  Factory, 
  Hotel, 
  Stethoscope, 
  Dumbbell, 
  ShoppingCart, 
  Mail, 
  Phone, 
  CheckCircle2, 
  XCircle,
  ArrowRight,
  Menu,
  X
} from 'lucide-react';

// --- Types ---
interface FeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface IndustryProps {
  icon: React.ReactNode;
  title: string;
}

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center space-x-2">
            <Settings className="w-10 h-10 text-[#00B050] animate-spin-slow" />
            <span className="text-2xl font-bold tracking-tight text-slate-900">CMMS</span>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#features" className="text-slate-600 hover:text-[#00B050] transition-colors">ფუნქციები</a>
            <a href="#industries" className="text-slate-600 hover:text-[#00B050] transition-colors">ინდუსტრიები</a>
            <a href="#benefits" className="text-slate-600 hover:text-[#00B050] transition-colors">უპირატესობები</a>
            <a href="#contact" className="bg-[#00B050] text-white px-6 py-2.5 rounded-full hover:bg-[#009040] transition-all shadow-lg shadow-green-200">კონსულტაცია</a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 p-4 space-y-4 shadow-xl">
          <a href="#features" onClick={() => setIsOpen(false)} className="block text-slate-600 py-2">ფუნქციები</a>
          <a href="#industries" onClick={() => setIsOpen(false)} className="block text-slate-600 py-2">ინდუსტრიები</a>
          <a href="#benefits" onClick={() => setIsOpen(false)} className="block text-slate-600 py-2">უპირატესობები</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="block bg-[#00B050] text-white text-center px-6 py-3 rounded-xl">დაგვიკავშირდით</a>
        </div>
      )}
    </nav>
  );
};

const FeatureCard: React.FC<FeatureProps> = ({ icon, title, description }) => (
  <div className="p-8 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all group">
    <div className="w-14 h-14 bg-green-50 text-[#00B050] rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#00B050] group-hover:text-white transition-colors">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3 text-slate-900">{title}</h3>
    <p className="text-slate-500 leading-relaxed">{description}</p>
  </div>
);

const IndustryCard: React.FC<IndustryProps> = ({ icon, title }) => (
  <div className="flex flex-col items-center p-6 bg-slate-50 rounded-2xl border border-slate-200 hover:bg-white hover:shadow-md transition-all">
    <div className="text-[#00B050] mb-4">{icon}</div>
    <span className="font-medium text-slate-700 text-center">{title}</span>
  </div>
);

const App = () => {
  const [formData, setFormData] = useState({ name: '', company: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', company: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-green-50/50 rounded-l-[100px] hidden lg:block"></div>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center space-x-2 bg-green-50 text-[#00B050] px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-[#00B050]/20">
              <Zap className="w-4 h-4" />
              <span>ციფრული ტრანსფორმაციის ახალი ეტაპი</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6">
              მართეთ თქვენი <span className="text-[#00B050] underline decoration-[#00B050]/20 underline-offset-8">აქტივები</span> ჭკვიანურად
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
              CMMS არის ციფრული სისტემა, რომელიც აერთიანებს ტექნიკური მომსახურების ყველა პროცესს ერთ პლატფორმაზე. გაზარდეთ ეფექტურობა და შეამცირეთ ხარჯები დღესვე.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <a href="#contact" className="bg-[#00B050] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#009040] shadow-xl shadow-green-200 transition-all flex items-center justify-center space-x-2">
                <span>დაიწყეთ ახლა</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#features" className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center">
                გაიგეთ მეტი
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-tr from-[#00B050] to-green-400 rounded-[2rem] p-4 shadow-2xl rotate-2">
              <img 
                src="https://picsum.photos/seed/cmms/800/600" 
                alt="Dashboard Preview" 
                className="rounded-[1.5rem] shadow-inner"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-2xl border border-slate-100 hidden md:block">
              <div className="flex items-center space-x-4">
                <div className="bg-green-100 text-[#00B050] p-3 rounded-full">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-slate-500">დანახარჯების შემცირება</div>
                  <div className="text-2xl font-bold text-slate-900">-35%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-20 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">ოპერაციული გამოწვევები CMMS-ის გარეშე</h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                ტექნიკური მომსახურების ხელით მართვა და დეცენტრალიზებული კომუნიკაცია იწვევს დაგვიანებებს, დაკარგულ მოთხოვნებს და არაპროგნოზირებად ხარჯებს.
              </p>
              <div className="grid gap-4">
                {[
                  "დაბალი ეფექტურობა და შეცდომების მაღალი რისკი",
                  "დაკარგული მოთხოვნები და დავიწყებული პრობლემები",
                  "დანადგარების ხშირი გაუმართაობა და ზედმეტი ხარჯები",
                  "გეგმიური ტექნიკური მომსახურების სისტემური კონტროლის არქონა"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3 bg-white/5 p-4 rounded-xl border border-white/10">
                    <XCircle className="w-6 h-6 text-red-400 shrink-0" />
                    <span className="text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="h-64 bg-white/5 rounded-2xl border border-white/10 p-6 flex flex-col justify-center">
                  <div className="text-4xl font-bold text-[#00B050] mb-2">41%</div>
                  <div className="text-slate-400">პროდუქტიულობის ზრდა</div>
                </div>
                <div className="h-48 bg-[#00B050] rounded-2xl p-6 flex flex-col justify-end">
                  <div className="text-xl font-bold">25%</div>
                  <div className="text-green-100">სამუშაოების დროულად შესრულება</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="h-48 bg-slate-800 rounded-2xl p-6 flex flex-col justify-end">
                  <div className="text-xl font-bold">27%</div>
                  <div className="text-slate-400">აღჭურვილობის შეკეთების დროის შემცირება</div>
                </div>
                <div className="h-64 bg-white/5 rounded-2xl border border-white/10 p-6 flex flex-col justify-center">
                  <div className="text-4xl font-bold text-green-400 mb-2">22%</div>
                  <div className="text-slate-400">აქტივების სასიცოცხლო ციკლის ზრდა</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">ძირითადი ფუნქციონალი</h2>
            <p className="text-lg text-slate-500">ყველაფერი რაც გჭირდებათ ტექნიკური მომსახურების სრულყოფილი მართვისთვის ერთ სივრცეში.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={<BarChart3 className="w-8 h-8" />} 
              title="დავალებების მართვა" 
              description="დავალების შექმნა, გადაცემა, შესრულება და დახურვა ერთ სისტემაში."
            />
            <FeatureCard 
              icon={<Package className="w-8 h-8" />} 
              title="აქტივების მართვა" 
              description="აღჭურვილობის სრული ისტორია და სასიცოცხლო ციკლის მონიტორინგი."
            />
            <FeatureCard 
              icon={<CalendarCheck className="w-8 h-8" />} 
              title="პრევენციული მომსახურება" 
              description="გეგმიური ტექნიკური მომსახურების დაგეგმვა და ავტომატური შეხსენებები."
            />
            <FeatureCard 
              icon={<Users className="w-8 h-8" />} 
              title="მომხმარებელთა პორტალი" 
              description="კლიენტების მიერ პრობლემების დაფიქსირება და სტატუსის კონტროლი."
            />
            <FeatureCard 
              icon={<PieChart className="w-8 h-8" />} 
              title="ხარჯების ანალიტიკა" 
              description="თითოეული ობიექტის მოვლის ხარჯების დეტალური მონიტორინგი."
            />
            <FeatureCard 
              icon={<Activity className="w-8 h-8" />} 
              title="KPI & რეპორტინგი" 
              description="რეალურ დროში დაშბორდები და მეტრიკების ვიზუალიზაცია."
            />
            <FeatureCard 
              icon={<Zap className="w-8 h-8" />} 
              title="IoT პროგნოზირება" 
              description="სენსორების მონაცემებზე დაყრდნობით ხარვეზების წინასწარი განსაზღვრა."
            />
            <FeatureCard 
              icon={<Settings className="w-8 h-8" />} 
              title="შეტყობინებებისა და პროცესების ავტომატიზაცია" 
              description="შეტყობინებების და დავალებების ავტომატური გენერაცია."
            />
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="py-24 bg-slate-50 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">ვისთვის არის CMMS განკუთვნილი?</h2>
              <p className="text-lg text-slate-500">ჩვენი სისტემა ადაპტირებულია სხვადასხვა მასშტაბისა და სექტორის ბიზნესებისთვის.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <IndustryCard icon={<Building2 className="w-10 h-10" />} title="ბიზნეს ცენტრები" />
            <IndustryCard icon={<Users className="w-10 h-10" />} title="Co-working სივრცეები" />
            <IndustryCard icon={<Hotel className="w-10 h-10" />} title="სასტუმროები" />
            <IndustryCard icon={<ShoppingCart className="w-10 h-10" />} title="სავაჭრო ცენტრები" />
            <IndustryCard icon={<Factory className="w-10 h-10" />} title="საწარმოები" />
            <IndustryCard icon={<Stethoscope className="w-10 h-10" />} title="სამედიცინო დაწესებულებები" />
            <IndustryCard icon={<Dumbbell className="w-10 h-10" />} title="სპორტული ცენტრები" />
            <IndustryCard icon={<Building2 className="w-10 h-10" />} title="დეველოპერული კომპანიები" />
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">რატომ არის CMMS აუცილებელი?</h2>
              <p className="text-lg text-slate-500">სწორი მართვა არა მხოლოდ პრობლემების მოგვარებაა, არამედ მომავლის დაგეგმვა.</p>
            </div>
            <div className="space-y-8">
              {[
                { title: "პროდუქტიულობის ზრდა", desc: "პროცესების გამარტივებით და შეფერხებების შემცირებით იზრდება გუნდის პროდუქტიულობა." },
                { title: "აქტივების სასიცოცხლო ციკლის ზრდა", desc: "დროული მოვლა ზრდის მოწყობილობების მუშაობის ხანგრძლივობას." },
                { title: "მომხმარებლების კმაყოფილების ზრდა", desc: "სწრაფი რეაგირებით და ავტომატური შეტყობინებებით გაზრდილი კმაყოფილება." },
                { title: "ხარჯების ოპტიმიზაცია", desc: "ეფექტური დაგეგმვა და მარაგების მართვით შემცირებული ბიუჯეტი." },
                { title: "შემცირებული მწყობრიდან გამოსვლა", desc: "პრევენციული მომსახურებით შემცირებული დანადგარების მწყობირიდან გამოსვლის შემთხვევები." }
              ].map((benefit, idx) => (
                <div key={idx} className="flex space-x-6 group">
                  <div className="bg-green-100 text-[#00B050] w-12 h-12 rounded-full flex items-center justify-center shrink-0 group-hover:bg-[#00B050] group-hover:text-white transition-all">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">{benefit.title}</h4>
                    <p className="text-slate-500">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-100 rounded-[3rem] p-8 lg:p-12 relative flex flex-col justify-center">
             <div className="absolute top-0 right-0 w-32 h-32 bg-green-200 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
             <div className="relative z-10 space-y-8">
               <div className="bg-[#00B050] text-white p-10 rounded-3xl shadow-xl">
                 <h3 className="text-3xl font-bold mb-6">მზად ხართ ცვლილებებისთვის?</h3>
                 <p className="text-green-50 mb-8 text-lg leading-relaxed">
                   ჩვენი ექსპერტები დაგეხმარებიან სისტემის დანერგვასა და პროცესების გამართვაში.
                 </p>
                 <a href="#contact" className="block w-full py-5 bg-white text-[#00B050] text-center font-bold text-xl rounded-xl hover:bg-green-50 transition-colors">
                   დაგვიკავშირდით
                 </a>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-950 text-white px-4 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00B050]/10 rounded-full blur-[120px]"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8">მიიღეთ დეტალური ინფორმაცია</h2>
              <p className="text-slate-400 text-lg mb-12">
                დაგვიტოვეთ თქვენი საკონტაქტო მონაცემები და ჩვენი გუნდი დაგიკავშირდებათ პერსონალიზებული შეთავაზებითა და დეტალური პრეზენტაციით.
              </p>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-[#00B050]/20 p-4 rounded-xl">
                    <Mail className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <div className="text-slate-500 text-sm">მოგვწერეთ</div>
                    <div className="text-xl font-medium">info@iknow.ge</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-[#00B050]/20 p-4 rounded-xl">
                    <Phone className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <div className="text-slate-500 text-sm">დაგვიკავშირდით</div>
                    <div className="text-xl font-medium">+995 322 00 00 00</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-2xl">
              {status === 'success' ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-20 h-20 bg-green-100 text-[#00B050] rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">შეტყობინება გაიგზავნა!</h3>
                  <p className="text-slate-500">ჩვენი წარმომადგენელი მალე დაგიკავშირდებათ.</p>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="mt-8 text-[#00B050] font-bold underline"
                  >
                    ახალი შეტყობინება
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-slate-700 font-medium mb-2">სახელი</label>
                      <input 
                        required
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-[#00B050] outline-none transition-all"
                        placeholder="თქვენი სახელი"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-medium mb-2">კომპანია</label>
                      <input 
                        required
                        type="text" 
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-[#00B050] outline-none transition-all"
                        placeholder="კომპანიის დასახელება"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-medium mb-2">ელ-ფოსტა</label>
                    <input 
                      required
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-[#00B050] outline-none transition-all"
                      placeholder="example@mail.com"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-medium mb-2">შეტყობინება (სურვილისამებრ)</label>
                    <textarea 
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-[#00B050] outline-none transition-all resize-none"
                      placeholder="როგორ შეგვიძლია დაგეხმაროთ?"
                    ></textarea>
                  </div>
                  <button 
                    disabled={status === 'loading'}
                    className="w-full py-4 bg-[#00B050] text-white rounded-xl font-bold text-lg hover:bg-[#009040] shadow-xl shadow-green-200 transition-all flex items-center justify-center space-x-2 disabled:opacity-70"
                  >
                    {status === 'loading' ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <span>გაგზავნა</span>
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-950 border-t border-white/5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center space-x-2">
            <Settings className="w-8 h-8 text-[#00B050]" />
            <span className="text-xl font-bold tracking-tight text-white">CMMS</span>
          </div>
          <div className="text-slate-500 text-sm">
            © {new Date().getFullYear()} CMMS. ყველა უფლება დაცულია.
          </div>
          <div className="flex space-x-6 text-slate-400 text-sm">
            <a href="#" className="hover:text-white transition-colors">პოლიტიკა</a>
            <a href="#" className="hover:text-white transition-colors">პირობები</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
