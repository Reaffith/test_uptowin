import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "#app";
import { Sort, type Roles, type User } from "~/types";
import {
  isValidRole,
  isValidSort,
  isValidSortDirection,
  isValidPage,
  isValidPerPage,
} from "~/utils/validators";

export function useUsersTable(users: User[]) {
  const route = useRoute();
  const router = useRouter();

  // filters
  const search = ref(
    route.query?.search && typeof route.query.search === "string" ? route.query.search : "",
  );
  const role = ref<null | Roles>(
    route.query?.role && isValidRole(route.query.role)
      ? (route.query.role as Roles)
      : null,
  );

  // sorting
  const sortBy = ref<Sort | null>(
    route.query?.sortBy && isValidSort(route.query.sortBy)
      ? (route.query.sortBy as Sort)
      : null,
  );
  const sortDirection = ref(
    route.query?.sortDirection && isValidSortDirection(route.query.sortDirection)
      ? String(route.query.sortDirection)
      : "asc",
  );

  // pagination
  const page = ref(
    route.query?.page && isValidPage(route.query.page)
      ? Number(route.query.page)
      : 1,
  );
  const perPage = ref<number | null>(
    route.query?.perPage && isValidPerPage(route.query.perPage)
      ? Number(route.query.perPage)
      : 10,
  );

  const updateQueryParams = () => {
    const query: Record<string, any> = {};
    if (search.value) query.search = search.value;
    if (role.value) query.role = role.value;
    if (sortBy.value) query.sortBy = sortBy.value;
    if (sortDirection.value) query.sortDirection = sortDirection.value;
    if (page.value !== 1) query.page = page.value;
    if (perPage.value) query.perPage = perPage.value;

    router.push({ query });
  };

  watch(
    [search, role, sortBy, sortDirection, page, perPage],
    () => updateQueryParams(),
  );

  // TODO:
  // - filteredUsers
  // - sortedUsers
  // - paginatedUsers
  // - totalPages
  const filteredUsers = computed(() =>
    users.filter(
      (user) =>
        (search.value.trim()
          ? user.email
              .toLowerCase()
              .includes(search.value.toLowerCase().trim()) ||
            user.name.toLowerCase().includes(search.value.toLowerCase().trim())
          : true) && (role.value ? user.role === role.value : true),
    ),
  );

  const sortedUsers = computed(() =>
    sortBy.value
      ? [...filteredUsers.value].sort((a, b) => {
          if (sortBy.value === Sort.AGE) {
            return sortDirection.value === "asc"
              ? a.age - b.age
              : b.age - a.age;
          } else if (sortBy.value === Sort.CREATED) {
            return sortDirection.value === "asc"
              ? new Date(a.createdAt).getTime() -
                  new Date(b.createdAt).getTime()
              : new Date(b.createdAt).getTime() -
                  new Date(a.createdAt).getTime();
          }
          return 0;
        })
      : filteredUsers.value,
  );

  const paginatedUsers = computed(() =>
    !!perPage.value
      ? sortedUsers.value.slice(
          (page.value - 1) * perPage.value,
          (page.value - 1) * perPage.value + perPage.value,
        )
      : sortedUsers.value,
  );
  const totalPages = computed(() =>
    perPage.value ? Math.ceil(filteredUsers.value.length / perPage.value) : 1,
  );

  return {
    search,
    role,
    sortBy,
    sortDirection,
    page,
    perPage,
    paginatedUsers,
    totalPages,
  };
}
