import Image from "next/image";
import Link from "next/link";
import Download from "@/components/download";

export default function Home() {
  return (
    <div>
      {/* mobile */}
      <div className="py-4 md:hidden">
        <h1 className="text-white uppercase font-[900] text-xl text-center">
          Tải ứng dụng mvpviva về điện thoại của bạn ngay hôm nay
        </h1>
        <p className="mt-2 text-[#ffeb9e] text-md italic text-center font-bold uppercase">
          tải về ngay bây giờ và tận hưởng
        </p>
      </div>
      {/* web */}
      <div className="hidden my-10 md:block">
        <h1 className="text-white uppercase font-[900] text-[38px]/10 text-center">
          Tải ứng dụng APP PBV88 của chúng tôi ngay hôm nay
        </h1>
        <p className="mt-2 text-3xl text-[#ffeb9e] text-md italic text-center font-bold uppercase">
          trải nghiệm cảm giác chiến thắng cùng  PBV88
        </p>
      </div>
      <Download />
      <div className="hidden max-w-[1230px] mx-auto mt-10 md:px-5 md:block">
        <div className="flex items-center justify-center gap-10">
          <div className="">
            <Image
              src="/img/Join-pbv.webp"
              width={300}
              height={300}
              alt="Join now"
              className=""
            />
          </div>
          <div className="w-[50%] text-white text-center">
            <p className="font-bold text-[26px] text-pretty mb-5">
              Tham gia cùng hàng triệu người chơi và tận hưởng vô số trò chơi hấp dẫn mà chúng tôi cung cấp
            </p>
            <p className="font-bold text-[26px] text-pretty">
              Những phần thưởng hấp dẫn mỗi ngày! tham gia giải trí để thắng lớn
            </p>
          </div>
        </div>
        <div className="mt-5">
          <h2 className="text-[#ffeb9e] text-center uppercase text-[36px]/10 font-[900] text-pretty">
            Tải ứng dụng APP PBV88 chúng tôi ngay hôm nay
          </h2>
          <div className="flex items-center justify-center mt-15 gap-10">
            <div className="flex flex-col items-center">
              <Image
                src="/img/android-qr-code.png"
                width={300}
                height={300}
                alt="QR Android"
                className="mb-5 rounded-xl border-4 border-yellow-400"
              />
              <Link href="https://vt6q.zdse54.store/7872495767/7872495767_main.html?rb=9h1j">
              {/*  https://pbv88.website/download/pbv/pbv.apk*/}
                <Image
                  src="/img/button_android2_vn.webp"
                  width={400}
                  height={130}
                  alt="Step 3"
                  // sizes="100vw"
                  // style={{ width: "100%", height: "auto" }}
                />
              </Link>
            </div>
            <div className="flex flex-col items-center">
              <Image
                src="/img/QR_https___pb888.dev_PBV88ios.png"
                width={300}
                height={300}
                alt="QR ios"
                className="mb-5 rounded-xl border-4 border-yellow-400"
              />
              <Link href="https://hnrqz.698lga.cn:8443/api/c/ptoeew1e">
              {/*  https://pb888.dev/PBV88ios */}
                <Image
                  src="/img/button_IOS2_vn.webp"
                  width={400}
                  height={130}
                  alt="Step 3"
                  // sizes="100vw"
                  // style={{ width: "100%", height: "auto" }}
                />
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-10 flex items-center justify-center pb-10">
          <Image
            src="/img/websitelower_VN.png"
            width={0}
            height={0}
            alt="Step 3"
            sizes="100vw"
            style={{ width: "85%", height: "auto" }}
          />
        </div>
      </div>
    </div>
  );
}
