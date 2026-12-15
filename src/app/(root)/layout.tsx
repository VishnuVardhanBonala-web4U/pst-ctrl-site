import "../globals.css";

/** Frame for the "/" address only. Every other page uses the frame in app/[language]/layout.tsx */
export default function RootAddressLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
