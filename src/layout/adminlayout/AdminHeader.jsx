import { Bell, Search, UserCircle } from "lucide-react";

const Header = () => {

    return (

        <header className="bg-white shadow px-4 h-14 flex items-center justify-between">

            <div className="relative">
                     <h2 className="font-semibold"> Dashboard</h2>
            </div>

            <div className="flex items-center gap-5">

                <Bell />

                <div className="flex items-center gap-2">

                    <UserCircle size={34} />

                    <div>
                        <h3 className="font-semibold">
                            Admin
                        </h3>

                    </div>

                </div>

            </div>

        </header>

    );
};

export default Header;