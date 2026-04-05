import type { ChangeEvent } from "react";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchBar({ value, onChange }: Props) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div style={{ margin: "10px 0" }}>
      <input
        type="text"
        placeholder="Cari produk..."
        value={value}
        onChange={handleChange}
        style={{
          padding: "8px",
          width: "200px",
          border: "1px solid #ccc",
          borderRadius: "5px",
        }}
      />
    </div>
  );
}