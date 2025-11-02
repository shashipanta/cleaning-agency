"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { serviceSchema, ServiceForm } from "@/types/service"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { apiRequest } from "@/lib/apiRequest"

export default function NewServicePage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ServiceForm>({
    resolver: zodResolver(serviceSchema),
  })

  const onSubmit = async (data: ServiceForm) => {
    const service = await apiRequest("/api/admin/service", {
      method: "POST",
      body: { name: "Window Cleaning", category: "Home", rate: "50" },
      successMessage: "Service added successfully!",
      errorMessage: "Failed to add service",
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
      <div className="space-y-1">
        <Label htmlFor="name">Name</Label>
        <Input id="name" {...register("name")} />
        {errors.name && <p className="text-red-500">{errors.name.message}</p>}
      </div>
      <div className="space-y-1">
        <Label htmlFor="category">Category</Label>
        <Input id="category" {...register("category")} />
        {errors.category && <p className="text-red-500">{errors.category.message}</p>}
      </div>
      <div className="space-y-1">
        <Label htmlFor="rate">Rate</Label>
        <Input id="rate" type="number" {...register("rate", { valueAsNumber: true })} />
        {errors.rate && <p className="text-red-500">{errors.rate.message}</p>}
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Adding..." : "Add Service"}
      </Button>
    </form>
  )
}
