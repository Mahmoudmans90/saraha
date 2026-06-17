export async function findOne({
  model,
  select = "",
  filter = {},
  options = {},
}) {
  const doc = model.findOne(filter).select(select);
  if (options.populate) {
    doc.populate(options.populate);
  }
  return await doc.exec();
}

export async function findById({ model, id, options = {} }) {
  const doc = model.findById(id);
  if (options.populate) {
    doc.populate(options.populate);
  }
  return await doc.exec();
}
export async function find({ model, select = "", filter = {}, options = {} }) {
  const docs = model.find(filter).select(select);
  if (options.populate) {
    docs.populate(options.populate);
  }
  if (options.lean) {
    docs.lean();
  }
  if (options.skip) {
    docs.skip(options.skip);
  }
  if (options.limit) {
    docs.limit(options.limit);
  }
  return await docs.exec();
}
export async function create({ model, data }) {
  const doc = new model(data);
  return await doc.save();
}

export async function insertMany({ model, data, select = "" }) {
  const docs = await model.insertMany(data).select(select);
  return await docs.exec();
}

export async function updateOne({ model, data, filter, options }) {
  return await model.updateOne(filter, { ...data, $inc: { __v: 1 } }, options);
}
export async function findByIdAndUpdate({ model, id, data, options }) {
  return await model.findByIdAndUpdate(
    id,
    { ...data, $inc: { __v: 1 } },
    {
      new: true,
      runValidators: true,
      ...options,
    },
  );
}
export async function deleteOne({ model, filter, options }) {
  return await model.deleteOne(filter, options);
}

export async function deleteMany({ model, filter, options }) {
  return await model.deleteMany(filter, options);
}
export async function findOneAndDelete({ model, filter, options }) {
  return await model.findOneAndDelete(filter, options);
}
