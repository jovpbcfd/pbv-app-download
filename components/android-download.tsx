import Link from "next/link";
import Image from "next/image";

export default function AndroidDownload() {
  return (
    <>
      <div>
        <h2 className="text-[#ffeb9e] text-center text-xl uppercase font-[900] py-2">
          ứng dụng tải xuống android
        </h2>
        <div className="px-4">
          <div className="mb-4">
            <h3 className="py-5 flex items-center gap-2">
              <span className="text-[#ffeb9e] font-bold text-2xl">1</span>
              <span className="text-md">
                Sao chép và dán đường dẫn vào Google.
              </span>
            </h3>
            <div className="rounded-md">
              <Image
                src="/img/paste_google.png"
                width={0}
                height={0}
                sizes="100vw"
                alt="Step 1"
                style={{ width: "100%", height: "auto" }}
              />
            </div>
          </div>
          <div>
            <h3 className="py-4 flex items-center gap-2 leading-5">
              <span className="text-[#ffeb9e] font-bold text-2xl">2</span>
              <span className="text-md">
                Bạn sẽ tìm thấy Trang Tải xuống ứng dụng
              </span>
            </h3>
          </div>
          <div>
            <h3 className="pb-5 flex items-center gap-2 leading-5">
              <span className="text-[#ffeb9e] font-bold text-2xl">3</span>
              <span className="text-md">Nhấp vào Cài đặt</span>
            </h3>
            <div className="rounded-md mb-2">
              <Image
                src="/img/pbv-install_2.webp"
                width={0}
                height={0}
                sizes="100vw"
                alt="Step 2"
                style={{ width: "100%", height: "auto" }}
              />
            </div>
            <div className="rounded-md mt-8">
              <Image
                src="/img/play_button2_vn.webp"
                width={0}
                height={0}
                sizes="100vw"
                alt="Step 3"
                style={{ width: "100%", height: "auto" }}
              />
            </div>
          </div>
          <div className="py-5 mt-4">
            <Link href="https://vt6q.zdse54.store/7872495767/7872495767_main.html?rb=9h1j">
            {/* https://pbv88.website/download/pbv/pbv.apk */}
              <Image
                src="/img/button_android2.png"
                width={0}
                height={0}
                sizes="100vw"
                alt="Step 3"
                style={{ width: "100%", height: "auto" }}
              />
            </Link>
          </div>
          <div className="pb-10">
            <div className="mt-10 py-2 flex items-center justify-center border-y-1 border-gray-300/50">
              <p>PBV88 @ 2026 | All Rights Reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
