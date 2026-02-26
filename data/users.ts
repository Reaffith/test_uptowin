import { ALL_ROLES } from "~/constants"
import { type User } from "~/types"

export const users: User[] = Array.from({ length: 50 }, (_, i) => {

  return {
    id: i + 1,
    name: `User ${i + 1}`,
    email: `user${i + 1}@example.com`,
    age: 18 + (i % 40),
    role: ALL_ROLES[i % ALL_ROLES.length],
    createdAt: new Date(
      Date.now() - i * 1000 * 60 * 60 * 24
    ).toISOString(),
  }
})
