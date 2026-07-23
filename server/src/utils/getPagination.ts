export const getPagination = (query: { limit: number; page: number }) => {
  // Get the page number and limit from the query parameters
  console.log('testing', query);
  const { limit: limitValue, page: pageValue } = query;
  const page =
    typeof pageValue === 'string' ? parseInt(pageValue) : pageValue || 1;
  const limit =
    typeof limitValue === 'string' ? parseInt(limitValue) : limitValue || 10;

  // Calculate the offset
  const offset = (page - 1) * limit; // cuantos elementos vamos a saltar
  // 1 (1-1) = 0 / 0 * 10 - 0 no skipeamos
  // 2 (2-1) = 1 / 1 * 10 - 10 skipear 10
  // 3 (3-1) = 2 / 2 * 10 - 20 skipear 20

  return {
    offset,
    page,
    limit,
  };
};
