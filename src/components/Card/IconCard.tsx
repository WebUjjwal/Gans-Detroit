import Image from "next/image";
import React from "react";

type Props = {};

const IconCard = (props: Props) => {
    return <div className="border border-gray-200 rounded-2xl p-6 bg-white hover:bg-gray-100 duration-300">
        <div className="w-[65px] h-[65px] rounded-xl bg-black mx-auto flex items-center justify-center mb-6">
            <Image src={'/images/Wallet.svg'} width={30} height={30} alt="" />
        </div>
        <h4 className="h4 text-center mb-5">CardTitle</h4>
        <p className="p text-center">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque</p>

    </div>;
};

export default IconCard;
