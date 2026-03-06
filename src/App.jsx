import React, { Component } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Table, Button, Container, FormGroup, Modal, ModalHeader, ModalBody, ModalFooter } from "reactstrap";

const dataInicial = [
{ id: 1, usuario: "admin", email: "[admin@mail.com](mailto:admin@mail.com)", password: "1234" },
{ id: 2, usuario: "juan", email: "[juan@mail.com](mailto:juan@mail.com)", password: "1234" }
];

class App extends Component {

state = {
data: dataInicial,
modalInsertar: false,
modalActualizar: false,
form: {
id: "",
usuario: "",
email: "",
password: ""
}
};

mostrarModalInsertar = () => {
this.setState({
modalInsertar: true,
form: { id: "", usuario: "", email: "", password: "" }
});
};

cerrarModalInsertar = () => {
this.setState({ modalInsertar: false });
};

mostrarModalActualizar = (dato) => {
this.setState({
form: dato,
modalActualizar: true
});
};

cerrarModalActualizar = () => {
this.setState({ modalActualizar: false });
};

handleChange = (e) => {
this.setState({
form: {
...this.state.form,
[e.target.name]: e.target.value
}
});
};

insertar = () => {
let nuevo = { ...this.state.form };
nuevo.id = this.state.data.length + 1;

```
let lista = this.state.data;
lista.push(nuevo);

this.setState({
  data: lista,
  modalInsertar: false
});
```

};

editar = (dato) => {
let lista = this.state.data;

```
lista.map(registro => {
  if (dato.id === registro.id) {
    registro.usuario = dato.usuario;
    registro.email = dato.email;
    registro.password = dato.password;
  }
});

this.setState({
  data: lista,
  modalActualizar: false
});
```

};

eliminar = (dato) => {
let opcion = window.confirm("¿Deseas eliminar este usuario?");
if (opcion) {
let lista = this.state.data.filter(reg => reg.id !== dato.id);
this.setState({ data: lista });
}
};

render() {
return ( <Container>

```
    <h2>CRUD Usuarios (Login)</h2>

    <Button color="success" onClick={this.mostrarModalInsertar}>
      Crear Usuario
    </Button>

    <br /><br />

    <Table bordered>
      <thead>
        <tr>
          <th>ID</th>
          <th>Usuario</th>
          <th>Email</th>
          <th>Password</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        {this.state.data.map((dato) => (
          <tr key={dato.id}>
            <td>{dato.id}</td>
            <td>{dato.usuario}</td>
            <td>{dato.email}</td>
            <td>{dato.password}</td>
            <td>
              <Button color="primary" onClick={() => this.mostrarModalActualizar(dato)}>
                Editar
              </Button>{" "}
              <Button color="danger" onClick={() => this.eliminar(dato)}>
                Eliminar
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>

    {/* MODAL INSERTAR */}

    <Modal isOpen={this.state.modalInsertar}>
      <ModalHeader>
        <div><h3>Insertar Usuario</h3></div>
      </ModalHeader>

      <ModalBody>

        <FormGroup>
          <label>Usuario:</label>
          <input
            className="form-control"
            name="usuario"
            type="text"
            onChange={this.handleChange}
          />
        </FormGroup>

        <FormGroup>
          <label>Email:</label>
          <input
            className="form-control"
            name="email"
            type="text"
            onChange={this.handleChange}
          />
        </FormGroup>

        <FormGroup>
          <label>Password:</label>
          <input
            className="form-control"
            name="password"
            type="password"
            onChange={this.handleChange}
          />
        </FormGroup>

      </ModalBody>

      <ModalFooter>
        <Button color="primary" onClick={this.insertar}>
          Insertar
        </Button>

        <Button color="danger" onClick={this.cerrarModalInsertar}>
          Cancelar
        </Button>
      </ModalFooter>
    </Modal>


    {/* MODAL EDITAR */}

    <Modal isOpen={this.state.modalActualizar}>
      <ModalHeader>
        <div><h3>Editar Usuario</h3></div>
      </ModalHeader>

      <ModalBody>

        <FormGroup>
          <label>ID:</label>
          <input
            className="form-control"
            readOnly
            type="text"
            value={this.state.form.id}
          />
        </FormGroup>

        <FormGroup>
          <label>Usuario:</label>
          <input
            className="form-control"
            name="usuario"
            type="text"
            onChange={this.handleChange}
            value={this.state.form.usuario}
          />
        </FormGroup>

        <FormGroup>
          <label>Email:</label>
          <input
            className="form-control"
            name="email"
            type="text"
            onChange={this.handleChange}
            value={this.state.form.email}
          />
        </FormGroup>

        <FormGroup>
          <label>Password:</label>
          <input
            className="form-control"
            name="password"
            type="password"
            onChange={this.handleChange}
            value={this.state.form.password}
          />
        </FormGroup>

      </ModalBody>

      <ModalFooter>
        <Button color="primary" onClick={() => this.editar(this.state.form)}>
          Editar
        </Button>

        <Button color="danger" onClick={this.cerrarModalActualizar}>
          Cancelar
        </Button>
      </ModalFooter>

    </Modal>

  </Container>
);

}
}

export default App;
