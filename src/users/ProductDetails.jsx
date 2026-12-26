import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getProductDetailsByProductId } from "../services/product-details-service";
import { BASE_URL } from "../constants/app-urls";
import Button from "../ui-components/Button";

const ProductDetails = () => {
  const { pDId } = useParams();
  console.log(pDId);
  const [productDetail, setProductDetail] = useState({});
  const [selectedImage, setSelectedImage] = useState(0);

  const getProductDetails = async () => {
    try {
      const response = await getProductDetailsByProductId(pDId);
      setProductDetail(response.value);
      console.log("prod Details", response.value);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    getProductDetails();
  }, [pDId]);

  if (!productDetail) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }
  // const images = productDetail?.appFilesJson ? JSON.parse(productDetail.appFilesJson) : [];
  // const pd=productDetail?.productDetailsJson ? JSON.parse(productDetail.productDetailsJson) : [];

  // console.log("images", images);
  // console.log("selectedImage", selectedImage);
  // console.log("current image", images?.[selectedImage]);
  // console.log(" image filepath", images?.[selectedImage].FilePath);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left Side - Images */}
        <div>
          {/* Main Image */}
          <div className="border rounded-lg overflow-hidden">
            {productDetail && (
              <img
                src={BASE_URL + productDetail.filePath}
                alt={productDetail.title}
                className="w-full h-[600px] object-cover"
              />
            )}
          </div>

          {/* Thumbnail Carousel */}

          <div className="flex gap-3 mt-4 overflow-x-auto">
            {productDetail &&
              productDetail.appFiles &&
              productDetail.appFiles.map((img, index) => (
                <img
                  key={index}
                  src={BASE_URL + img.filePath}
                  onClick={() => setSelectedImage(index)}
                  className={`w-24 h-24 object-cover border rounded cursor-pointer ${
                    selectedImage === index ? "border-pink-500 border-2" : ""
                  }`}
                />
              ))}
          </div>
        </div>

        {/* Right Side - Product Details */}
        <div>
          {/* Brand */}
          <p className="flex text-2xl text-4xl font-bold text-gray-900">
            {productDetail?.brand}
          </p>

          {/* Product Title */}
          {/* <p className="text-lg text-gray-600 mt-1">
            {productDetail?.title}
          </p> */}

          {/* Rating */}
          {/* <div className="inline-flex items-center gap-2 mt-4 border px-3 py-1 rounded">
            <span className="text-green-600 font-semibold">4.4 ★</span>
            <span className="text-gray-500">| 2.1k Ratings</span>
          </div> */}

          <div class="flex items-center">
            <div class="flex items-center space-x-1">
              <svg
                class="w-5 h-5 text-fg-yellow"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z" />
              </svg>
              <svg
                class="w-5 h-5 text-fg-yellow"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z" />
              </svg>
              <svg
                class="w-5 h-5 text-fg-yellow"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z" />
              </svg>
              <svg
                class="w-5 h-5 text-fg-yellow"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z" />
              </svg>
              <svg
                class="w-5 h-5 text-fg-disabled"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z" />
              </svg>
            </div>
            <p class="ms-2 text-sm font-medium text-body">4.95 out of 5</p>
          </div>

          <hr className="my-5" />

          {/* Price */}
          <div class="flex items-center flex-wrap gap-4 mt-6">
            <p class="text-slate-600 text-lg dark:text-black">
              <s aria-label="Original price: $16">
                <span aria-hidden="true">₹{productDetail?.sellPrice} </span>
              </s>
              <span className="dark:text-[[#C08C07]]">
                {" "}
                ({productDetail.discount} % OFF)
              </span>
            </p>
            <p class="text-slate-900 font-bold text-2xl md:text-3xl dark:text-black">
              <span class="sr-only">Price:</span> ₹
              {productDetail.sellPrice -
                (productDetail.discount * productDetail.sellPrice) / 100}
            </p>
            <span class="font-medium mt-2">Tax included</span>
          </div>
          {/* <div className="flex items-center gap-3">
            <span className="text-3xl font-bold">
                ₹{productDetail.price-(productDetail.discount*productDetail.price)/100}
            </span>

            <span className="text-lg text-gray-500 line-through">
              ₹{productDetail.price}
            </span>

            <span className="text-orange-500 font-semibold">
              ({productDetail.discount} % OFF)
            </span>
          </div> */}

          {/* <p className="text-green-600 font-medium mt-2">
            Inclusive of all taxes
          </p> */}

          <hr className="my-6" />

          {/* Buttons */}
          {/* <div className="flex gap-2 mt-8">
                                <Button  className="flex-1 border py-4 rounded font-semibold hover:bg-gray-100"/>
                                <button className="flex-1 border py-4 rounded font-semibold hover:bg-gray-100">
                                  WISHLIST
                                </button>
            </div> */}

          <div class="mt-6 flex flex-wrap gap-4">
            <button
              type="button"
              class="w-[45%] px-4 py-2.5 text-slate-900 text-sm font-semibold rounded-md cursor-pointer bg-[#C08C07] border border-slate-300 transition-colors hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500  dark:border-neutral-700 dark:text-slate-50 dark:hover:bg-neutral-700"
            >
              Add to wishlist
            </button>
            <button
              type="button"
              class="w-[45%] px-4 py-2.5 text-white text-sm font-semibold rounded-md cursor-pointer bg-[#1c474a] hover:bg-blue-700 border border-blue-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Buy now
            </button>
          </div>
       
          <hr className="my-6" />

          {/* Product Details */}
          <div className="mt-10">
            <h3 className="font-bold text-lg mb-3">PRODUCT DETAILS</h3>

            <p className="text-gray-600 ">{productDetail?.description}</p>
          </div>

          {/* Delivery */}
          <div>
            <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-50">
              Select Delivery Location
            </h2>
            <p
              class="text-slate-600 text-sm mt-2 dark:text-slate-400"
              id="pincode-desc"
            >
              Enter the pincode of your area to check product availability.
            </p>
            <div class="max-w-sm mt-6 flex flex-col gap-4 sm:flex-row">
              <label for="pincode" class="sr-only">
                Pincode
              </label>
              <input
                type="text"
                id="pincode"
                name="pincode"
                placeholder="Enter pincode"
                autocomplete="postal-code"
                aria-describedby="pincode-desc"
                class="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:text-slate-50 dark:bg-neutral-800 dark:outline-neutral-700"
              />
              <button
                type="button"
                id="pincode-apply"
                class="py-2 px-3.5 text-sm w-max rounded-md font-semibold cursor-pointer text-white border border-blue-600 bg-blue-600 hover:bg-blue-700 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
