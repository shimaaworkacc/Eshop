
export default async function getSingleCategory(catId:string) {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${catId}`, { cache: 'no-store' });
    const { data } = await res.json();
    return data;
}
