import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";


// export async function PUT(req, { params }) {
//     await connectDB();
//     const body = await req.json();
//     const updated = await Product.findByIdAndUpdate(params.id, body, {
//         new: true,
//     });
//     return Response.json(updated);
// }


export async function PUT(req) {
    try {
        await connectDB();

        const id = req.url.split("/").pop();  // get ID from URL
        const body = await req.json();

        const updated = await Product.findByIdAndUpdate(id, body, {
            new: true,
        });

        return Response.json(updated);
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
}


// export async function DELETE(req, { params }) {
//     await connectDB();
//     await Product.findByIdAndDelete(params.id);
//     return Response.json({ message: "Deleted" });
// }

export async function DELETE(req) {
    try {
        await connectDB();

        const id = req.url.split("/").pop();

        await Product.findByIdAndDelete(id);

        return Response.json({ message: "Deleted" });
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
}

