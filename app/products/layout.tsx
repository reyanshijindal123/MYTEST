export default function ProductsLayout({
 children
}: {
 children: React.ReactNode
}) {
 return (
  <div>

   <h2>Products Header</h2>

   {children}

  </div>
 );
}