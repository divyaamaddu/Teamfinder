import * as service from "../services/resume.service.js";

export async function create(req, res) {
  const resume = await service.createResume(req.user.id, req.body);
  res.status(201).json(resume);
}

export async function get(req, res) {
  res.status(200).json(await service.getResume(req.user.id));
}

export async function update(req, res) {
  res.status(200).json(await service.updateResume(req.user.id, req.body));
}

export async function remove(req, res) {
  await service.deleteResume(req.user.id);
  res.status(204).send();
}

export async function parse(req, res) {
  res.status(200).json(await service.parseResume(req.user.id));
}