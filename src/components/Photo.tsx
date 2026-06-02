import Image, { type ImageProps } from "next/image";

type PhotoProps = ImageProps & {
  wrapperClassName?: string;
};

/** Next/Image fill — yuvarlatılmış köşe için sarmalayıcı */
export function Photo({ wrapperClassName = "", className = "", ...props }: PhotoProps) {
  return (
    <div
      className={`photo-frame relative overflow-hidden rounded-2xl ${wrapperClassName}`.trim()}
    >
      <Image {...props} className={`object-cover ${className}`.trim()} />
    </div>
  );
}
