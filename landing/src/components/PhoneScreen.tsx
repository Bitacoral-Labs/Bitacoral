type PhoneScreenProps = {
  imageSrc: string;
  alt: string;
  loading: "eager" | "lazy";
};

function PhoneScreen({ imageSrc, alt, loading }: PhoneScreenProps) {
  return (
    <div className="rounded-4xl bg-black p-2 shadow-2xl md:rounded-[3rem] md:p-2.5">
      <img
        src={imageSrc}
        alt={alt}
        width={786}
        height={1704}
        loading={loading}
        className="h-auto w-full rounded-3xl md:rounded-[2.4rem]"
      />
    </div>
  );
}

export default PhoneScreen;
