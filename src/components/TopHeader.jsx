import { CaretDownFill, Facebook, Instagram, Linkedin, Whatsapp } from "react-bootstrap-icons";

export default function TopHeader () {
    return <section className="p-1 flex items-center justify-around bg-[#24324d] text-white" id="topHeader">
        <div className="hidden md:visible md:flex w-1/12 items-center justify-between">
            <a href="https://www.facebook.com/profile.php?id=100093613764861" target="_blank">
                <Facebook className="m-1"/>
            </a>
            <a href="https://wa.me/22943135418" target="_blank">
                <Whatsapp className="m-1"/>
            </a>
            <a href="https://www.instagram.com/programme_futur" target="_blank">
                <Instagram className="m-1"/>
            </a>
            <a href="#" target="_blank">
                <Linkedin className="m-1"/>
            </a>
        </div>
        <div className="text-[11px] text-center md:text-[16px] text-[#65b3d9] font-semibold">
            <p>INNOVATION - TRANSFORMATION - AVENIR</p>
        </div>
        <div className="hidden md:flex items-center justify-center">
            <img src="/public/images/flag-fr.png" className="w-8 h-8"/>
            <CaretDownFill/>
        </div>
    </section>
}