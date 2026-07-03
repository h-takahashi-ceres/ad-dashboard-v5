import "./globals.css";

export const metadata = {
  title: "AdOps Hub | 広告運用ダッシュボード",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
