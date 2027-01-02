type ErrorParams = {
  msg: string;
  className: string;
};

export default function ErrorMsg({ msg, className }: ErrorParams) {
  return (
    <>
      <div className={className}>{msg}</div>
    </>
  );
}
