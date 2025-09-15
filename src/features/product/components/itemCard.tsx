import { Button, Empty, Skeleton } from "antd";
import { memo, type FC } from "react";

interface IProduct {
  id: number;
  title: string;
  price: number;
  stock: number;
  category: {
    name: string;
  };
  user: {
    fname: string;
  };
  images: string[];
}

interface ItemCardProps {
  products: IProduct[];
  isLoading: boolean;
  handleDelete: (product: IProduct) => void;
  handleUpdate: (product: IProduct) => void;
}

const ItemCard: FC<ItemCardProps> = ({
  products,
  isLoading,
  handleDelete,
  handleUpdate,
}) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-4 gap-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton.Input key={i} active block style={{ height: 250 }} />
        ))}
      </div>
    );
  }

  if (!products.length) {
    return <Empty description="No products found" />;
  }

  return (
    <div className="grid grid-cols-4 gap-5">
      {products.map((item) => (
        <div key={item.id} className="bg-neutral-100 rounded-2xl shadow">
          <div className="w-full h-[250px] overflow-hidden rounded-t-2xl bg-gray-200 grid place-items-center">
            {item.images?.length ? (
              <img
                className="block w-full h-full object-contain"
                src={`https://api.errorchi.uz/product/image/${item.images[0]}`}
                alt={item.title}
              />
            ) : (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
            )}
          </div>

          <div className="px-3 py-2">
            <p className="text-lg font-semibold">{item.title}</p>
            <div className="flex items-center justify-between">
              <b>{item.price} USD</b>
              <span>Stock: {item.stock}</span>
            </div>
            <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
              <b>{item.category.name}</b>
              <b>{item.user.fname}</b>
            </div>
            <div className="flex items-center justify-end gap-3">
              <Button type="primary" onClick={() => handleUpdate(item)}>
                Update
              </Button>
              <Button danger onClick={() => handleDelete(item)}>
                Delete
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default memo(ItemCard);
