/**
 * My name, most of its column's width; the container it is measured against is
 * around the whole column. Its sides are set to the ink of the first and last
 * letters, for the text below to line up with.
 */
export default function Hero() {
  return (
    <h1
      style={{ animationDelay: "0.2s" }}
      className="hero-rise -mt-[0.09em] -ml-[0.022em] w-fit max-lg:mx-auto pr-[0.016em] pb-[0.1em] font-instrumentserif text-[length:min(40cqi,14rem)] leading-[0.92] font-medium tracking-[-0.02em] whitespace-nowrap text-black lg:text-[length:min(39cqi,22svh)]"
    >
      agastya
    </h1>
  );
}
