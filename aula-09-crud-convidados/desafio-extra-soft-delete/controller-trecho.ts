// DESAFIO EXTRA — adicione este método dentro do ConvidadosController.
// Coloque-o ANTES do @Patch(':id') para deixar a rota mais específica primeiro.

  // PATCH /convidados/2/restaurar  → 200
  @Patch(':id/restaurar')
  restaurar(@Param('id') id: string) {
    return this.service.restore(+id);
  }
