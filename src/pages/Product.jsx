import { useState, useEffect, useRef } from "react";
import axios from "axios";
function Products() {

    const [prooducts, setProducts] = useState([])
    const [loading, setLoading] = useState(false)
    const [isPage, setIsPage] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [search, setSearch] = useState()
    const pagenumber = []

    useEffect(() => {
        setLoading(false)
        getProducts(currentPage , search)
    }, [currentPage,search])
    async function getProducts(page = 1) {
        setLoading(true)
        const res = await axios.get(`http://213.199.34.103:3003/api/products?page=${page}&limit=5&search=${search}`)
        setProducts(res.data.data.products)
        setTotalPages(res.data.data.pagination.pages)
        setLoading(false)


        for (let i = 1; i <= res.data.data.pagination.pages; i++) {
            pagenumber.push(i)
        }
        setIsPage(pagenumber)

        setProducts(res.data.data.products)

    }
    function formatDate(date) {
        let now = new Date(date);
        let str = now.getDate();        
       let str1 = now.getMonth()
       let str2 = now.getFullYear()
        return str +  "."  +  str1 + "." + str2


    }

    



    function searchProduct(e) {
        e.preventDefault()
    }

    return (

        <div className="p-5">

            <form class="max-w-md mx-auto">
                <label for="default-search" class="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white">Search</label>
                <div class="relative">
                    <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg class="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                        </svg>
                    </div>
                    <input onChange={(e)=>setSearch(e.target.value)} type="search" id="default-search" class="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Search Mockups, Logos..." required />
                    <button onClick={(data) => searchProduct(data)} type="submit" class="text-white absolute end-2.5 bottom-2.5 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Search</button>
                </div>
            </form>


            {
                loading ? <div class="flex items-center justify-center mt-20 m-auto w-56 h-56 ">
                    <div role="status">
                        <svg aria-hidden="true" class="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" /><path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" /></svg>
                        <span class="sr-only">Loading...</span>
                    </div>
                </div>
                    : <div class="relative overflow-x-auto shadow-md sm:rounded-lg m-5">
                        <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                            <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                <tr>
                                    <th scope="col" class="px-6 py-3"> Product name</th>
                                    <th scope="col" class="px-6 py-3">Description </th>
                                    <th scope="col" class="px-6 py-3">Price</th>
                                    <th scope="col" class="px-6 py-3">Category</th>
                                    <th scope="col" class="px-6 py-3"> By</th>
                                    <th scope="col" class="px-6 py-3"> At </th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    prooducts.map((item, index) => {
                                        return (
                                            <tr>
                                                <td scope="col" class="px-6 py-3">{item.name}</td>
                                                <td scope="col" class="px-6 py-3">{item.description}</td>
                                                <td scope="col" class="px-6 py-3">{item.price}</td>
                                                <td scope="col" class="px-6 py-3">{item.category}</td>
                                                <td scope="col" class="px-6 py-3">{item.created_by}</td>
                                                <td >
                                                    {formatDate(item.created_at)}
                                                </td>

                                            </tr>
                                        )
                                    })
                                }


                            </tbody>
                        </table>
                    </div>


            }

            <nav aria-label="Page navigation example" className="m-auto ml-5 mt-5">
                <ul className="inline-flex -space-x-px text-sm">
                    <li>
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="flex items-center justify-center px-3 h-8 ms-0 leading-tight text-gray-500 bg-white border border-e-0 border-gray-300 rounded-s-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                        >
                            Previous
                        </button>
                    </li>
                    {Array.from({ length: totalPages }, (_, i) => (
                        <li key={i}>
                            <button
                                onClick={() => setCurrentPage(i + 1)}
                                className={`flex items-center justify-center px-3 h-8 leading-tight border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white ${currentPage === i + 1
                                    ? "text-blue-600 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 dark:bg-gray-700 dark:text-white"
                                    : "bg-white text-gray-500"
                                    }`}
                            >
                                {i + 1}
                            </button>
                        </li>
                    ))}
                    <li>
                        <button
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-e-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                        >
                            Next
                        </button>
                    </li>
                </ul>
            </nav>

        </div>

    )
}


export default Products;
