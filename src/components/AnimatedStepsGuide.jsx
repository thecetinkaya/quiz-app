import { motion as m } from "framer-motion";

const steps = [
  {
    id: 1,
    image: "/images/step1.jpg",
    title: "Adım 1",
    text: "Uygulamayı başlatın ve giriş yapın.",
  },
  {
    id: 2,
    image: "/images/step2.jpg",
    title: "Adım 2",
    text: "Profil bilgilerinizi doldurun.",
  },
  {
    id: 3,
    image: "/images/step3.jpg",
    title: "Adım 3",
    text: "Öğrencilerinizi ve sınıflarınızı ekleyin.",
  },
  {
    id: 4,
    image: "/images/step4.jpg",
    title: "Adım 4",
    text: "Ders planlarını oluşturun ve başlayın!",
  },
];

export default function AnimatedStepsGuide() {
  return (
    <section className="flex flex-col items-center space-y-40 py-32 bg-gray-50">
      {steps.map((step) => (
        <m.div
          key={step.id}
          className="flex flex-col items-center justify-center text-center px-4"
          initial={{ opacity: 0, y: 100, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <m.img
            src={step.image}
            alt={step.title}
            className="w-[500px] h-[300px] object-cover rounded-2xl shadow-xl mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          />
          <m.h2 className="text-3xl font-bold text-purple-700 mb-4">
            {step.title}
          </m.h2>
          <m.p className="text-lg text-gray-700 max-w-xl">{step.text}</m.p>
        </m.div>
      ))}
    </section>
  );
}
