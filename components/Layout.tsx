import Link from "next/link";
import React from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">E-Commerce</Link>
          <nav className="space-x-4 text-sm">
            <Link href="/" className="text-gray-600 hover:text-gray-900">Home</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>

      <footer className="mt-12 border-t bg-white">
        <div className="max-w-6xl mx-auto px-4 py-4 text-sm text-gray-500">© 2025 E-Commerce</div>
      </footer>
    </div>
  );
}
