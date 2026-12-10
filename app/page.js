import { sql, ensureTable } from "@/lib/db";
import { addProduct } from "./actions";

export const dynamic = "force-dynamic";

// GANTI dengan data kamu sendiri
const NAMA = "Haekal Nur Fa'iz";
const NIM = "241011700285";
const KELAS = "05SIFM001";

const rupiah = (n) => "Rp" + Number(n).toLocaleString("id-ID");

export default async function Home() {
  let products = [];
  let error = null;
  try {
    await ensureTable();
    products = await sql`select id, name, price, description from products order by id desc`;
  } catch (e) {
    error = "Database belum terhubung. Periksa environment variable POSTGRES_URL di Vercel.";
  }

  return (
    <main className="wrap">
      <header className="head">
        <h1>Wedangnya</h1>
        <p>Wedang hangat dan jajanan tradisional yang sehat nan bermanfaat.</p>
      </header>

      <div className="grid">
        <section className="panel">
          <h2>Tambah produk</h2>
          <p className="muted">Data disimpan ke database Postgres.</p>
          <form action={addProduct}>
            <label htmlFor="name">Nama produk</label>
            <input id="name" name="name" placeholder="Contoh: Wedang Uwuh" maxLength={80} required />

            <label htmlFor="price">Harga (Rp)</label>
            <input id="price" name="price" type="number" min="0" step="500" placeholder="12000" required />

            <label htmlFor="description">Deskripsi</label>
            <textarea id="description" name="description" rows={3} maxLength={200} placeholder="Keterangan singkat produk" />

            <button type="submit">Simpan produk</button>
          </form>
        </section>

        <section>
          <div className="list-head">
            <h2>Daftar produk</h2>
            <span className="muted">{products.length} produk</span>
          </div>
          {error && <p className="error" role="alert">{error}</p>}
          {!error && products.length === 0 && (
            <p className="empty">Belum ada produk. Isi formulir di samping untuk menambahkan wedang pertama.</p>
          )}
          <ul className="list">
            {products.map((p) => (
              <li key={p.id}>
                <div>
                  <strong>{p.name}</strong>
                  {p.description && <span className="muted">{p.description}</span>}
                </div>
                <b className="price">{rupiah(p.price)}</b>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <footer className="foot">
        <span>Dibuat oleh {NAMA}, NIM {NIM}, Kelas {KELAS}</span>
        <span>Tugas Cloud Computing, di-deploy di Vercel</span>
      </footer>
    </main>
  );
}
