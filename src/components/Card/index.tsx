import style from "./style.module.scss";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}
const Card: React.FC<CardProps> = ({ children, className, ...rest }) => {
  return (
    <div className={[style.container, className].join(" ")} {...rest}>
      {children}
    </div>
  );
};

export default Card;
