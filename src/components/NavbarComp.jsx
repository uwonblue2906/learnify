import { Button, Navbar, NavbarBrand, NavbarToggle } from "flowbite-react";
import { Link } from "react-router-dom";

export default function NavbarComp() {
  return (
    <div className="sticky top-0 z-50 shadow-sm">
      <Navbar fluid rounded className="py-2">
        <NavbarBrand href="/" className="flex items-center">
          <img
            src="/learnify 1057C1.png"
            className="h-12 w-auto object-contain"
            alt="Logo"
          />
          <span className="self-center whitespace-nowrap text-lg font-semibold text-[#1057C1]">
            Learnify
          </span>
        </NavbarBrand>
        <div className="flex md:order-2">
          <Button
            className="m-1 bg-[#1057C1] hover:bg-[#0d3d8a] py-1"
            as={Link}
            to="/login"
          >
            Login
          </Button>

          <Button
            className="m-1 bg-[#1057C1] hover:bg-[#0d3d8a] py-1"
            as={Link}
            to="/register"
          >
            Register
          </Button>
          <NavbarToggle />
        </div>
      </Navbar>
    </div>
  );
}
