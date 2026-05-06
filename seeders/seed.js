require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, Usuario, TipoMedic, Especialidad, Laboratorio, Medicamento } = require('../models');

const seed = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión establecida.');

    // Sincronizar tablas
    await sequelize.sync({ force: true });
    console.log('✅ Tablas creadas (force: true).');

    // ===== USUARIOS =====
    const salt = await bcrypt.genSalt(10);
    const usuarios = await Usuario.bulkCreate([
      {
        nombre: 'Administrador',
        email: 'admin@farmacia.com',
        password: await bcrypt.hash('admin123', salt),
        rol: 'ADMIN'
      },
      {
        nombre: 'Juan Vendedor',
        email: 'vendedor@farmacia.com',
        password: await bcrypt.hash('vendedor123', salt),
        rol: 'VENDEDOR'
      },
      {
        nombre: 'María Almacén',
        email: 'almacen@farmacia.com',
        password: await bcrypt.hash('almacen123', salt),
        rol: 'ALMACEN'
      }
    ]);
    console.log(`✅ ${usuarios.length} usuarios creados.`);

    // ===== TIPOS DE MEDICAMENTO =====
    const tipos = await TipoMedic.bulkCreate([
      { descripcion: 'Analgésico' },
      { descripcion: 'Antibiótico' },
      { descripcion: 'Antiinflamatorio' },
      { descripcion: 'Vitamina' }
    ]);
    console.log(`✅ ${tipos.length} tipos de medicamento creados.`);

    // ===== ESPECIALIDADES =====
    const especialidades = await Especialidad.bulkCreate([
      { descripcionEsp: 'Medicina General' },
      { descripcionEsp: 'Pediatría' },
      { descripcionEsp: 'Cardiología' },
      { descripcionEsp: 'Dermatología' }
    ]);
    console.log(`✅ ${especialidades.length} especialidades creadas.`);

    // ===== LABORATORIOS =====
    const laboratorios = await Laboratorio.bulkCreate([
      {
        razonSocial: 'Laboratorios Bagó',
        direccion: 'Av. Industrial 2450, Lima',
        telefono: '01-555-1234',
        email: 'ventas@bago.com',
        contacto: 'Carlos Méndez'
      },
      {
        razonSocial: 'Farmacéutica Medifarma',
        direccion: 'Jr. Ecuador 1074, Lima',
        telefono: '01-555-5678',
        email: 'contacto@medifarma.com',
        contacto: 'Ana Torres'
      }
    ]);
    console.log(`✅ ${laboratorios.length} laboratorios creados.`);

    // ===== MEDICAMENTOS =====
    const medicamentos = await Medicamento.bulkCreate([
      {
        descripcionMed: 'Paracetamol 500mg',
        fechaFabricacion: '2024-01-01',
        fechaVencimiento: '2026-01-01',
        Presentacion: 'Caja x 100 tabletas',
        stock: 500,
        precioVentaUni: 0.50,
        precioVentaPres: 35.00,
        CodTipoMed: 1,
        Marca: 'Bagó',
        CodEspec: 1
      },
      {
        descripcionMed: 'Ibuprofeno 400mg',
        fechaFabricacion: '2024-02-15',
        fechaVencimiento: '2026-02-15',
        Presentacion: 'Caja x 50 tabletas',
        stock: 300,
        precioVentaUni: 0.80,
        precioVentaPres: 28.00,
        CodTipoMed: 3,
        Marca: 'Medifarma',
        CodEspec: 1
      },
      {
        descripcionMed: 'Amoxicilina 500mg',
        fechaFabricacion: '2024-03-10',
        fechaVencimiento: '2026-03-10',
        Presentacion: 'Caja x 30 cápsulas',
        stock: 200,
        precioVentaUni: 1.20,
        precioVentaPres: 25.00,
        CodTipoMed: 2,
        Marca: 'Bagó',
        CodEspec: 1
      },
      {
        descripcionMed: 'Vitamina C 1000mg',
        fechaFabricacion: '2024-04-01',
        fechaVencimiento: '2026-04-01',
        Presentacion: 'Frasco x 60 tabletas',
        stock: 150,
        precioVentaUni: 0.60,
        precioVentaPres: 22.00,
        CodTipoMed: 4,
        Marca: 'Medifarma',
        CodEspec: 1
      },
      {
        descripcionMed: 'Diclofenaco 50mg',
        fechaFabricacion: '2024-05-20',
        fechaVencimiento: '2026-05-20',
        Presentacion: 'Caja x 20 tabletas',
        stock: 100,
        precioVentaUni: 0.90,
        precioVentaPres: 12.00,
        CodTipoMed: 3,
        Marca: 'Bagó',
        CodEspec: 1
      }
    ]);
    console.log(`✅ ${medicamentos.length} medicamentos creados.`);

    console.log('\n🎉 Seed completado exitosamente!');
    console.log('\n📋 Credenciales de prueba:');
    console.log('  ADMIN:    admin@farmacia.com     / admin123');
    console.log('  VENDEDOR: vendedor@farmacia.com  / vendedor123');
    console.log('  ALMACEN:  almacen@farmacia.com   / almacen123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error en el seed:', error.message);
    process.exit(1);
  }
};

seed();
