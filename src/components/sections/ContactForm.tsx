"use client";

import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { CONTACT } from "@/lib/constants";
import { imagePath } from "@/lib/basePath";
import { useState } from "react";

const WEB3FORMS_ACCESS_KEY = "ebc4e6fb-b7d4-470f-8823-f2d15b0e7a5b";

const contactSchema = z.object({
  name: z.string().min(2, "İsim en az 2 karakter olmalı"),
  surname: z.string().min(2, "Soyisim en az 2 karakter olmalı"),
  email: z.string().email("Geçerli bir e-posta girin"),
  message: z.string().min(10, "Mesaj en az 10 karakter olmalı"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">(
    "idle"
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const formData = new FormData();
      formData.append("access_key", WEB3FORMS_ACCESS_KEY);
      formData.append("name", `${data.name} ${data.surname}`);
      formData.append("email", data.email);
      formData.append("message", data.message);
      formData.append("subject", "minimelts İletişim Formu");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitStatus("success");
        reset();
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-dvh section-padding overflow-x-safe">
      <div className="section-container grid lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              İletişime Geçin
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              minimelts hakkında tüm sorularınız için bizimle iletişime geçebilirsiniz.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                icon: MapPin,
                title: "Adres",
                text: CONTACT.address,
              },
              {
                icon: Phone,
                title: "Telefon",
                text: `${CONTACT.phone1} / ${CONTACT.phone2}`,
              },
              {
                icon: Mail,
                title: "E-posta",
                text: CONTACT.email,
                href: `mailto:${CONTACT.email}`,
              },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0 shadow-lg shadow-brand-mini-600/30">
                  <item.icon size={24} className="text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{item.title}</h4>
                  {item.href ? (
                    <a href={item.href} className="text-primary hover:underline">
                      {item.text}
                    </a>
                  ) : (
                    <p className="text-muted-foreground">{item.text}</p>
                  )}
                </div>
              </div>
            ))}
            <div className="mt-8">
              <h4 className="font-bold text-foreground mb-4">Konumumuz</h4>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3061.0312879074177!2d32.69097327621729!3d39.89593177152776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d345f2371a90cd%3A0x5376a7e789a16deb!2sAtlas%20Biyoteknoloji%20Lab%20Mlz.%20San.Tic.%20Ltd.%20%C5%9Eti.!5e0!3m2!1str!2str!4v1797235069485!5m2!1str!2str"
                width="100%"
                height="250"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                title="minimelts konum haritası"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-border/50">
          <div className="mb-6 text-center">
            <Image
              src={imagePath("/images/logo.webp")}
              alt="minimelts logo"
              width={120}
              height={40}
              className="mx-auto"
              priority
            />
          </div>

          {/* WhatsApp Başvuru Butonu */}
          <div className="mt-6 mb-8 text-center">
            <a
              href="https://wa.me/905396534232?text=Merhaba%2C%20minimelts.com.tr%20sitenizden%20bayilik%20ba%C5%9Fvurusu%20i%C3%A7in%20geldim.%20Bigi%20talep%20ediyorum"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-white text-green-500 font-bold text-sm shadow-lg hover:bg-slate-50 transition-colors"
            >
              <svg
                viewBox="0 0 32 32"
                width="20"
                height="20"
                className="whatsapp-ico text-green-500"
                fill="currentColor"
              >
                <path
                  d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.478-1.318.13-.33.244-.73.244-1.088 0-.058 0-.144-.03-.215-.1-.172-2.434-1.39-2.678-1.39zm-2.908 7.593c-1.747 0-3.48-.53-4.942-1.49L7.793 24.41l1.132-3.337a8.955 8.955 0 0 1-1.72-5.272c0-4.955 4.04-8.995 8.997-8.995S25.2 10.845 25.2 15.8c0 4.958-4.04 8.998-8.998 8.998zm0-19.798c-5.96 0-10.8 4.842-10.8 10.8 0 1.964.53 3.898 1.546 5.574L5 27.176l5.974-1.92a10.807 10.807 0 0 0 16.03-9.455c0-5.958-4.842-10.8-10.802-10.8z"
                  fillRule="evenodd"
                />
              </svg>
              Bayilik Başvurusu Yap
            </a>
          </div>

          <p className="text-center text-muted-foreground text-sm mt-2 mb-6">
            Ya da İletişim Formumuzu Kullanabilirsiniz.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  İsim *
                </label>
                <Input
                  {...register("name")}
                  placeholder="İsminiz"
                  className="error:border-destructive/50"
                />
                {errors.name && (
                  <p className="text-sm text-destructive">{errors.name.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Soyisim *
                </label>
                <Input
                  {...register("surname")}
                  placeholder="Soyisminiz"
                  className="error:border-destructive/50"
                />
                {errors.surname && (
                  <p className="text-sm text-destructive">{errors.surname.message}</p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                E-posta *
              </label>
              <Input
                {...register("email")}
                type="email"
                placeholder="email@ornek.com"
                className="error:border-destructive/50"
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Mesajınız *
              </label>
              <textarea
                {...register("message")}
                placeholder="Mesajınızı buraya yazın..."
                rows={5}
                className="block w-full rounded-xl border border-input bg-background px-3 py-3 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 error:border-destructive/50"
              />
              {errors.message && (
                <p className="text-sm text-destructive">{errors.message.message}</p>
              )}
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Send size={20} className="mr-2" />
                  Gönderiliyor...
                </>
              ) : (
                <>
                  <Send size={20} className="mr-2" />
                  Mesajı Gönder
                </>
              )}
            </Button>

            {submitStatus === "success" && (
              <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-sm text-center">
                Teşekkürler! Mesajınız başarıyla gönderildi. En kısa sürede size dönüş yapacağız.
              </div>
            )}

            {submitStatus === "error" && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm text-center">
                Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyiniz.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
