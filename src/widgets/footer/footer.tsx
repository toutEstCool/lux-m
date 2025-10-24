import { MailPlus } from "lucide-react";
import Image from "next/image";

export const Footer = () => {
  return (
    <div className="mt-18">
      <div className="bg-amber-50 flex flex-col justify-center gap-6 items-center py-5">
        <ul className="text-center flex flex-col gap-5 text-[18px] font-normal">
          <li>Главная</li>
          <li>Свежачок</li>
          <li>Все массажистки</li>
          <li>Звезды салонов</li>
          <li>Сейчас в смене</li>
          <li>Частные массажистки</li>
          <li>Салоны</li>
          <li>Журнал Дона Массажио</li>
          <li>Новые фото</li>
          <li>Кто такой Дон Массажио</li>
          <li>Карта</li>
          <li>Разместить анкету</li>
          <li>Подбор по метро</li>
        </ul>
        <div className="flex items-center justify-center gap-2 py-3.5 border w-full">
          <MailPlus />
          <span className="text-[20px] font-medium">
            luxury-massage@gmail.com
          </span>
        </div>
        <div className="flex flex-col items-center justify-center gap-6 py-3.5 border w-full">
          <span className="text-[20px] font-medium">
            luxury Massage в соц.сетях
          </span>
          <div className="flex items-center gap-3.5">
            <Image width={50} height={50} src="./vk.svg" alt="Vk" />
            <Image width={50} height={50} src="./telegram.svg" alt="Telegram" />
          </div>
        </div>
        <div className="mx-3.5 flex flex-col gap-6">
          <div className="flex w-full gap-4 items-center">
            <Image width={40} height={40} src="./18+.svg" alt="18+" />
            <div className="flex flex-col">
              <span>Сайт для совершеннолетней аудитории</span>
              <span>
                Все массажистки, представленные на сайте, старше 18 лет.
              </span>
            </div>
          </div>
          {/**/}
          <div className="flex w-full gap-4 items-center">
            <Image width={40} height={40} src="./no-sex.svg" alt="No Sex" />
            <div className="flex flex-col">
              <span>
                Сайт не содержит информации, нарушающей законодательство РФ.
              </span>
              <span>
                На сайте не публикуются анкеты с интим-услугами (только
                эротический массаж).
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
