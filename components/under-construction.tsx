import Link from "next/link";

type UnderConstructionProps = {
  title: string;
  description: string;
};

export function UnderConstruction({
  title,
  description,
}: UnderConstructionProps) {
  return (
    <section
      dir="rtl"
      className="grid min-h-96 content-center gap-3 text-center"
    >
      <h1 className="font-serif text-2xl">{title}</h1>
      <p className="text-sm text-stone-500">
        نکنه انتظار داشتی این صفحه آماده باشه؟ 😮
      </p>
      <p className="mx-auto max-w-md text-sm leading-relaxed text-stone-600">
        {description}
      </p>

      <p className=" max-w-md text-sm text-stone-500 text-center mx-auto">
        این پروژه برای من تمرین و یادگیریه، اصلا قصد اینو ندارم که تو عرض چند
        روز با چند تا ایجنت کامل بسازمش، در حالی که هیچی از تصمیم‌هاش نفهمیدم.
        به خاطر همین آهسته و پیوسته پیش میره. آره قرار نیست توییتر رو زمین بزنم.
      </p>
      <p className=" max-w-md text-sm text-stone-500 text-center mx-auto">
        در حال حاضر فعلا تمرکزم روی صفحه ی{" "}
        <Link href="/signup" className="text-stone-900 hover:underline">
          Sign Up
        </Link>{" "}
        هست که کاربر بعد از ورود رمز معتبر، Persona ID و Recovery کد رو دریافت
        کنه. به مرور بقیه‌ی بخش‌های سایت هم تکمیل می‌شن.
      </p>
    </section>
  );
}
