import React, { useEffect, useState } from "react";
import { getAllCategories } from "../../services/category-service";
import { NavLink } from "react-router";
import { BASE_URL } from "../../constants/app-urls";

const DynamicNav = () => {
  const [categories, setCategories] = useState();
  const getAllNavItems = async () => {
    const response = await getAllCategories();
    if (response.isSuccess) {
      setCategories(response.value);
    }
    console.log("Categories", response);
    console.log(response.value)
  };
  useEffect(() => {
    getAllNavItems();
  }, []);
  return (
    <nav class="bg-white border-y border-b-0 border-t-0 text-black pt-2 pb-2 mb-2">
      <div class="max-w-screen-xl  py-3 ">
        <div className="hidden sm:ml-6 sm:block">
          <div className="flex space-x-4">
            {categories &&
              categories.map(category => (
                <NavLink key={category.id} to={`/subcategory/${category.id}`} aria-current="page" className="rounded-md  px-2  text-sm font-medium text-black" >{category.name}
                </NavLink>
              ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default DynamicNav;
