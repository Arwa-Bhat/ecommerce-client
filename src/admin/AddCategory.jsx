import React from 'react'
import { useEffect } from "react";
import { useForm } from "react-hook-form";

const AddCategory = (  { onSubmit, onClose }) => {


    const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();


    const submitForm=async(FormData)=>{
        console.log(FormData)
      }
  return (
       <div className="bg-white rounded-lg shadow-lg py-6 px-6 w-full  text-left">

      <h2 className="text-2xl font-semibold mb-6">
        Create New Category
      </h2>
    
     <h5 className="text-gray-500 mt-1 mb-2  text-sm">
               Add a new category to your store
     </h5>

      <form onSubmit={handleSubmit(submitForm)}>

        {/* Category Name */}
      
<div className="w-full mb-4">
    <label htmlFor='categoryName' className="block mb-2 font-medium">
        Category Name
    </label>

    <input
        type="text"
        id='categoryName'
        name='categoryName'
        placeholder="Enter category name"
        className={`w-96  mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.categoryName
                ? "border-red-500"
                : "border-gray-300"
        }`}
        {...register("categoryName", {
            required: "Category name is required",
            minLength: {
                value: 3,
                message: "Minimum 3 characters",
            },
            maxLength: {
                value: 50,
                message: "Maximum 50 characters",
            },
        })}
    />

    {errors?.categoryName && (
        <p className="text-red-500 text-sm mt-1">
            {errors.categoryName.message}
        </p>
    )}
</div>

        {/* Buttons */}
        <div className="flex justify-end gap-3">

          <button
            type="button"
            onClick={onClose}
            className="border px-5 py-2 rounded-lg"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
          >
            Save
          </button>

        </div>

      </form>
    </div>
  );
};


export default AddCategory


