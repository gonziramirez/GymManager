using System;
using System.Collections.Generic;
using Backend_SaasGimnasio.DTOs;
using Microsoft.EntityFrameworkCore;

namespace Backend_SaasGimnasio.Models;

public partial class ContextoDb : DbContext
{
    public ContextoDb()
    {
    }

    public ContextoDb(DbContextOptions<ContextoDb> options)
        : base(options)
    {
    }

    public virtual DbSet<AsistenciaCliente> AsistenciaClientes { get; set; }

    public virtual DbSet<Cliente> Clientes { get; set; }

    public virtual DbSet<DetallesClienteservicio> DetallesClienteservicios { get; set; }

    public virtual DbSet<DetallesEjercicioRutina> DetallesEjercicioRutinas { get; set; }

    public virtual DbSet<DetallesEmpleadoSucursal> DetallesEmpleadoSucursals { get; set; }

    public virtual DbSet<DetallesFactura> DetallesFacturas { get; set; }

    public virtual DbSet<DetallesHorarioServicio> DetallesHorarioServicios { get; set; }

    public virtual DbSet<DetallesProveedorProducto> DetallesProveedorProductos { get; set; }

    public virtual DbSet<DetallesServicioSucursal> DetallesServicioSucursals { get; set; }

    public virtual DbSet<Ejercicio> Ejercicios { get; set; }

    public virtual DbSet<Empleado> Empleados { get; set; }

    public virtual DbSet<Factura> Facturas { get; set; }

    public virtual DbSet<Inscripcione> Inscripciones { get; set; }

    public virtual DbSet<MovimientosStock> MovimientosStocks { get; set; }

    public virtual DbSet<Musculo> Musculos { get; set; }

    public virtual DbSet<PagosClienteMembresium> PagosClienteMembresia { get; set; }

    public virtual DbSet<Producto> Productos { get; set; }

    public virtual DbSet<Proveedore> Proveedores { get; set; }

    public virtual DbSet<Role> Roles { get; set; }

    public virtual DbSet<Rutina> Rutinas { get; set; }

    public virtual DbSet<Servicio> Servicios { get; set; }

    public virtual DbSet<Stock> Stocks { get; set; }

    public virtual DbSet<Sucursale> Sucursales { get; set; }

    public virtual DbSet<Sueldo> Sueldos { get; set; }

    public virtual DbSet<TipoSangre> TipoSangres { get; set; }

    public virtual DbSet<TiposMovimineto> TiposMoviminetos { get; set; }

    //Agregado manualmente
    public virtual DbSet<ProductoMasVendidoDTO> TopProductosMasVendidos { get; set; } = null!;
    public virtual DbSet<ResumenAsistenciaClienteDTO> ResumenAsistenciaCliente { get; set; } = null!;

    public virtual DbSet<TiposPago> TiposPagos { get; set; }

    public virtual DbSet<VwResumenServicio> VwResumenServicios { get; set; }

