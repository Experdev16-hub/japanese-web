import Image from "next/image";
import {  FaSearch } from "react-icons/fa";
import { FaCartPlus, FaPhone, FaFaceFrownOpen, FaMessage, FaPerson } from "react-icons/fa6";


export const HeaderComp = () => {
    return(
        <div className={`flex gap-10 justify-between items-center h-fit bg-white text-black w-full px-48 py-5`}>
            <div>
                <Image
                src="/images/logo.png"
                alt="Next.js logo"
                width={90}
                height={20}
                priority
                />
            </div>
            <div className={`flex flex-col gap-4 justify-center `}>
                <div className={`flex items-right gap-10`}>
                    <div  className={`flex justify-between items-center gap-10`}>
                        <h3 className={`text-sm`}>店舗案内</h3>
                        <h3 className={`text-sm`}>カタログ請求</h3>
                        <FaMessage size={15}/>
                    </div>
                    <div className={`flex justify-between items-center gap-2`}>
                        <FaPhone size={15}/>
                        <h3 className={`text-sm`}>048-758-2008</h3>
                    </div>
                </div>
                <div className={`flex justify-between items-center gap-52`}>
                    <div className={`flex justify-between items-center gap-8`}>
                        <h3 className={`text-sm`}>雛人形</h3>
                        <h3 className={`text-sm`}>五月人形</h3>
                        <h3 className={`text-sm`}>羽子板</h3>
                        <h3 className={`text-sm`}>破魔弓</h3>
                        <h3 className={`text-sm`}>手芸材料</h3>
                        <h3 className={`text-sm`}>盆ちょうちん</h3>
                    </div>
                    <div className={`flex justify-between items-center gap-7`}>
                        <FaSearch size={20} color="black"/>
                        <FaFaceFrownOpen size={20} color="black"/>
                        <FaCartPlus size={20} color="black"/>
                    </div>
                </div>
            </div>
        </div>
    )
}