"use client";

import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export function AgeModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ageConfirmed = Cookies.get("ageConfirmed");
    if (!ageConfirmed) {
      setOpen(true);
    }
  }, []);

  const handleConfirm = () => {
    Cookies.set("ageConfirmed", "true", { expires: 30 });
    setOpen(false);
  };

  const handleDecline = () => {
    window.location.href = "https://google.com";
  };

  return (
    <Dialog open={open}>
      <AnimatePresence>
        {open && (
          <DialogContent
            onInteractOutside={(e) => e.preventDefault()}
            onEscapeKeyDown={(e) => e.preventDefault()}
            className="max-w-sm text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <DialogHeader className="mb-4.5">
                <DialogTitle className="text-xl font-semibold text-white">
                  Вам есть <span className="text-destructive">18</span> лет?
                </DialogTitle>
              </DialogHeader>

              <div className="flex flex-col items-center justify-center gap-4">
                <div className="flex items-start gap-1">
                  <Image
                    width={40}
                    height={40}
                    src="./no-sex.svg"
                    alt="No Sex"
                  />
                  <div className="text-white text-[14px]">
                    <p className="mb-3">
                      Luxury Massage — информационная площадка, агрегатор
                      массажных салонов и частных массажисток. Не размещается
                      информация об интим-услугах. Массажные услуги
                      предоставляются сторонними юр. и физ. лицами, к работе
                      которых проект не имеет отношения.
                    </p>
                    <p>
                      Сайт не содержит информации, нарушающей законодательство
                      республики Казахстан.
                    </p>
                  </div>
                </div>
                {/*2*/}
                <div className="flex items-start gap-1">
                  <Image width={40} height={40} src="./18+.svg" alt="No Sex" />
                  <div className="text-white text-[14px]">
                    <p className="mb-3">
                      На сайте представлены эротические фото/видео материалы, а
                      также информация об услугах, доступных только для
                      совершеннолетних.
                    </p>
                    <p>
                      Все массажистки, представленные на сайте, старше 18 лет.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 mt-7">
                <Button onClick={handleConfirm}>Мне уже есть 18 лет</Button>
                <Button variant="secondary" onClick={handleDecline}>
                  Нет
                </Button>
              </div>
            </motion.div>
          </DialogContent>
        )}
      </AnimatePresence>
    </Dialog>
  );
}
