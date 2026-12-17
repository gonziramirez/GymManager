using Backend_SaasGimnasio.Models;
using Backend_SaasGimnasio.Repository.Implementations.Clientes;
using Backend_SaasGimnasio.Repository.Interfaces.Clientes;
using Backend_SaasGimnasio.Services.Implementations.Clientes;
using Backend_SaasGimnasio.Services.Interfaces.Clientes;
using Microsoft.EntityFrameworkCore;
using Backend_SaasGimnasio.Repository.Interfaces.Sistema;
using Backend_SaasGimnasio.Repository.Implementations.Sistema;
using Backend_SaasGimnasio.Services.Interfaces.Sistema;
using Backend_SaasGimnasio.Services.Implementations.Sistema;
using Backend_SaasGimnasio.Repository.Interfaces.Productos;
using Backend_SaasGimnasio.Repository.Implementations.Productos;
using Backend_SaasGimnasio.Services.Interfaces.Productos;
using Backend_SaasGimnasio.Services.Implementations.Productos;
using Backend_SaasGimnasio.Repository.Interfaces.Servicios;
using Backend_SaasGimnasio.Services.Interfaces.Servicios;
using Backend_SaasGimnasio.Services.Implementations.Servicios;
using Backend_SaasGimnasio.Repository.Implementations.Servicios;
using Backend_SaasGimnasio.Repository.Interfaces.Empleados;
using Backend_SaasGimnasio.Repository.Implementations.Empleados;
using Backend_SaasGimnasio.Services.Interfaces.Empleados;
using Backend_SaasGimnasio.Services.Implementations.Empleados;


var builder = WebApplication.CreateBuilder(args);


builder.Services.AddDbContext<ContextoDb>(o => o.UseSqlServer(builder.Configuration.GetConnectionString("Conexion")));

builder.Services.AddScoped<IClienteRepository, ClienteRepository>();
builder.Services.AddScoped<IClienteService, ClienteService>();

builder.Services.AddScoped<IProductoRepository, ProductoRepository>();
builder.Services.AddScoped<IProductoService, ProductoService>();

builder.Services.AddScoped<ISistemaRepository, SistemaRepository>();
builder.Services.AddScoped<ISistemaService, SistemaService>();

builder.Services.AddScoped<IServicioRepository, ServicioRepository>();
builder.Services.AddScoped<IServicioService, ServicioService>();

builder.Services.AddScoped<IEmpleadoRepository, EmpleadoRepository>();
builder.Services.AddScoped<IEmpleadoService, EmpleadoService>();


//builder.Services.AddScoped<IProductoRepository, IProductoRepository>();
//builder.Services.AddScoped<IProductoService, ProductoService>();


/* Para conectar con el FRONT */
var MyAllowSpecificOrigins = "_myAllowSpecificOrigins";

builder.Services.AddCors(options =>
{
    options.AddPolicy(name: MyAllowSpecificOrigins,
                      policy =>
                      {
                          policy.WithOrigins("http://localhost:3000")
                                .AllowAnyHeader()
                                .AllowAnyMethod();
                      });
});

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

/* Para conectar con el FRONT */
app.UseCors(MyAllowSpecificOrigins);

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
