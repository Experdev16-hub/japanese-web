import Image from "next/image"
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa"

export const FooterComp = () => {
    return(
        <div className="bg-white text-black px-48 w-full pt-24">
            <div className="flex flex-col pb-48 items-center">
                <h1 className="text-2xl">ご利用ガイド</h1>
                <h2 className="pb-16">Shopping guide</h2>
                <div className="flex justify-between gap-20 ">
                    <div>
                        <h3 className="border-b border-b-stone-300 text-2xl pb-2 mb-4">送料について</h3>
                        <p className="text-sm">東京急便</p>
                        <p className="text-sm pb-6">配送は東京急便にてお届けいたします。</p>
                        <p className="text-sm pb-6">送料は全国一律525円頂いております。1回のお買い上げ商品の合計金額が10,000円以上の場合は送料が無料となります。</p>
                    
                        <p className="text-sm">日本急便</p>
                        <p className="text-sm">送料は全国一律525円頂いております。１回のお買い上げ商品の合計金額が10,000円以上の場合は送料が無料となります。</p>
                    </div>
                    <div>
                        <h3 className="border-b border-b-stone-300 text-2xl pb-2 mb-4">返品について</h3>
                        <p className="text-sm">不良品</p>
                        <p className="text-sm pb-6">商品到着後速やかにご連絡ください。商品に欠陥がある場合を除き、返品には応じかねますのでご了承ください。</p>

                        <p className="text-sm">返品期限</p>
                        <p className="text-sm pb-6">商品到着後７日以内とさせていただきます。</p>
                    
                        <p className="text-sm">返品送料</p>
                        <p className="text-sm">お客様都合による返品につきましてはお客様のご負担とさせていただきます。不良品に該当する場合は当方で負担いたします。</p>
                    </div>
                    <div>
                        <h3 className="border-b border-b-stone-300 text-2xl pb-2 mb-4">お支払いについて</h3>
                        <p className="text-sm">商品代引</p>
                        <p className="text-sm pb-6">商品が到着しましたら配達員へ商品代金をお支払い下さい。</p>

                        <p className="text-sm">銀行振込</p>
                        <p className="text-sm pb-6">購入後にお送りさせて頂きますご注文確認メールに記載されております弊社指定の銀行口座へ、ご請求金額をお振り込み下さい。</p>

                        <div className="flex gap-2">
                            <Image
                            src="/images/image1.png"
                            alt="Image"
                            width={30}
                            height={30}
                            priority
                            />
                            <Image
                            src="/images/image2.png"
                            alt="Image"
                            width={30}
                            height={30}
                            priority
                            />
                            <Image
                            src="/images/image3.png"
                            alt="Image"
                            width={30}
                            height={30}
                            priority
                            />
                            <Image
                            src="/images/image4.png"
                            alt="Image"
                            width={30}
                            height={30}
                            priority
                            />
                            <Image
                            src="/images/image5.png"
                            alt="Image"
                            width={30}
                            height={30}
                            priority
                            />
                        </div>
                        <p className="text-sm">クレジット</p>
                        <p className="text-sm">分割払い、リボ払い可能です。※支払い回数はクレジットカード会社によって異なります。</p>
                    </div>
                </div>
            </div>
            <div className=" flex justify-between h-80  ">
                <div className="flex flex-col justify-between">
                    <div className="flex flex-col gap-5">
                        <div>
                            <Image
                            src="/images/logo.png"
                            alt="Next.js logo"
                            width={90}
                            height={20}
                            priority
                            />
                        </div>
                        <div className="flex justify-center gap-4">
                            <FaInstagram size={15} color="black"/>
                            <FaTwitter size={15} color="black"/>
                            <FaFacebook size={15} color="black"/>
                        </div>
                    </div>
                    <div>
                        <h3 className={`text-sm`}>soneningyo</h3>
                    </div>
                </div>
                <div className="flex gap-20">
                    <div  className="flex flex-col gap-5">
                        <h3 className={`text-sm`}>雛人形</h3>
                        <h3 className={`text-sm`}>五月人形</h3>
                        <h3 className={`text-sm`}>羽子板</h3>
                        <h3 className={`text-sm`}>破魔弓</h3>
                    </div>
                    <div  className="flex flex-col gap-5">
                        <h3 className={`text-sm`}>手芸材料</h3>
                        <h3 className={`text-sm`}>盆ちょうちん</h3>
                        <h3 className={`text-sm`}>店舗案内</h3>
                        <h3 className={`text-sm`}>カタログ請求</h3>
                    </div>
                    <div  className="flex flex-col gap-5">
                        <h3 className={`text-sm`}>特定商取引法に基づく表記</h3>
                        <h3 className={`text-sm`}>プライバシーポリシー</h3>
                    </div>
                </div>
            </div>
        </div>
    )
}