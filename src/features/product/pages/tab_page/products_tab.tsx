import { memo } from "react";
import { Button } from "antd";
import ItemCard from "../../components/itemCard";
import { useProducts } from "../../service/useProduct";

const ProductsTable = () => {
  const { getProduct } = useProducts();
  const { data, isLoading } = getProduct({ limit: 100 });

  const handleDelete = (product: any) => {
    alert("Delete product: " + product.title);
  };

  const handleUpdate = (product: any) => {
    alert("Update product: " + product.title);
  };

  return (
    <section className="p-3">
      <div className="flex justify-end my-2">
        <Button type="primary" onClick={() => alert("Add product")}>
          Add Product
        </Button>
      </div>

      <ItemCard
        products={data?.allProducts || []}
        isLoading={isLoading}
        handleDelete={handleDelete}
        handleUpdate={handleUpdate}
      />
    </section>
  );
};

export default memo(ProductsTable); 
