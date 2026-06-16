/**
 * @swagger
 * tags:
 *   name: Personas
 *   description: Gestión de personas
 */

/**
 * @swagger
 * /api/personas:
 *   post:
 *     summary: Crear persona
 *     tags: [Personas]
 *     responses:
 *       201:
 *         description: Persona creada correctamente
 */

/**
 * @swagger
 * /api/personas:
 *   get:
 *     summary: Obtener todas las personas
 *     tags: [Personas]
 *     responses:
 *       200:
 *         description: Lista de personas
 */

/**
 * @swagger
 * /api/personas/{id}:
 *   get:
 *     summary: Obtener persona por ID
 *     tags: [Personas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Persona encontrada
 */

/**
 * @swagger
 * /api/personas/{id}:
 *   put:
 *     summary: Actualizar persona
 *     tags: [Personas]
 *     responses:
 *       200:
 *         description: Persona actualizada
 */

/**
 * @swagger
 * /api/personas/{id}:
 *   delete:
 *     summary: Eliminar persona
 *     tags: [Personas]
 *     responses:
 *       200:
 *         description: Persona eliminada
 */