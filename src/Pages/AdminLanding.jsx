import FormData from "../Components/Admin/FormData";
import DataTable from "../Components/Admin/DataTable";

function AdminLanding({ products, onAdd, onDelete }) {
  return (
    <div className="p-8 space-y-8">
      <FormData onAdd={onAdd} />
      <DataTable products={products} onDelete={onDelete} />
    </div>
  );
}

export default AdminLanding;
