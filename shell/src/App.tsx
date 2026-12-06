import React, { Suspense, useEffect, useRef, useState } from "react";

const Products = React.lazy(() => import("products/Component"));
const Cart = React.lazy(() => import("cart/Component"));
const Profile = React.lazy(() => import("profile/Component"));

type VueRemoteName = "dashboard" | "reports";

function VueRemote({ name }: { name: VueRemoteName }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let dispose: (() => void) | undefined;
    let active = true;

    const load =
      name === "dashboard"
        ? import("dashboard/mount")
        : import("reports/mount");

    load
      .then((remote) => {
        // console.log(`[${name}] Remote module:`, remote);
        // console.log(`[${name}] Export keys:`, Object.keys(remote));
        // console.log(`[${name}] Default export:`, remote.default);

        const module = remote as any;

        const mountFn = module.mount ?? module.default?.mount ?? module.default;

        if (typeof mountFn !== "function") {
          throw new Error(
            `${name}: mount is not a function. Check remote exports.`,
          );
        }

        if (active && host.current) {
          const instance = mountFn(host.current);
          dispose = instance?.unmount;
        }
      })
      .catch((error) => {
        console.error(`Unable to load ${name} remote`, error);
      });

    return () => {
      active = false;
      dispose?.();
    };
  }, [name]);

  return <div ref={host} />;
}

const pages = ["products", "cart", "profile", "dashboard", "reports"] as const;

type Page = (typeof pages)[number];

export default function App() {
  const [page, setPage] = useState<Page>("products");
  return (
    <main className="layout">
      <header>
        <div>
          <p className="eyebrow">MICRO FRONTEND PLATFORM</p>
          <h1>One shell. Multiple apps.</h1>
          <p className="sub">React host · React and Vue remotes</p>
        </div>
      </header>
      <nav>
        {pages.map((item) => (
          <button
            key={item}
            className={page === item ? "active" : ""}
            onClick={() => setPage(item)}
          >
            {item}
          </button>
        ))}
      </nav>
      <section className="content">
        <div className="contentTop">
          <span>ACTIVE REMOTE</span>
          <strong>{page}</strong>
        </div>
        <Suspense fallback={<p>Loading remote…</p>}>
          {page === "products" && <Products />}
          {page === "cart" && <Cart />}
          {page === "profile" && <Profile />}
          {(page === "dashboard" || page === "reports") && (
            <VueRemote name={page} />
          )}
        </Suspense>
      </section>
      <footer>Each remote is built and served independently.</footer>
    </main>
  );
}
