import React, { useEffect, useState } from "react";
import api from "../api";


export default function AddPost() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
  });
  const [images, setImages] = useState([]);




  const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("name", form.name);
        formData.append("description", form.description);
        formData.append("price", form.price);

    // append each image separately
        images.forEach((file) => {
        formData.append("images", file); // must match `request.FILES.getlist("images")` in Django
    });

  
         api.post("api/rent/", formData, {
          withCredentials: true
         })
         alert("Home created successfully")
         setForm({ name: "", description: "", price: "" });
         setImages([]);



}





  // handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // handle image upload
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
  };





  return (
    <div className="flex justify-center items-center min-h-screen bg-blue-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg border border-blue-900"
      >
        <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">
          Add New Rent Home
        </h2>

        {/* Name */}
        <div className="mb-4">
          <label className="block text-blue-900 font-semibold mb-2">
            Name:
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter product name"
            className="w-full border border-blue-900 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900"
            required
          />
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block text-blue-900 font-semibold mb-2">
            Description:
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Enter description"
            rows="4"
            className="w-full border border-blue-900 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900"
            required
          ></textarea>
        </div>

        {/* Price */}
        <div className="mb-4">
          <label className="block text-blue-900 font-semibold mb-2">
            Price:
          </label>
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder="Enter price"
            className="w-full border border-blue-900 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900"
            required
          />
        </div>

        {/* Images */}
        <div className="mb-4">
          <label className="block text-blue-900 font-semibold mb-2">
            Images:
          </label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageChange}
            className="w-full border border-blue-900 rounded-lg px-3 py-2 bg-white focus:outline-none"
          />
          <div className="flex flex-wrap gap-3 mt-3">
            {images.length > 0 &&
              images.map((img, index) => (
                <img
                  key={index}
                  src={URL.createObjectURL(img)}
                  alt="preview"
                  className="w-20 h-20 object-cover rounded-lg border border-blue-900"
                />
              ))}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full cursor-pointer bg-blue-900 text-white font-semibold py-2 rounded-lg hover:bg-blue-800 transition"
        >
          Create Post
        </button>
      </form>
    </div>
  );
}