"use client";

import React, { useState } from "react";
import Link from "next/link";
import axios, { AxiosError } from "axios";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Alert, AlertTitle, AlertDescription } from "../ui/alert";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaExclamationCircle,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";
import { Copy, Check } from "lucide-react";
import { useTypewriter } from "../../hooks/useTypewriter";
import { useLanguage } from "@/context/LanguageContext";
import { devError } from "@/lib/logger";

interface InfoItem {
  icon: React.ReactElement;
  title: string;
  description: string;
  href?: string;
}

interface FormData {
  fullname: string;
  email: string;
  message: string;
}

interface AlertMessage {
  type: "success" | "error";
  title: string;
  message: string;
}

interface ApiErrorResponse {
  error?: string;
  details?: string;
  message?: string;
}

const getInfoData = (t: (key: string) => string): InfoItem[] => [
  {
    icon: <FaPhoneAlt />,
    title: t("contact.info.phone"),
    description: "+91 9754762232",
    href: "tel:+919754762232",
  },
  {
    icon: <FaEnvelope />,
    title: t("contact.info.email"),
    description: "anujgb11@gmail.com",
    href: "mailto:anujgb11@gmail.com",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: t("contact.info.address"),
    description: "D-14 Swastik Vihar, Rau, Indore (Pincode - 453331)",
  },
  {
    icon: <FaLinkedin />,
    title: t("contact.info.linkedin"),
    description: "linkedin.com/in/anujyadav11",
    href: "https://www.linkedin.com/in/anujyadav11/",
  },
  {
    icon: <FaGithub />,
    title: t("contact.info.github"),
    description: "github.com/anujyadav11",
    href: "https://github.com/anujyadav11",
  },
];

