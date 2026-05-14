export default function DashboardPage() {
  return (
    <div className="p-4 md:p-6 max-w-3xl">
      <h1 className="text-xl font-bold mb-1">Pending Requests</h1>
      <p className="text-muted-foreground text-sm mb-6">
        Review and group requests into supplier orders.
      </p>

      <p className="text-sm text-muted-foreground">No pending requests.</p>
    </div>
  )
}
