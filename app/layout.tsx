import "../styles/globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Expenses",
  description: "Minimal personal expenses dashboard"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="row" style={{alignItems:'center', justifyContent:'space-between'}}>
            <div>
              <h1>Expenses</h1>
              <div className="muted">Track spending with a clean, minimal UI</div>
            </div>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
