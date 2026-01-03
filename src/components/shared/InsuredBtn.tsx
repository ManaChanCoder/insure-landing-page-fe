type InsuredBtnProps = {
  btnText: string;
};

const InsuredBtn = ({ btnText }: InsuredBtnProps) => {
  return (
    <div>
      <button className="px-6 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition">
        {btnText}
      </button>
    </div>
  );
};

export default InsuredBtn;
