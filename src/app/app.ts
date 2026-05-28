import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PerrosService } from './perros'; 
import { Perro } from './perro.interface';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  private perrosService = inject(PerrosService);
  private cdr = inject(ChangeDetectorRef); 

  vistaActiva = 'perros'; 
  listaPerros: Perro[] = [];
  listaUsuarios: any[] = []; 
  
  editando = false; 
  perroActual: Perro = { name: '', breed: '', age: 0, size: 'Mediano', allergy: 'Ninguna', ownerId: '' };

  usuarioEditandoId: string | null = null;
  usuarioOriginal: any = null; 
  usuarioEditandoDatos = { email: '', phone: '' };

  ngOnInit() {
    this.perrosService.getPerros().subscribe({
      next: (data: Perro[]) => { 
        this.listaPerros = data; 
        this.cdr.detectChanges(); 
      },
      error: (err: any) => console.error("Error al cargar perros: ", err)
    });

    this.perrosService.getUsuarios().subscribe({
      next: (data: any[]) => { 
        this.listaUsuarios = data; 
        this.cdr.detectChanges(); 
      },
      error: (err: any) => console.error("Error al cargar usuarios: ", err)
    });
  }

  guardarPerro() {
    if (!this.perroActual.name || !this.perroActual.breed || !this.perroActual.ownerId) {
      alert('Por favor complete los campos obligatorios (Nombre, Raza y ID del Dueño).');
      return;
    }

    if (this.editando && this.perroActual.id) {
      this.perrosService.updatePerro(this.perroActual.id, this.perroActual)
        .then(() => {
          this.cancelarEdicion();
          this.cdr.detectChanges();
        })
        .catch((err: any) => alert('Error al actualizar mascota: ' + err));
    } else {
      this.perrosService.addPerro(this.perroActual)
        .then(() => {
          this.limpiarFormulario();
          this.cdr.detectChanges(); 
        })
        .catch((err: any) => alert('Error al guardar mascota: ' + err));
    }
  }

  seleccionarPerro(perro: Perro) {
    this.editando = true; 
    this.perroActual = { ...perro }; 
    this.cdr.detectChanges(); 
  }

  eliminarPerro(id: string) {
    if (confirm('¿Desea dar de baja este registro de mascota?')) {
      this.perrosService.deletePerro(id)
        .then(() => {
          this.cdr.detectChanges(); 
        })
        .catch((err: any) => alert('Error al eliminar: ' + err));
    }
  }

  cancelarEdicion() {
    this.editando = false;
    this.limpiarFormulario();
    this.cdr.detectChanges();
  }

  limpiarFormulario() {
    this.perroActual = { name: '', breed: '', age: 0, size: 'Mediano', allergy: 'Ninguna', ownerId: '' };
  }


  seleccionarUsuarioParaEditar(usuario: any) {
    this.usuarioEditandoId = usuario.id;
    this.usuarioOriginal = { ...usuario }; 
    this.usuarioEditandoDatos = {
      email: usuario.email || usuario.correo || '',
      phone: usuario.phone || usuario.telefono || ''
    };
    this.cdr.detectChanges(); 
  }

  cancelarEdicionUsuario() {
    this.usuarioEditandoId = null;
    this.usuarioOriginal = null;
    this.usuarioEditandoDatos = { email: '', phone: '' };
    this.cdr.detectChanges();
  }

  eliminarUsuario(id: string) {
    if (confirm('⚠️ ¿Desea eliminar este usuario por completo?')) {
      this.perrosService.deleteUsuario(id)
        .then(() => {
          this.cdr.detectChanges(); 
        })
        .catch((err: any) => alert('Error al eliminar usuario: ' + err));
    }
  }

  guardarUsuario(id: string) {
    const updateData: any = {};
    const correoOriginal = this.usuarioOriginal.email || this.usuarioOriginal.correo || '';
    const telefonoOriginal = this.usuarioOriginal.phone || this.usuarioOriginal.telefono || '';

    if (this.usuarioEditandoDatos.email !== correoOriginal) {
      if (!this.usuarioEditandoDatos.email.trim()) {
        alert('El correo electrónico no puede quedar vacío.');
        return;
      }
      if (this.usuarioOriginal.email !== undefined) updateData.email = this.usuarioEditandoDatos.email;
      if (this.usuarioOriginal.correo !== undefined) updateData.correo = this.usuarioEditandoDatos.email;
    }

    if (this.usuarioEditandoDatos.phone !== telefonoOriginal) {
      if (this.usuarioOriginal.phone !== undefined) updateData.phone = this.usuarioEditandoDatos.phone;
      if (this.usuarioOriginal.telefono !== undefined) updateData.telefono = this.usuarioEditandoDatos.phone;
    }

    if (Object.keys(updateData).length === 0) {
      this.cancelarEdicionUsuario();
      return;
    }

    this.perrosService.updateUsuario(id, updateData)
      .then(() => {
        const index = this.listaUsuarios.findIndex(usuario => usuario.id === id);
        if (index !== -1) {
          this.listaUsuarios[index] = { 
            ...this.listaUsuarios[index], 
            ...updateData 
          };
        }
        this.cancelarEdicionUsuario();
        this.cdr.detectChanges(); 
      })
      .catch((err: any) => alert('Error al actualizar el usuario: ' + err));
  }
}