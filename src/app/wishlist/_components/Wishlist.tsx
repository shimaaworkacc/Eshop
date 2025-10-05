"use client"
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CartRes, Product } from '../typescript/wishlist.interface';
import Image from 'next/image';
import { FaSpinner, FaTrash } from 'react-icons/fa';
import cartImg from '../../../assets/images/empty.png'
import { toast } from 'react-toastify';
import { deleteItemfromwishlist } from '../_actions/deleteitemfromwishlist.actions';

export default function Wishlist() {
    const { data, isLoading, isError, error } = useQuery<CartRes>({
        queryKey: ['cart'], queryFn: async () => {
            const res = await fetch('/api/getcart');
            const payload = await res.json();
            return payload;
        }
    });

    if (isLoading) {
        return <div>Loading...</div>;
    }
    if (isError) {
        return <div>{error.message}</div>
    }
    if (data?.numOfCartItems == 0) {
        return <div className='flex flex-col justify-center items-center h-full w-full'>
            <h2 className='text-center text-2xl font-bold text-main'>No items yet</h2>
            <Image alt='' src={cartImg} />
        </div>
    }

    return (
        <div className='container mx-auto p-5'>
            <h2>
                Total Items in Cart: {data?.data.totalCartPrice} EGP
            </h2>
            <h3>
                Number of Products: {data?.data.products.length}
            </h3>
            <div className="relative my-5 overflow-x-auto shadow-md sm:rounded-lg">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-16 py-3">
                                <span className="sr-only">Image</span>
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Product
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Qty
                            </th>
                            <th scope="col" className="px-6 py-3">
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Action
                            </th>
                        </tr>
                    </thead>
                    <tbody>

                        {data?.data.products.map((prod =>
                            <ProductItemTable key={prod._id} prod={prod}></ProductItemTable>))}
                    </tbody>
                </table>
            </div>


           
        </div>
    )
}

function ProductItemTable({ prod }: { prod: Product }) {
    const queryClient = useQueryClient();

    const { mutate, isPending } = useMutation({

        mutationFn: deleteItemfromwishlist,
        onSuccess: () => {
            toast.success('successfully deleted from wishlist');
            queryClient.invalidateQueries({ queryKey: ['wishlist'] })
        },
        onError: () => { toast.error('error') },

    });


    return <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
        <td className="p-4">
            {/* <Image src={prod.product.imageCover} width={100} height={100} className="size-[100px] object-cover" alt="Apple Watch" /> */}
        </td>
        <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
            {prod.product.title}
            {prod.product.quantity}
        </td>
      
        <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
            Price: {prod.price} EGP
        </td>
        <td className="px-6 py-4">
            <span className="cursor-pointer font-medium text-red-600 dark:text-red-500 hover:underline">
                {isPending ? <FaSpinner></FaSpinner> : <FaTrash onClick={() => mutate(prod.product._id)} className="text-2xl me-3 text-red-600 dark:text-red-900" />}
            </span>
        </td>
    </tr>

}