import Card from "../../components/Card";
import Chart from "./Chart";
import PostTable from "./PostTable";
import style from "./style.module.scss";

const Dashboard = () => {
  return (
    <div className={style.dashboard}>
      <Card className={style.title}>
        <h1>Posts Dashboard</h1>
        <h5>
          Analyze and explore user posts with interactive charts and filters
        </h5>
      </Card>
      <Chart />
      <PostTable />
    </div>
  );
};

export default Dashboard;
