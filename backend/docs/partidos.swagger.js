/**
 * @swagger
 * tags:
 *   name: Partidos
 *   description: Gestión de partidos
 */

/**
 * @swagger
 * /api/partidos:
 *   post:
 *     summary: Crear partido
 *     tags: [Partidos]
 *     responses:
 *       201:
 *         description: Partido creado
 */

/**
 * @swagger
 * /api/partidos:
 *   get:
 *     summary: Obtener partidos
 *     tags: [Partidos]
 *     responses:
 *       200:
 *         description: Lista de partidos
 */

/**
 * @swagger
 * /api/partidos/{id}:
 *   get:
 *     summary: Obtener partido por ID
 *     tags: [Partidos]
 *     responses:
 *       200:
 *         description: Partido encontrado
 */

/**
 * @swagger
 * /api/partidos/{id}:
 *   put:
 *     summary: Actualizar partido
 *     tags: [Partidos]
 *     responses:
 *       200:
 *         description: Partido actualizado
 */

/**
 * @swagger
 * /api/partidos/{id}:
 *   delete:
 *     summary: Eliminar partido
 *     tags: [Partidos]
 *     responses:
 *       200:
 *         description: Partido eliminado
 */