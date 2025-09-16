import Image from "next/image";
import { FaArrowRight, FaBook, FaBookOpen, FaHeart } from "react-icons/fa";

export default function Home() {
  return (
    <div className=" bg-white text-black ">
      <section className="pb-12 px-48">
        <div className="flex justify-center items-center gap-10 h-[700px]">
          <div className="flex flex-col items-center relative gap-7 bg-cover bg-center w-76 h-full justify-center "  style={{backgroundImage: "url('/images/maskgroup.png')"}}>
            <div className="flex gap-4" >
              <p className="text-2xl [writing-mode:vertical-rl] [text-orientation:upright]">はじめてのひなまつり</p>
              <p className="text-2xl [writing-mode:vertical-rl] [text-orientation:upright]">心をつなぐ</p>
            </div>
            <button className="px-5 py-3 bg-black text-white flex gap-1 justify-center items-center">
              <p >。</p>
              <p>雛人形を探す</p>
            </button>
          </div>
          <div className="flex items-center relative">
            <Image
            src="/images/image6.png"
            alt="Image"
            width={450}
            height={150}
            priority
            />
            <Image
            src="/images/image7.png"
            alt="Image"
            width={450}
            height={150}
            priority
            />
            <p className="absolute text-8xl font-light text-center text-white bottom-0 right-12">For your little one.</p>
            <div className="absolute w-24 h-24 p-3 gap-3 bg-black rounded-full font-light text-center text-white -bottom-4 right-6 flex flex-col items-center justify-center">
              <FaBookOpen size={12}/>
              <p className="text-xs">カタログは こちら</p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-around pb-10">
          <div className="flex items-center justify-between gap-24">
            <p>2025 07.27</p>
            <p>お知らせが入ります。お知らせが入ります。お知らせが入ります。</p>
          </div>
          <FaArrowRight size={12}/>
        </div>
      </section>
      <section className="flex relative justify-between px-48 py-40 mb-40">
        <div >
          <Image
          src="/images/frame2.png"
          alt="Image"
          width={320}
          height={150}
          priority
          className="absolute bottom-0"
          />
          <Image
          src="/images/vector.png"
          alt="Image"
          width={120}
          height={70}
          priority
          className="absolute bottom-24 left-[450px]"
          />
        </div>
        <div className="flex flex-col items-center">
          <div>
            <Image
            src="/images/group1.png"
            alt="Image"
            width={170}
            height={170}
            priority
            />
          </div>
          <div className="flex gap-3 pt-12 pb-20">
            <p className="text-2xl [writing-mode:vertical-rl] [text-orientation:upright]">節句人形</p>
            <p className="text-2xl [writing-mode:vertical-rl] [text-orientation:upright]">唯一無二の</p>
            <p className="text-2xl [writing-mode:vertical-rl] [text-orientation:upright]">人形の町の</p>
            <p className="text-2xl [writing-mode:vertical-rl] [text-orientation:upright]">岩槻から贈る</p>
          </div>
          <div className="flex gap-2">
            <p className="text-sm [writing-mode:vertical-rl] [text-orientation:upright]">さまざまな種類と価格帯の 節句人形 が揃います</p>
            <p className="text-sm [writing-mode:vertical-rl] [text-orientation:upright]">駅前に2店舗を展開し</p>
            <p className="text-sm [writing-mode:vertical-rl] [text-orientation:upright]">人形のまち いわつき埼玉県さいたま市岩槻区 の</p>
            <p className="text-sm [writing-mode:vertical-rl] [text-orientation:upright]">昭和 年創業の日本人形の製造卸と小売りの店です</p>
            <p className="text-sm [writing-mode:vertical-rl] [text-orientation:upright]">曽根人形 にお任せください</p>
            <p className="text-sm [writing-mode:vertical-rl] [text-orientation:upright]">伝統の技を守り 手づくりにこだわる</p>
            <p className="text-sm [writing-mode:vertical-rl] [text-orientation:upright]">人形の本場 埼玉県岩槻で</p>
            <p className="text-sm [writing-mode:vertical-rl] [text-orientation:upright]">岩槻人形 雛人形 三月人形や五月人形</p>
          </div>
        </div>
        <div>
          <Image
          src="/images/frame1.png"
          alt="Image"
          width={320}
          height={150}
          priority
          className="absolute top-0 right-44"
          />
          <Image
          src="/images/vector.png"
          alt="Image"
          width={120}
          height={70}
          priority
          className="absolute top-28 right-[435px]"
          />
        </div>
      </section>
      <section className="px-48  relative mb-40">
        <div className="bg-stone-200 absolute inset-0 z-10"></div>
        <div className="flex relative z-20 -top-24 justify-between items-center  gap-15">
          <div>
            <div className="flex justify-start items-center gap-6">
              <p className="text-2xl font-bold pb-2">雛人形</p>
              <Image
              src="/images/g.png"
              alt="Image"
              width={70}
              height={35}
              priority
              />
            </div>
            <p className="text-sm pb-36">お子さまの健やかな成長と幸せを願い飾る雛人形には、伝統と職人の想いが込められています。初めての方にも安心して選んでいただけるよう、丁寧なご案内とサポートをご用意。ご家族で、心に残るひなまつりをお迎えください。</p>
            <button className="px-5 py-3 bg-black text-white flex gap-1 justify-center items-center">
              <p >。</p>
              <p>雛人形を探す</p>
            </button>
          </div>
          <div>
            <Image
            src="/images/image8.png"
            alt="Image"
            width={1600}
            height={1100}
            priority
            />
          </div>
        </div>
        <div className="flex relative z-20 -top-24 justify-between items-center gap-20 pt-15">
          <div className="flex justify-between items-center gap-5">
            <div>
              <Image
              src="/images/frame70.png"
              alt="Image"
              width={550}
              height={280}
              priority
              />
            </div>
            <div>
              <p className="pb-7">雛人形 No.306-163 雛人形 花柄 幾何学模様 アクリルケース飾り 【mocha(モカB)】</p>
              <div className="flex justify-between items-center">
                <p>44,800 円（税込）</p>
                <button className="p-3 rounded-full bg-black text-white flex gap-1 justify-center items-center">
                  <FaArrowRight size={15}/>
                </button>
              </div>
            </div>
          </div>
          <div className="flex justify-between items-center gap-5">
            <div>
              <Image
              src="/images/frame138.png"
              alt="Image"
              width={550}
              height={280}
              priority
              />
            </div>
            <div>
              <p className="pb-7">雛人形 No.306-163 雛人形 花柄 幾何学模様 アクリルケース飾り 【mocha(モカB)】</p>
              <div className="flex justify-between items-center">
                <p>44,800 円（税込）</p>
                <button className="p-3 rounded-full bg-black text-white flex gap-1 justify-center items-center">
                  <FaArrowRight size={15}/>
                </button>
              </div>
            </div>
          </div>
        </div>
        <Image
            src="/images/maskgroup.png"
            className="absolute -top-40 left-48 object-cover z-0"
            alt="Image"
            width={350}
            height={200}
            priority
            />
      </section>
      <section className="px-48  relative mb-36">
        <div className="bg-stone-200 absolute inset-0 z-10"></div>
        <div className="flex relative z-20 -top-20 justify-between items-center  gap-15">
          <div>
            <Image
            src="/images/rectangle46.png"
            alt="Image"
            width={1600}
            height={1100}
            priority
            />
          </div>
          <div>
            <div className="flex justify-start items-center gap-6">
              <p className="text-2xl font-bold pb-2">雛人形</p>
              <Image
              src="/images/group352.png"
              alt="Image"
              width={70}
              height={35}
              priority
              />
            </div>
            <p className="text-sm pb-36">男の子の健やかな成長と幸せを願って贈る大切な節句飾り。鎧や兜には「災いから身を守る」という意味があり、お守りのようにお子さまのそばに寄り添います。職人のこだわりや意味合いを丁寧にご案内し、初めての方にも安心してお選びいただけます。</p>
            <button className="px-5 py-3 bg-black text-white flex gap-1 justify-center items-center">
              <p >。</p>
              <p>雛人形を探す</p>
            </button>
          </div>
        </div>
        <div className="flex relative z-20 -top-20 justify-between items-center gap-16 pt-15">
          <div className="flex justify-between items-center gap-5">
            <div>
              <Image
              src="/images/frame71.png"
              alt="Image"
              width={550}
              height={280}
              priority
              />
            </div>
            <div>
              <p className="pb-7">No.505-200 五月人形 ナチュラルカラー アクリル ケース入り ゴールド 長鍬形 兜飾り</p>
              <div className="flex justify-between items-center">
                <p>49,400 円（税込）</p>
                <button className="p-3 rounded-full bg-black text-white flex gap-1 justify-center items-center">
                  <FaArrowRight size={15}/>
                </button>
              </div>
            </div>
          </div>
          <div className="flex justify-between items-center gap-5">
            <div>
              <Image
              src="/images/frame13.png"
              alt="Image"
              width={550}
              height={280}
              priority
              />
            </div>
            <div>
              <p className="pb-7">No.505-204 五月人形 ナチュラルカラー 透かし彫り アクリル シルバー 8号 大鍬形 兜</p>
              <div className="flex justify-between items-center">
                <p>42,000 円（税込）</p>
                <button className="p-3 rounded-full bg-black text-white flex gap-1 justify-center items-center">
                  <FaArrowRight size={15}/>
                </button>
              </div>
            </div>
          </div>
        </div>
        <Image
            src="/images/maskgroup.png"
            className="absolute -top-40 right-[420px] object-cover z-0"
            alt="Image"
            width={350}
            height={200}
            priority
            />
      </section>
      <section className="px-48 relative mb-32">
        <h1 className="text-4xl">カテゴリー</h1>
        <h2 className="pb-16 text-xl">Categorys</h2>
        <div className="flex justify-between">
          <div className=" relative bg-cover bg-center w-96 h-96"   style={{backgroundImage: "url('/images/vector2.png')"}}>
            <div className="flex  gap-56 absolute bottom-5 left-5">
              <p className="text-white text-2xl">羽子板</p>
              <button className="p-3 w-fit h-fit bg-white rounded-full text-black flex gap-1 justify-center items-center">
                <FaArrowRight size={10}/>
              </button>
            </div>
          </div>
          <div className=" relative bg-cover bg-center w-96 h-96"   style={{backgroundImage: "url('/images/vector3.png')"}}>
            <div className="flex  gap-56 absolute bottom-5 left-5">
              <p className="text-white text-2xl">破魔弓</p>
              <button className="p-3 w-fit h-fit bg-white rounded-full text-black flex gap-1 justify-center items-center">
                <FaArrowRight size={10}/>
              </button>
            </div>
          </div>
          <div className=" relative bg-cover bg-center w-96 h-96"   style={{backgroundImage: "url('/images/vector4.png')"}}>
            <div className="flex  gap-56 absolute bottom-5 left-5">
              <p className="text-white text-2xl">手芸材料</p>
              <button className="p-3 w-fit h-fit bg-white rounded-full text-black flex gap-1 justify-center items-center">
                <FaArrowRight size={10}/>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="px-48 relative mb-32">
        <h1 className="text-4xl">おすすめ商品</h1>
        <h2 className="pb-16 text-xl">Recommended</h2>
        <div className="flex ">
          <div className=" relative w-full h-full" >
            <Image
            src="/images/frame85.png"
            alt="Image"
            width={320}
            height={150}
            priority
            />
          </div>
          <div className=" relative w-full h-full" >
            <Image
            src="/images/frame82.png"
            alt="Image"
            width={320}
            height={150}
            priority
            />
          </div>
          <div className=" relative w-full h-full" >
            <Image
            src="/images/frame83.png"
            alt="Image"
            width={320}
            height={150}
            priority
            />
          </div>
          <div className=" relative w-full h-full" >
            <Image
            src="/images/frame88.png"
            alt="Image"
            width={320}
            height={150}
            priority
            />
          </div>
        </div>
        <div className="flex ">
          <div className=" relative w-full h-full" >
            <Image
            src="/images/frame87.png"
            alt="Image"
            width={320}
            height={150}
            priority
            />
          </div>
          <div className=" relative w-full h-full" >
            <Image
            src="/images/frame89.png"
            alt="Image"
            width={320}
            height={150}
            priority
            />
          </div>
          <div className=" relative w-full h-full" >
            <Image
            src="/images/frame86.png"
            alt="Image"
            width={320}
            height={150}
            priority
            />
          </div>
          <div className=" relative w-full h-full" >
            <Image
            src="/images/frame90.png"
            alt="Image"
            width={320}
            height={150}
            priority
            />
          </div>
        </div>
      </section>
      <section className="px-48 mb-32 flex justify-around gap-20 items-center ">
        <div>
          <Image
          src="/images/vector5.png"
          alt="Image"
          width={2500}
          height={1000}
          priority
          />
        </div>
        <div>
          <h2 className="text-4xl">資格を持つスタッフが、 心をこめてお手伝いいたします。</h2>
          <p className="text-lg">曽根人形では、ほとんどのスタッフが日本人形協会の「節句人形アドバイザー」の資格を持っています。 節句人形や行事の知識が豊富なので、安心してご相談いただけます。お子さまにぴったりのお人形選びを、丁寧にお手伝いいたします。お気軽にお問い合わせください。</p>
        </div>
      </section>
      <section className="px-48 mb-32 flex  flex-col justify-center items-center gap-10 ">
            <div className="text-center">
              <h1 className="text-2xl">お客様の声</h1>
              <h2 className="pb-16">Reviews</h2>
            </div>
            <div className="flex gap-20 w-full justify-between">
              <div className=" bg-stone-100 flex flex-col p-5 w-full">
                <h3 className=" text-lg pb-2 mb-4">お心遣いに感激しました</h3>
                <p className="text-md">こちらが指定しなくてもお日柄の良い日に届けていただけて、祖母が喜んでいました。恥ずかしながら、私はお日柄のことを知らなかったのでショップの方の心遣いが嬉しかったです。</p>
              </div>
              <div className=" bg-stone-100 flex flex-col p-5 w-full">
                <h3 className=" text-lg pb-2 mb-4">初めての子育で初めての初節句</h3>
                <p className="text-md">初正月の羽子板を購入するときにも正栄さんで購入しました。 アドバイザーの方に相談すると、親切に教えてくださり、迷いながらも夫婦で満足するものを選ぶことができたので、お雛様も正栄さんでと決めていました。 コンパクトで、インテリアにマッチするのも欲しかったので、イメージ通りのお雛様を見つけられて大満足です！</p>
              </div>
              <div className=" bg-stone-100 flex flex-col p-5 w-full">
                <h3 className=" text-lg pb-2 mb-4">三姉妹お世話になりました</h3>
                <p className="text-md">長女のときに曽根人形の節句アドバイザーさんから「雛人形は子供の身代わり人形」と聞いていたため、姉妹それぞれに用意しました。 次女も大きくなり「こっちはお姉ちゃんの、こっちは私のおひなさま」と喜んでいるので、ちゃんとしてよかったと思います。</p>
              </div>
            </div>
      </section>
      <section className="px-48 flex flex-col items-center  relative pb-32">
        <h2 className="pb-16 text-2xl">Instagram</h2>
        <div className="flex pb-12 justify-between gap-40">
          <div className=" relative w-full h-full" >
            <Image
            src="/images/f12.png"
            alt="Image"
            width={1000}
            height={500}
            priority
            />
          </div>
          <div className=" relative w-full h-full" >
            <Image
            src="/images/f2.png"
            alt="Image"
            width={1000}
            height={500}
            priority
            />
          </div>
          <div className=" relative w-full h-full" >
            <Image
            src="/images/f1.png"
            alt="Image"
            width={1000}
            height={500}
            priority
            />
          </div>
        </div>
            <button className="px-5 py-3 bg-black text-white flex gap-1 justify-center items-center">
              <p >。</p>
              <p>もっと見る</p>
            </button>
      </section>
    </div>
  );
}
