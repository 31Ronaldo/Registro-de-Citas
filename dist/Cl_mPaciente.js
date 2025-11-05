export default class Cl_mPaciente {
    constructor({ nombre, cedula, especialidad, pagoRealizado, }) {
        this._nombre = "";
        this._cedula = "";
        this._especialidad = "";
        this._pagoRealizado = "";
        this.nombre = nombre;
        this.cedula = cedula;
        this.especialidad = especialidad;
        this.pagoRealizado = pagoRealizado;
    }
    set nombre(nombre) {
        this._nombre = nombre.trim().toUpperCase();
    }
    get nombre() {
        return this._nombre;
    }
    set cedula(cedula) {
        this._cedula = cedula.trim().toUpperCase();
    }
    get cedula() {
        return this._cedula;
    }
    set especialidad(especialidad) {
        this._especialidad = especialidad.trim().toUpperCase();
    }
    get especialidad() {
        return this._especialidad;
    }
    set pagoRealizado(pagoRealizado) {
        this._pagoRealizado = pagoRealizado.trim().toUpperCase();
    }
    get pagoRealizado() {
        return this._pagoRealizado;
    }
    error() {
        //Validar Nombre
        if (this._nombre.length === 0)
            return "El nombre no puede estar vacío.";
        //Validar Cedula
        if (this._cedula.length === 0)
            return "La cedula no puede estar vacío.";
        //Validar Especialidad
        if (this._especialidad.length === 0)
            return "La especialidad no puede estar vacío.";
        //Validar Pago Realizado
        if (this._pagoRealizado.length === 0)
            return "El pago realizado no puede estar vacío.";
        return false;
    }
    toJOSON() {
        return {
            nombre: this._nombre,
            cedula: this._cedula,
            especialidad: this._especialidad,
            pagoRealizado: this._pagoRealizado,
        };
    }
}
