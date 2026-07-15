import {
  Menu,
  Search,
  Bell,
  Sun,
  ChevronDown,
  Plus,
} from "lucide-react";

const Navbar = () => {
  return (
    <nav className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">

      {/* Left */}
      <div className="flex items-center gap-4">
        <button className="text-gray-600 hover:text-purple-600">
          <Menu size={22} />
        </button>

        <div className="flex items-center gap-2">
          <div className="bg-purple-600 text-white p-2 rounded-lg">
            📄
          </div>

          <h1 className="text-xl font-bold text-gray-800">
            InvoicePro
          </h1>
        </div>
      </div>

      {/* Search */}
      <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-4 py-2 w-100">
        <Search size={18} className="text-gray-500" />
        <input
          type="text"
          placeholder="Search invoices..."
          className="bg-transparent outline-none px-2 w-full"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-5">

        <button className="text-gray-600 hover:text-purple-600">
          <Sun size={20} />
        </button>

        <button className="relative">
          <Bell size={20} />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            3
          </span>
        </button>

        <button className="hidden md:flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
          <Plus size={18} />
          New Invoice
        </button>

        <div className="flex items-center gap-2 cursor-pointer">

          <img
            src="https://i.pravatar.cc/100"
            alt=""
            className="w-10 h-10 rounded-full"
          />

          <div className="hidden md:block">
            <h3 className="text-sm font-semibold">
              Rahul Raturi
            </h3>

            <p className="text-xs text-gray-500">
              Admin
            </p>
          </div>

          <ChevronDown size={18} />
        </div>

      </div>
    </nav>
  );
};

export default Navbar;