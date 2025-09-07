interface BannerProps {
  mainTitle: string;
  subTitle: string;
}

export default function Banner({ mainTitle, subTitle }: BannerProps) {
  return (
    <section className="bg-blue-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-black">
            {mainTitle}
          </h1>
          <p className="text-xl md:text-2xl text-black">{subTitle}</p>
        </div>
      </div>
    </section>
  );
}
