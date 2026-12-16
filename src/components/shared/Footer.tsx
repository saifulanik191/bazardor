export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#e8eee9] bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[#647068]">
            <span className="font-semibold text-[#26332b]">বাজার দর</span> —
            প্রয়োজনীয় পণ্যের দাম এক নজরে।
          </p>
        </div>

        <p className="max-w-md leading-relaxed text-[#78847c] sm:text-right">
          সকল দাম সম্ভাব্য; বাজার অবস্থার ওপর নির্ভর করে পরিবর্তিত হয়।
        </p>
      </div>
    </footer>
  );
}
