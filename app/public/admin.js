const url = "http://localhost:4000/api/articles/";
const contenedor = document.querySelector("tbody");
let resultados = "";

const modalArticulo = new bootstrap.Modal(
  document.getElementById("modalArticulo"),
);
const formArticulo = document.querySelector("form");
const descripcion = document.getElementById("descripcion");
const precio = document.getElementById("precio");
const stock = document.getElementById("stock");
var opcion = "";

btnCrear.addEventListener("click", () => {
  descripcion.value = "";
  precio.value = "";
  stock.value = "";
  modalArticulo.show();
  opcion = "crear";
});

const mostrar = (articulos) => {
  articulos.forEach((articulo) => {
    resultados += `<tr>
                            <td>${articulo.id}</td>
                            <td>${articulo.descripcion}</td>
                            <td>${articulo.precio}</td>
                            <td>${articulo.stock}</td>
                            <td class="text-center"><a class="btnEditar btn btn-primary">Editar</a><a class="btnBorrar btn btn-danger">Borrar</a></td>
                       </tr>
                    `;
  });
  contenedor.innerHTML = resultados;
};

fetch(url)
  .then((response) => response.json())
  .then((data) => mostrar(data.data))
  .catch((error) => console.log(error));

const on = (element, event, selector, handler) => {
  //console.log(element)
  //console.log(event)
  //console.log(selector)
  //console.log(handler)
  element.addEventListener(event, (e) => {
    if (e.target.closest(selector)) {
      handler(e);
    }
  });
};

on(document, "click", ".btnBorrar", (e) => {
  const fila = e.target.parentNode.parentNode;
  const id = fila.firstElementChild.innerHTML;
  alertify.confirm(
    "This is a confirm dialog.",
    function () {
      fetch(url + id, {
        method: "DELETE",
      })
        .then((res) => res.json())
        .then(() => location.reload());
      //alertify.success('Ok')
    },
    function () {
      alertify.error("Cancel");
    },
  );
});

let idForm = 0;
on(document, "click", ".btnEditar", (e) => {
  const fila = e.target.parentNode.parentNode;
  idForm = fila.children[0].innerHTML;
  const descripcionForm = fila.children[1].innerHTML;
  const precioForm = fila.children[2].innerHTML;
  const stockForm = fila.children[3].innerHTML;
  descripcion.value = descripcionForm;
  precio.value = precioForm;
  stock.value = stockForm;
  opcion = "editar";
  modalArticulo.show();
});

formArticulo.addEventListener("submit", (e) => {
  e.preventDefault();
  if (opcion == "crear") {
    //console.log('OPCION CREAR')
    fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        descripcion: descripcion.value,
        precio: precio.value,
        stock: stock.value,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        const nuevoArticulo = [];
        nuevoArticulo.push(data.data);
        mostrar(nuevoArticulo);
      });
  }
  if (opcion == "editar") {
    //console.log('OPCION EDITAR')
    fetch(url + idForm, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        descripcion: descripcion.value,
        precio: precio.value,
        stock: stock.value,
      }),
    })
      .then((response) => response.json())
      .then((response) => location.reload());
  }
  modalArticulo.hide();
});

document.getElementsByTagName("button")[1].addEventListener("click", () => {
  document.cookie = "jwt=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;";
  document.location.href = "/";
});
