export default function RootLayout({
 children
}: {
 children: React.ReactNode
}) {
 return (
   <html>
     <body>

      <h1> My Website</h1>
       {children}
     </body>
   </html>
 );
}