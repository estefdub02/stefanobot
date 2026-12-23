import { redirect } from "next/navigation";

/** La carta ahora es la página principal */
export default function NavidadRedirect() {
  redirect("/");
}
