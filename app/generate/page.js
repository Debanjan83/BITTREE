import { Suspense } from "react"
import Generate from "@/components/Generate"

export default function Page() {
  return (
    <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
      <Generate />
    </Suspense>
  )
}
