"use client";

export default function Footer() {
  return (
    <footer className="py-16 bg-runway-black border-t border-border flex justify-center items-center w-full flex-none">
      <p className="text-xs text-muted-gray">
        © {new Date().getFullYear()} 极简栈技术工作室. 保留所有权利.
      </p>
      <div className="flex items-center gap-6">
        <a
          href="#"
          className="text-xs text-footer-gray hover:text-white transition-colors duration-200"
        >
          隐私政策
        </a>
        <a
          href="#"
          className="text-xs text-footer-gray hover:text-white transition-colors duration-200"
        >
          服务条款
        </a>
      </div>
    </footer>
  );
}
