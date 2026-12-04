import { useLiquidButton } from '../hooks/useLiquidButton';

export default function MachinesCta() {
  const btnHandlers = useLiquidButton();

  return (
    <section id="machines-cta">
      <div className="wrap">
        <p className="lead rv">
          Everything for making bricks and blocks, from mixing the material to carrying the finished
          product.
        </p>
        <a className="btn big rv" href="#machines" {...btnHandlers}>
          Our machines <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>
  );
}
