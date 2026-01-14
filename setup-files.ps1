# IARRD EDU Setup Script

# 1. Create globals.css with IARRD theme
$globalsCss = @"
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 189 94% 43%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 189 94% 43%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 189 94% 43%;
    --primary-foreground: 222.2 47.4% 11.2%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 189 94% 43%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}
"@
$globalsCss | Out-File -FilePath "app/globals.css" -Encoding utf8

Write-Host " globals.css created"

# 2. Create root layout
$layout = @"
import type { Metadata } from `"next`";
import { Inter } from `"next/font/google`";
import `"./globals.css`";

const inter = Inter({ subsets: [`"latin`"] });

export const metadata: Metadata = {
  title: `"IARRD EDU - Space & Defense Technology Education`",
  description: `"Learn space technology, rocketry, defense systems, marine technology, and astronomy from industry experts`",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang=`"en`">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
"@
$layout | Out-File -FilePath "app/layout.tsx" -Encoding utf8

Write-Host " layout.tsx created"

Write-Host "`n==================================" 
Write-Host "Setup Complete! "
Write-Host "==================================`n"
Write-Host "Next steps:"
Write-Host "1. Open project in VS Code: code ."
Write-Host "2. Run: npm run dev"
Write-Host "3. Open: http://localhost:3000"
