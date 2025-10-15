import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Lato } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-lato",
});

export const metadata: Metadata = {
  title: "PrepJob",
  description: "Aplicacion para preparace a las entrevista de trabajo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        elements: {
          formButtonPrimary: "bg-blue-600 hover:bg-blue-700",
        },
      }}
      afterSignInUrl="/dashboard"
      afterSignUpUrl="/dashboard"
    >
      <html lang="es">
        <body className={`${lato.className} antialiased`}>
          {children}

          <Toaster />
        </body>
      </html>
    </ClerkProvider>
  );
}
