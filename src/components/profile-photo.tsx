export function ProfilePhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="w-40 sm:w-48 md:w-60 aspect-square shrink-0 mx-auto sm:mx-0">
      <img src={src} alt={alt} className="w-full h-full object-contain" />
    </div>
  );
}
