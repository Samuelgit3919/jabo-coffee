export const resourceController = (service) => ({
  async create(req, res) {
    res.status(201).json(await service.create(req.body || {}));
  },
  async update(req, res) {
    res.json(await service.update(req.params.id, req.body || {}));
  },
  async remove(req, res) {
    await service.remove(req.params.id);
    res.json({ ok: true });
  },
  async move(req, res) {
    await service.move(req.params.id, req.body?.direction);
    res.json({ ok: true });
  },
});
