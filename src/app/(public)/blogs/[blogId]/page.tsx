import BlogDetailsCard from "@/components/modules/Blogs/BlogDetailsCard";
import React from "react";

const blogDetailsPage = async ({ params }: { params: Promise<{ blogId: string }> }) => {
  const {blogId} = await params;

  const res = await fetch (`${process.env.NEXT_PUBLIC_BASE_API}/post/${blogId}`);

  const blog = await res.json();
  console.log(blog);
    return (
        <div className="py-30 px-4 max-w-7xl mx-auto">
            <BlogDetailsCard blog = {blog} />
        </div>
    );
}

export default blogDetailsPage;