const ContactPage = () => {
  const [formData, setFormData] = useState<FormData>({
    fullname: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [alertMessage, setAlertMessage] = useState<AlertMessage | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const formRef = React.useRef<HTMLFormElement>(null);

  const { t } = useLanguage();
  const info = getInfoData(t);

  const { displayText, isComplete } = useTypewriter({
    text: t("contact.typewriter"),
    speed: 200,
    delay: 2000,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setAlertMessage(null);

    try {
      const response = await axios.post("/api/send-email", formData);

      if (response.status === 200) {
        try {
          const autoReplyResponse = await axios.post(
            "/api/send-auto-reply",
            formData,
          );

          if (autoReplyResponse.status === 200) {
            const autoReplyData = autoReplyResponse.data;
            setAlertMessage({
              type: "success",
              title: t("contact.alert.success.title"),
              message: t("contact.alert.success.message", {
                referenceNumber: autoReplyData.referenceNumber,
              }),
            });
          } else {
            setAlertMessage({
              type: "success",
              title: t("contact.alert.success.title"),
              message: t("contact.alert.success.messageSimple"),
            });
          }
        } catch (autoReplyError: unknown) {
          const err = autoReplyError as AxiosError<ApiErrorResponse>;
          if (axios.isAxiosError(err) && err.response) {
            setAlertMessage({
              type: "error",
              title: t("contact.alert.error.autoReply.title"),
              message:
                err.response.data?.details ||
                err.response.data?.error ||
                t("contact.alert.error.autoReply.message"),
            });
          } else {
            setAlertMessage({
              type: "success",
              title: t("contact.alert.success.title"),
              message: t("contact.alert.success.messageSimple"),
            });
          }
        }
        setFormData({ fullname: "", email: "", message: "" });
      } else {
        setAlertMessage({
          type: "error",
          title: t("contact.alert.error.sendFailed.title"),
          message: t("contact.alert.error.sendFailed.message"),
        });
      }
    } catch (error: unknown) {
      const err = error as AxiosError<ApiErrorResponse>;
      if (axios.isAxiosError(err)) {
        if (err.response) {
          setAlertMessage({
            type: "error",
            title: t("contact.alert.error.sendFailed.title"),
            message:
              err.response.data?.details ||
              err.response.data?.error ||
              t("contact.alert.error.sendFailed.message"),
          });
        } else if (err.request) {
          setAlertMessage({
            type: "error",
            title: t("contact.alert.error.network.title"),
            message: t("contact.alert.error.network.message"),
          });
        } else {
          setAlertMessage({
            type: "error",
            title: t("contact.alert.error.generic.title"),
            message: t("contact.alert.error.generic.message"),
          });
        }
      } else {
        setAlertMessage({
          type: "error",
          title: t("contact.alert.error.generic.title"),
          message: t("contact.alert.error.generic.message"),
        });
      }
    } finally {
      setIsLoading(false);
      setTimeout(() => {
        if (formRef.current) {
          formRef.current.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 100);
    }
  };

  const handleCopy = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => {
        setCopiedIndex(null);
      }, 2000);
    } catch (err) {
      devError("Failed to copy text:", err);
    }
  };

  return (
    <section className="py-6 animate-ease-in-out">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-12 items-start">
          {/* Contact Form */}
          <div className="xl:col-span-7 order-2 xl:order-1">
            <form
              ref={formRef}
              className="flex flex-col gap-5 p-6 sm:p-10 bg-[#27272c] rounded-xl"
              onSubmit={handleSubmit}
            >
              <h3 className="text-2xl sm:text-3xl text-accent font-semibold">
                {displayText}
                {!isComplete && <span className="typewriter-cursor"></span>}
              </h3>

              {alertMessage && (
                <Alert
                  variant={
                    alertMessage.type === "success" ? "success" : "destructive"
                  }
                  className="animate-fade-in"
                >
                  {alertMessage.type === "success" ? (
                    <FaCheckCircle className="h-4 w-4" />
                  ) : (
                    <FaExclamationCircle className="h-4 w-4" />
                  )}
                  <AlertTitle>{alertMessage.title}</AlertTitle>
                  <AlertDescription>{alertMessage.message}</AlertDescription>
                </Alert>
              )}

              <p className="text-white/60 text-start text-md sm:text-base leading-relaxed">
                {t("contact.description")}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  type="text"
                  name="fullname"
                  required
                  placeholder={t("contact.form.name.placeholder")}
                  value={formData.fullname}
                  onChange={handleChange}
                />

                <Input
                  type="email"
                  name="email"
                  required
                  placeholder={t("contact.form.email.placeholder")}
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <Textarea
                className="h-[190px]"
                name="message"
                required
                placeholder={t("contact.form.message.placeholder")}
                value={formData.message}
                onChange={handleChange}
              />

              <Button
                size="md"
                className="max-w-48"
                type="submit"
                disabled={isLoading}
              >
                {isLoading
                  ? t("contact.form.button.sending")
                  : t("contact.form.button.send")}
              </Button>
            </form>
          </div>

          {/* Contact Details */}
          <div className="xl:col-span-5 order-1 xl:order-2 flex items-start xl:pt-2">
            <ul className="flex flex-col gap-6 w-full">
              {info.map((item, index) => {
                const copyValue = item.href?.startsWith("http")
                  ? item.href
                  : item.description;
                return (
                  <li
                    key={index}
                    className="flex items-start gap-4 sm:gap-5 p-4 bg-[#27272c]/50 rounded-xl border border-white/5"
                  >
                    <div className="w-[52px] h-[52px] xl:w-[60px] xl:h-[60px] shrink-0 bg-[#27272c] text-accent rounded-lg flex justify-center items-center">
                      <div className="text-2xl">{item.icon}</div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white/60 text-sm mb-0.5">
                        {item.title}
                      </p>
                      <div className="flex items-start gap-2">
                        {item.href ? (
                          <Link
                            href={item.href}
                            target={
                              item.href.startsWith("http")
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              item.href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="text-white text-base sm:text-lg hover:text-accent transition-colors duration-300 break-words min-w-0"
                          >
                            {item.description}
                          </Link>
                        ) : (
                          <span className="text-white text-base sm:text-lg break-words min-w-0">
                            {item.description}
                          </span>
                        )}
                        <button
                          onClick={() => handleCopy(copyValue, index)}
                          className="text-white/60 hover:text-accent transition-colors duration-300 p-1 shrink-0 mt-0.5"
                          aria-label={`Copy ${item.title}`}
                          type="button"
                        >
                          {copiedIndex === index ? (
                            <Check className="text-accent size-4" />
                          ) : (
                            <Copy className="size-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
