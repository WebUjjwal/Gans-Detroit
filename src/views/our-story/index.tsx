import React from "react";
import Section1 from "./components/Section1";
import Section2 from "./components/Section2";
import TwoColumn from "../../components/TwoColumn";

type Props = {};

const OurStoryUi = (props: Props) => {
    return <div>
        <Section1 />
        <Section2 />
        <div className="bg-gray-50 md:pt-[63px] md:pb-[35px] py-4">
            <div className="_container">
                <div className="xl:w-[80%] md:mx-auto">
                    <TwoColumn image={"/images/Img.png"} alt={"img"} >
                        <div className="space-y-5">
                            <h2 className="h2 text-black">Quality first Our Products</h2>
                            <p className="p text-black">At GANS Detroit, we are proud to deliver premium cannabis products that embody the spirit and resilience of our city. Our commitment to quality and craftsmanship is evident across six distinct product categories, each designed to cater to a variety of preferences and lifestyles. <br /> <br />
                                From meticulously cultivated flowers to innovative infused creations, every product is crafted with care to provide an exceptional cannabis experience. Whether you're seeking relaxation, energy, or discreet enjoyment, GANS Detroit offers something for everyone. Rooted in Detroit's legacy, we are here to elevate your cannabis journey with unparalleled quality and dedication.
                                Let GANS Detroit be your trusted source for Michigan’s finest cannabis products.</p>
                        </div>
                    </TwoColumn>
                    <br />

                    <TwoColumn imageLeft={false} image={"/images/Img (1).png"} alt={"img"} >
                        <div className="space-y-5">
                            <h2 className="h2 text-black">Quality first Our Products</h2>
                            <p className="p text-black">At GANS Detroit, we are proud to deliver premium cannabis products that embody the spirit and resilience of our city. Our commitment to quality and craftsmanship is evident across six distinct product categories, each designed to cater to a variety of preferences and lifestyles. <br /> <br />
                                From meticulously cultivated flowers to innovative infused creations, every product is crafted with care to provide an exceptional cannabis experience. Whether you're seeking relaxation, energy, or discreet enjoyment, GANS Detroit offers something for everyone. Rooted in Detroit's legacy, we are here to elevate your cannabis journey with unparalleled quality and dedication.
                                Let GANS Detroit be your trusted source for Michigan’s finest cannabis products.</p>
                        </div>
                    </TwoColumn>
                </div>
            </div>
        </div>
    </div>;
};

export default OurStoryUi;
