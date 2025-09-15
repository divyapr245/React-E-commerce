import React from 'react';
import { Carousel } from 'primereact/carousel';
import '../css/home_page_carousel.css'

export default function HomePageCarousel({ data }) {
  const carousel_data = data.flatMap((item) =>
    item.subcategories?.filter((subcategory) => subcategory.is_featured === true) || []
  );

  const productTemplate = (product) => (
    <div className="border-1 surface-border border-round m-2 text-center py-5 px-3">
      <div className="mb-3">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-2 shadow-2"
          style={{ width: "auto", height: "auto", objectFit: "cover" }}
        />
      </div>
      <h4 className="mb-1">{product.name}</h4>
    </div>
  );

  return (
    <div className="card">
      <Carousel
        value={carousel_data}
        numVisible={4}
        numScroll={1}
        className="custom-carousel"
        circular
        autoplayInterval={3000}
        itemTemplate={productTemplate}
      />
    </div>
  );
}
