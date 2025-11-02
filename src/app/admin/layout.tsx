

export default async function AdminLayout({ children }: { children: React.ReactNode}) {


  return (
    <div className="p-8 bg-gray-50 min-h-screen">
    <h1 className="text-3xl font-bold mb-6"> Admin Dashboard </h1>
    {children}
    </div>
  )
}