    public virtual DbSet<VwTop3ClientesMayorConcurrencium> VwTop3ClientesMayorConcurrencia { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
        => optionsBuilder.UseSqlServer("Data Source=localhost\\SQLEXPRESS;Initial Catalog=Gimnasio1;Integrated Security=True;Trust Server Certificate=True");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<AsistenciaCliente>(entity =>
        {
            entity.HasKey(e => e.IdAsistencia).HasName("PK__Asistenc__4E1AB894B10A2897");

            entity.Property(e => e.IdAsistencia).HasColumnName("idAsistencia");
            entity.Property(e => e.Fecha)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("fecha");
            entity.Property(e => e.IdCliente).HasColumnName("idCliente");

            entity.HasOne(d => d.IdClienteNavigation).WithMany(p => p.AsistenciaClientes)
                .HasForeignKey(d => d.IdCliente)
                .HasConstraintName("FK__Asistenci__idCli__71D1E811");
        });

        modelBuilder.Entity<Cliente>(entity =>
        {
            entity.HasKey(e => e.IdCliente).HasName("PK__Clientes__885457EE8360E40A");

            entity.Property(e => e.IdCliente).HasColumnName("idCliente");
            entity.Property(e => e.Apellido)
                .HasMaxLength(20)
                .HasColumnName("apellido");
            entity.Property(e => e.DirCalle)
                .HasMaxLength(20)
                .HasColumnName("dirCalle");
            entity.Property(e => e.DirNumero)
                .HasMaxLength(5)
                .HasColumnName("dirNumero");
            entity.Property(e => e.Dni)
                .HasMaxLength(10)
                .HasColumnName("dni");
            entity.Property(e => e.Email)
                .HasMaxLength(50)
                .HasColumnName("email");
            entity.Property(e => e.IdTipoSangre).HasColumnName("idTipoSangre");
            entity.Property(e => e.Nombre)
                .HasMaxLength(20)
                .HasColumnName("nombre");
            entity.Property(e => e.Telefono)
                .HasMaxLength(20)
                .HasColumnName("telefono");

            entity.HasOne(d => d.IdTipoSangreNavigation).WithMany(p => p.Clientes)
                .HasForeignKey(d => d.IdTipoSangre)
                .HasConstraintName("FK__Clientes__idTipo__440B1D61");
        });

        modelBuilder.Entity<DetallesClienteservicio>(entity =>
        {
            entity.HasKey(e => e.IdDetalle).HasName("PK__Detalles__49CAE2FB1982D930");

            entity.ToTable("Detalles_Clienteservicio");

            entity.Property(e => e.IdDetalle).HasColumnName("idDetalle");
            entity.Property(e => e.Fecha)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("fecha");
            entity.Property(e => e.IdCliente).HasColumnName("idCliente");
            entity.Property(e => e.IdServicio).HasColumnName("idServicio");

            entity.HasOne(d => d.IdClienteNavigation).WithMany(p => p.DetallesClienteservicios)
                .HasForeignKey(d => d.IdCliente)
                .HasConstraintName("FK__Detalles___idCli__5629CD9C");

            entity.HasOne(d => d.IdServicioNavigation).WithMany(p => p.DetallesClienteservicios)
                .HasForeignKey(d => d.IdServicio)
                .HasConstraintName("FK__Detalles___idSer__5535A963");
        });

        modelBuilder.Entity<DetallesEjercicioRutina>(entity =>
        {
            entity.HasKey(e => e.IdDetalle).HasName("PK__Detalles__49CAE2FB924BB30C");

            entity.ToTable("Detalles_EjercicioRutina");

            entity.Property(e => e.IdDetalle).HasColumnName("idDetalle");
            entity.Property(e => e.Dia)
                .HasMaxLength(15)
                .HasColumnName("dia");
            entity.Property(e => e.IdEjercicio).HasColumnName("idEjercicio");
            entity.Property(e => e.IdRutina).HasColumnName("idRutina");
            entity.Property(e => e.Repeticiones).HasColumnName("repeticiones");
            entity.Property(e => e.Rm).HasColumnName("RM");

            entity.HasOne(d => d.IdEjercicioNavigation).WithMany(p => p.DetallesEjercicioRutinas)
                .HasForeignKey(d => d.IdEjercicio)
                .HasConstraintName("FK__Detalles___idEje__160F4887");

            entity.HasOne(d => d.IdRutinaNavigation).WithMany(p => p.DetallesEjercicioRutinas)
                .HasForeignKey(d => d.IdRutina)
                .HasConstraintName("FK__Detalles___idRut__151B244E");
        });

        modelBuilder.Entity<DetallesEmpleadoSucursal>(entity =>
        {
            entity.HasKey(e => e.IdDetalle).HasName("PK__Detalles__49CAE2FBD8DA40C1");

            entity.ToTable("Detalles_EmpleadoSucursal");

            entity.Property(e => e.IdDetalle).HasColumnName("idDetalle");
            entity.Property(e => e.IdEmpleado).HasColumnName("idEmpleado");
            entity.Property(e => e.IdSucursal).HasColumnName("idSucursal");

            entity.HasOne(d => d.IdEmpleadoNavigation).WithMany(p => p.DetallesEmpleadoSucursals)
                .HasForeignKey(d => d.IdEmpleado)
                .HasConstraintName("FK__Detalles___idEmp__3E52440B");

            entity.HasOne(d => d.IdSucursalNavigation).WithMany(p => p.DetallesEmpleadoSucursals)
                .HasForeignKey(d => d.IdSucursal)
                .HasConstraintName("FK__Detalles___idSuc__3F466844");
        });

        modelBuilder.Entity<DetallesFactura>(entity =>
        {
            entity.HasKey(e => e.IdDetalle).HasName("PK__Detalles__49CAE2FB108600A2");

            entity.ToTable("Detalles_Factura");

            entity.Property(e => e.IdDetalle).HasColumnName("idDetalle");
            entity.Property(e => e.Cantidad).HasColumnName("cantidad");
            entity.Property(e => e.IdFactura).HasColumnName("idFactura");
            entity.Property(e => e.IdProducto).HasColumnName("idProducto");
            entity.Property(e => e.PrecioUnitario)
                .HasColumnType("money")
                .HasColumnName("precioUnitario");
            entity.Property(e => e.SubTotal)
                .HasColumnType("money")
                .HasColumnName("subTotal");

            entity.HasOne(d => d.IdFacturaNavigation).WithMany(p => p.DetallesFacturas)
                .HasForeignKey(d => d.IdFactura)
                .HasConstraintName("FK__Detalles___idFac__01142BA1");

            entity.HasOne(d => d.IdProductoNavigation).WithMany(p => p.DetallesFacturas)
                .HasForeignKey(d => d.IdProducto)
                .HasConstraintName("FK__Detalles___idPro__02084FDA");
        });

        modelBuilder.Entity<DetallesHorarioServicio>(entity =>
        {
            entity.HasKey(e => e.IdDetalle).HasName("PK__Detalles__49CAE2FB986F85EB");

            entity.ToTable("Detalles_HorarioServicio");

            entity.Property(e => e.IdDetalle).HasColumnName("idDetalle");
            entity.Property(e => e.Dia).HasColumnName("dia");
            entity.Property(e => e.HoraFinT).HasColumnName("horaFinT");
            entity.Property(e => e.HoraInicio).HasColumnName("horaInicio");
            entity.Property(e => e.IdServicio).HasColumnName("idServicio");

            entity.HasOne(d => d.IdServicioNavigation).WithMany(p => p.DetallesHorarioServicios)
                .HasForeignKey(d => d.IdServicio)
                .HasConstraintName("FK__Detalles___idSer__4D94879B");
        });

        modelBuilder.Entity<DetallesProveedorProducto>(entity =>
        {
            entity.HasKey(e => e.IdDetalle).HasName("PK__Detalles__49CAE2FB248009CE");

            entity.ToTable("Detalles_ProveedorProducto");

            entity.Property(e => e.IdDetalle).HasColumnName("idDetalle");
            entity.Property(e => e.FechaUltimaCompra)
                .HasColumnType("datetime")
                .HasColumnName("fechaUltimaCompra");
            entity.Property(e => e.IdProducto).HasColumnName("idProducto");
            entity.Property(e => e.IdProveedor).HasColumnName("idProveedor");
            entity.Property(e => e.PrecioCompra)
                .HasColumnType("decimal(10, 2)")
                .HasColumnName("precioCompra");

            entity.HasOne(d => d.IdProductoNavigation).WithMany(p => p.DetallesProveedorProductos)
                .HasForeignKey(d => d.IdProducto)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Detalles___idPro__60A75C0F");

            entity.HasOne(d => d.IdProveedorNavigation).WithMany(p => p.DetallesProveedorProductos)
                .HasForeignKey(d => d.IdProveedor)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Detalles___idPro__5FB337D6");
        });

        modelBuilder.Entity<DetallesServicioSucursal>(entity =>
        {
            entity.HasKey(e => e.Iddetalle).HasName("PK__Detalles__6FE8F71FC0A7B44F");

            entity.ToTable("Detalles_ServicioSucursal");

            entity.Property(e => e.Iddetalle).HasColumnName("iddetalle");
            entity.Property(e => e.IdServicio).HasColumnName("idServicio");
            entity.Property(e => e.IdSucursal).HasColumnName("idSucursal");

            entity.HasOne(d => d.IdServicioNavigation).WithMany(p => p.DetallesServicioSucursals)
                .HasForeignKey(d => d.IdServicio)
                .HasConstraintName("FK__Detalles___idSer__5070F446");

            entity.HasOne(d => d.IdSucursalNavigation).WithMany(p => p.DetallesServicioSucursals)
                .HasForeignKey(d => d.IdSucursal)
                .HasConstraintName("FK__Detalles___idSuc__5165187F");
        });

        modelBuilder.Entity<Ejercicio>(entity =>
        {
            entity.HasKey(e => e.IdEjercicio).HasName("PK__Ejercici__1FCA8EFF6E6E1354");

            entity.Property(e => e.IdEjercicio).HasColumnName("idEjercicio");
            entity.Property(e => e.Descripcion)
                .HasMaxLength(20)
                .HasColumnName("descripcion");
            entity.Property(e => e.IdMusculo).HasColumnName("idMusculo");

            entity.HasOne(d => d.IdMusculoNavigation).WithMany(p => p.Ejercicios)
                .HasForeignKey(d => d.IdMusculo)
                .HasConstraintName("FK__Ejercicio__idMus__0D7A0286");
        });

        modelBuilder.Entity<Empleado>(entity =>
        {
            entity.HasKey(e => e.IdEmpleado).HasName("PK__Empleado__5295297CBDC84AFB");

            entity.Property(e => e.IdEmpleado).HasColumnName("idEmpleado");
            entity.Property(e => e.Apellido)
                .HasMaxLength(20)
                .HasColumnName("apellido");
            entity.Property(e => e.DirCalle)
                .HasMaxLength(20)
                .HasColumnName("dirCalle");
            entity.Property(e => e.DirNumero)
                .HasMaxLength(5)
                .HasColumnName("dirNumero");
            entity.Property(e => e.Dni)
                .HasMaxLength(10)
                .HasColumnName("dni");
            entity.Property(e => e.IdRol).HasColumnName("idRol");
            entity.Property(e => e.Nombre)
                .HasMaxLength(20)
                .HasColumnName("nombre");
            entity.Property(e => e.Telefono)
                .HasMaxLength(20)
                .HasColumnName("telefono");

            entity.HasOne(d => d.IdRolNavigation).WithMany(p => p.Empleados)
                .HasForeignKey(d => d.IdRol)
                .HasConstraintName("FK__Empleados__idRol__3B75D760");
        });

        modelBuilder.Entity<Factura>(entity =>
        {
            entity.HasKey(e => e.IdFactura).HasName("PK__Facturas__3CD5687E38060801");

            entity.Property(e => e.IdFactura).HasColumnName("idFactura");
            entity.Property(e => e.Fecha)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("fecha");
            entity.Property(e => e.IdCliente).HasColumnName("idCliente");
            entity.Property(e => e.IdTipoPago).HasColumnName("idTipoPago");
            entity.Property(e => e.NumeroFactura)
                .HasMaxLength(20)
                .HasColumnName("numeroFactura");
            entity.Property(e => e.Total).HasColumnType("money");

            entity.HasOne(d => d.IdClienteNavigation).WithMany(p => p.Facturas)
                .HasForeignKey(d => d.IdCliente)
                .HasConstraintName("FK__Facturas__Total__7D439ABD");

            entity.HasOne(d => d.IdTipoPagoNavigation).WithMany(p => p.Facturas)
                .HasForeignKey(d => d.IdTipoPago)
                .HasConstraintName("FK__Facturas__idTipo__7E37BEF6");
        });

        modelBuilder.Entity<Inscripcione>(entity =>
        {
            entity.HasKey(e => e.IdInscripcion).HasName("PK__Inscripc__3D58AB69C8086BA6");

            entity.Property(e => e.IdInscripcion).HasColumnName("idInscripcion");
            entity.Property(e => e.Fecha)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("fecha");
            entity.Property(e => e.IdCliente).HasColumnName("idCliente");
            entity.Property(e => e.IdSucursal).HasColumnName("idSucursal");

            entity.HasOne(d => d.IdClienteNavigation).WithMany(p => p.Inscripciones)
                .HasForeignKey(d => d.IdCliente)
                .HasConstraintName("FK__Inscripci__idCli__47DBAE45");

            entity.HasOne(d => d.IdSucursalNavigation).WithMany(p => p.Inscripciones)
                .HasForeignKey(d => d.IdSucursal)
                .HasConstraintName("FK__Inscripci__idSuc__48CFD27E");
        });

        modelBuilder.Entity<MovimientosStock>(entity =>
        {
            entity.HasKey(e => e.IdMovimiento).HasName("PK__Movimien__6285217335E60BF3");

            entity.ToTable("MovimientosStock");

            entity.Property(e => e.IdMovimiento).HasColumnName("idMovimiento");
            entity.Property(e => e.Cantidad).HasColumnName("cantidad");
            entity.Property(e => e.FechaMovimiento)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("fechaMovimiento");
            entity.Property(e => e.IdProducto).HasColumnName("idProducto");
            entity.Property(e => e.IdSucursal).HasColumnName("idSucursal");
            entity.Property(e => e.IdtipoMovimiento).HasColumnName("idtipoMovimiento");
            entity.Property(e => e.Observaciones)
                .HasMaxLength(255)
                .HasColumnName("observaciones");
            entity.Property(e => e.Usuario)
                .HasMaxLength(100)
                .HasColumnName("usuario");

            entity.HasOne(d => d.IdProductoNavigation).WithMany(p => p.MovimientosStocks)
                .HasForeignKey(d => d.IdProducto)
                .HasConstraintName("FK__Movimient__idPro__6C190EBB");

            entity.HasOne(d => d.IdSucursalNavigation).WithMany(p => p.MovimientosStocks)
                .HasForeignKey(d => d.IdSucursal)
                .HasConstraintName("FK__Movimient__idSuc__6D0D32F4");

            entity.HasOne(d => d.IdtipoMovimientoNavigation).WithMany(p => p.MovimientosStocks)
                .HasForeignKey(d => d.IdtipoMovimiento)
                .HasConstraintName("FK__Movimient__idtip__6E01572D");
        });

        modelBuilder.Entity<Musculo>(entity =>
        {
            entity.HasKey(e => e.IdMusculo).HasName("PK__Musculos__C379C6AB6E48780D");

            entity.Property(e => e.IdMusculo).HasColumnName("idMusculo");
            entity.Property(e => e.Descripcion)
                .HasMaxLength(20)
                .HasColumnName("descripcion");
        });

        modelBuilder.Entity<PagosClienteMembresium>(entity =>
        {
            entity.HasKey(e => e.IdPago).HasName("PK__Pagos_Cl__BD2295AD7AD52FF2");

            entity.ToTable("Pagos_ClienteMembresia");

            entity.Property(e => e.IdPago).HasColumnName("idPago");
            entity.Property(e => e.Fecha)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("fecha");
            entity.Property(e => e.IdCliente).HasColumnName("idCliente");
            entity.Property(e => e.IdServicio).HasColumnName("idServicio");
            entity.Property(e => e.IdTipoPago).HasColumnName("idTipoPago");

            entity.HasOne(d => d.IdClienteNavigation).WithMany(p => p.PagosClienteMembresia)
                .HasForeignKey(d => d.IdCliente)
                .HasConstraintName("FK__Pagos_Cli__idCli__778AC167");

            entity.HasOne(d => d.IdServicioNavigation).WithMany(p => p.PagosClienteMembresia)
                .HasForeignKey(d => d.IdServicio)
                .HasConstraintName("FK__Pagos_Cli__idSer__787EE5A0");

            entity.HasOne(d => d.IdTipoPagoNavigation).WithMany(p => p.PagosClienteMembresia)
                .HasForeignKey(d => d.IdTipoPago)
                .HasConstraintName("FK__Pagos_Cli__idTip__797309D9");
        });

        modelBuilder.Entity<Producto>(entity =>
        {
            entity.HasKey(e => e.IdProducto).HasName("PK__Producto__07F4A13256DC8C88");

            entity.Property(e => e.IdProducto).HasColumnName("idProducto");
            entity.Property(e => e.Descripcion)
                .HasMaxLength(20)
                .HasColumnName("descripcion");
            entity.Property(e => e.DescripcionLarga)
                .HasMaxLength(100)
                .HasColumnName("descripcionLarga");
            entity.Property(e => e.Estado)
                .HasDefaultValue(true)
                .HasColumnName("estado");
            entity.Property(e => e.FechaAlta)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("fechaAlta");
            entity.Property(e => e.Precio)
                .HasColumnType("money")
                .HasColumnName("precio");
        });

        modelBuilder.Entity<Proveedore>(entity =>
        {
            entity.HasKey(e => e.IdProveedor).HasName("PK__Proveedo__A3FA8E6B6A68B309");

            entity.Property(e => e.IdProveedor).HasColumnName("idProveedor");
            entity.Property(e => e.Cuit)
                .HasMaxLength(20)
                .HasColumnName("cuit");
            entity.Property(e => e.Direccion)
                .HasMaxLength(150)
                .HasColumnName("direccion");
            entity.Property(e => e.Email)
                .HasMaxLength(50)
                .HasColumnName("email");
            entity.Property(e => e.FechaAlta)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("fechaAlta");
            entity.Property(e => e.RazonSocial)
                .HasMaxLength(100)
                .HasColumnName("razonSocial");
            entity.Property(e => e.Telefono)
                .HasMaxLength(20)
                .HasColumnName("telefono");
        });

        modelBuilder.Entity<Role>(entity =>
        {
            entity.HasKey(e => e.IdRol).HasName("PK__Roles__3C872F76EB9D2463");

            entity.Property(e => e.IdRol).HasColumnName("idRol");
            entity.Property(e => e.Descripcion)
                .HasMaxLength(20)
                .HasColumnName("descripcion");
        });

        modelBuilder.Entity<Rutina>(entity =>
        {
            entity.HasKey(e => e.IdRutina).HasName("PK__Rutinas__9E71C71C131E48C9");

            entity.Property(e => e.IdRutina).HasColumnName("idRutina");
            entity.Property(e => e.Fecha)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("fecha");
            entity.Property(e => e.IdCliente).HasColumnName("idCliente");
            entity.Property(e => e.IdEmpleado).HasColumnName("idEmpleado");

            entity.HasOne(d => d.IdClienteNavigation).WithMany(p => p.Rutinas)
                .HasForeignKey(d => d.IdCliente)
                .HasConstraintName("FK__Rutinas__idClien__114A936A");

            entity.HasOne(d => d.IdEmpleadoNavigation).WithMany(p => p.Rutinas)
                .HasForeignKey(d => d.IdEmpleado)
                .HasConstraintName("FK__Rutinas__idEmple__123EB7A3");
        });

        modelBuilder.Entity<Servicio>(entity =>
        {
            entity.HasKey(e => e.IdServicio).HasName("PK__Servicio__CEB9811961C2171C");

            entity.Property(e => e.IdServicio).HasColumnName("idServicio");
            entity.Property(e => e.Descripcion)
                .HasMaxLength(20)
                .HasColumnName("descripcion");
            entity.Property(e => e.Precio)
                .HasColumnType("money")
                .HasColumnName("precio");
        });

        modelBuilder.Entity<Stock>(entity =>
        {
            entity.HasKey(e => e.IdStock).HasName("PK__Stock__A4B76DE528ACA53F");

            entity.ToTable("Stock");

            entity.Property(e => e.IdStock).HasColumnName("idStock");
            entity.Property(e => e.Cantidad).HasColumnName("cantidad");
            entity.Property(e => e.FechaActualizacion)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("fechaActualizacion");
            entity.Property(e => e.IdProducto).HasColumnName("idProducto");
            entity.Property(e => e.IdSucursal).HasColumnName("idSucursal");

            entity.HasOne(d => d.IdProductoNavigation).WithMany(p => p.Stocks)
                .HasForeignKey(d => d.IdProducto)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Stock__idProduct__656C112C");

            entity.HasOne(d => d.IdSucursalNavigation).WithMany(p => p.Stocks)
                .HasForeignKey(d => d.IdSucursal)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Stock__idSucursa__66603565");
        });

        modelBuilder.Entity<Sucursale>(entity =>
        {
            entity.HasKey(e => e.IdSucursal).HasName("PK__Sucursal__F707694C59DAF13E");

            entity.Property(e => e.IdSucursal).HasColumnName("idSucursal");
            entity.Property(e => e.DirCalle)
                .HasMaxLength(20)
                .HasColumnName("dirCalle");
            entity.Property(e => e.DirNumero)
                .HasMaxLength(5)
                .HasColumnName("dirNumero");
        });

        modelBuilder.Entity<Sueldo>(entity =>
        {
            entity.HasKey(e => e.IdSueldo).HasName("PK__Sueldos__4F2348D1E2DE9D25");

            entity.Property(e => e.IdSueldo).HasColumnName("idSueldo");
            entity.Property(e => e.FechaInicio)
                .HasColumnType("datetime")
                .HasColumnName("fechaInicio");
            entity.Property(e => e.IdEmpleado).HasColumnName("idEmpleado");
            entity.Property(e => e.Monto)
                .HasColumnType("money")
                .HasColumnName("monto");

            entity.HasOne(d => d.IdEmpleadoNavigation).WithMany(p => p.Sueldos)
                .HasForeignKey(d => d.IdEmpleado)
                .HasConstraintName("FK__Sueldos__idEmple__3C34F16F");
        });

        modelBuilder.Entity<TipoSangre>(entity =>
        {
            entity.HasKey(e => e.IdTipoSangre).HasName("PK__TipoSang__38C19D829059A704");

            entity.ToTable("TipoSangre");

            entity.Property(e => e.IdTipoSangre).HasColumnName("idTipoSangre");
            entity.Property(e => e.Descripcion)
                .HasMaxLength(5)
                .HasColumnName("descripcion");
        });

        modelBuilder.Entity<TiposMovimineto>(entity =>
        {
            entity.HasKey(e => e.IdtipoMovimiento).HasName("PK__TiposMov__9E18EB2211C5A079");

            entity.ToTable("TiposMovimineto");

            entity.Property(e => e.IdtipoMovimiento).HasColumnName("idtipoMovimiento");
            entity.Property(e => e.Descripcion)
                .HasMaxLength(20)
                .HasColumnName("descripcion");
        });

        modelBuilder.Entity<TiposPago>(entity =>
        {
            entity.HasKey(e => e.IdTipoPago).HasName("PK__TiposPag__AC5BA85B85C2AD55");

            entity.ToTable("TiposPago");

            entity.Property(e => e.IdTipoPago).HasColumnName("idTipoPago");
            entity.Property(e => e.Descripcion)
                .HasMaxLength(20)
                .HasColumnName("descripcion");
        });
        // 🔹 Registrar como Keyless
        modelBuilder.Entity<ResumenAsistenciaClienteDTO>().HasNoKey().ToView(null);
        modelBuilder.Entity<ProductoMasVendidoDTO>().HasNoKey();

        modelBuilder.Entity<VwResumenServicio>(entity =>
        {
            entity
                .HasNoKey()
                .ToView("vw_ResumenServicios");

            entity.Property(e => e.IdServicio).HasColumnName("idServicio");
            entity.Property(e => e.MediaAsistenciasDiaria).HasColumnType("decimal(10, 2)");
            entity.Property(e => e.Servicio).HasMaxLength(20);
        });

        modelBuilder.Entity<VwTop3ClientesMayorConcurrencium>(entity =>
        {
            entity
                .HasNoKey()
                .ToView("vw_Top3_ClientesMayorConcurrencia");

            entity.Property(e => e.Cliente).HasMaxLength(41);
            entity.Property(e => e.IdCliente).HasColumnName("idCliente");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
