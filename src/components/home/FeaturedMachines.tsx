import React from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

export const FeaturedMachines: React.FC = () => {
  const featured = products.filter((p) => p.highlighted).slice(0, 6);

  return (
    <section className="sec tight">
      <div className="container">
        <div className="sec-hd">
          <div className="rv in">
            <span className="eyebrow">Our Machinery</span>
            <h2>
              Precision manufactured & supplied.{" "}
              <em>Commissioned for your estate.</em>
            </h2>
          </div>
          <div className="rv in">
            <p className="lede" style={{ marginBottom: "18px" }}>
              Six of our most-specified machines for complete CTC, Green Tea, and Orthodox processing lines, manufactured, supplied and commissioned by our team.
            </p>
            <Link className="btn btn-line" href="/products">
              <span>View all 17 machines</span>
              <svg
                className="btn-arr"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h13M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="cards rvg in">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
