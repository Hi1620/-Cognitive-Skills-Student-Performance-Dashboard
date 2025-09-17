import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { StudentsTable } from "@/components/students/students-table"

export default function StudentsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <div className="md:ml-64">
        <Header />

        <main className="p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-2 font-[family-name:var(--font-poppins)]">
                Students Data
              </h2>
              <p className="text-muted-foreground">Searchable and sortable student performance records</p>
            </div>

            <StudentsTable />
          </div>
        </main>
      </div>
    </div>
  )
}
