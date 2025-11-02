import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/apiRequest";
import { toast } from "sonner";

type User = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "CLIENT" | "CLEANER";
  active: boolean;
};

export function UsersTable() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    (async () => {
      const data = await apiRequest<User[]>("/api/admin/users", { method: "GET" });
      if (data) setUsers(data);
    })();
  }, []);

  const toggleActive = async (id: string, active: boolean) => {
    const res = await apiRequest(`/api/admin/users/${id}/status`, {
      method: "PATCH",
      body: { active: !active },
      successMessage: "User status updated",
      errorMessage: "Failed to update user",
    });
    if (res) {
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, active: !active } : u))
      );
    }
  };

  return (
    <table className="w-full table-auto border-collapse border border-gray-200">
      <thead>
        <tr>
          <th className="border p-2">Name</th>
          <th className="border p-2">Email</th>
          <th className="border p-2">Role</th>
          <th className="border p-2">Status</th>
          <th className="border p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td className="border p-2">{user.name}</td>
            <td className="border p-2">{user.email}</td>
            <td className="border p-2">{user.role}</td>
            <td className="border p-2">{user.active ? "Active" : "Inactive"}</td>
            <td className="border p-2">
              <button
                className="px-3 py-1 bg-blue-600 text-white rounded"
                onClick={() => toggleActive(user.id, user.active)}
              >
                {user.active ? "Deactivate" : "Activate"}
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
