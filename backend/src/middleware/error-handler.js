export const errorHandler = (err, req, res, next) => {
  return (
    res.status(500),
    json({
      status: false,
      massage: "Something went wrong try again leter",
    })
  );
};
