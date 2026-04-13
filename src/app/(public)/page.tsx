/* eslint-disable @typescript-eslint/no-explicit-any */
import BlogCard from "@/components/modules/Blogs/BlogCard";
import Hero from "@/components/modules/Home/Hero";

export default async function HomePage() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/post`, {
        next: { revalidate: 30 },
    });
    // const { data: blogs } = await res.json();

    const blogs = await res.json();
    return (
        <div>
            <Hero />
            <h2 className="text-center text-4xl my-7">Featured Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-5">
                {blogs.slice(0, 3).map((blog: any) => (
                    <BlogCard key={blog.id} post={blog}></BlogCard>
                ))}
            </div>
        </div>
    );
}

// /* eslint-disable @typescript-eslint/no-explicit-any */
// import BlogCard from "@/components/modules/Blogs/BlogCard";
// import Hero from "@/components/modules/Home/Hero";

// export default async function HomePage() {
//     let blogs: any[] = [];

//     try {
//         const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/post`, {
//             next: { revalidate: 30 },
//         });

//         if (!res.ok) throw new Error(`Failed to fetch posts: ${res.status}`);

//         const json = await res.json();
//         blogs = json?.data || []; // fallback to empty array
//     } catch (error) {
//         console.error("Failed to load blogs:", error);
//         blogs = [];
//     }

//     return (
//         <div>
//             <Hero />
//             <h2 className="text-center text-4xl my-7">Featured Posts</h2>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-5">
//                 {blogs.length > 0 ? (
//                     blogs
//                         .slice(0, 3)
//                         .map((blog: any) => (
//                             <BlogCard key={blog.id} post={blog} />
//                         ))
//                 ) : (
//                     <p className="text-center col-span-full text-gray-500">
//                         No posts available.
//                     </p>
//                 )}
//             </div>
//         </div>
//     );
// }
