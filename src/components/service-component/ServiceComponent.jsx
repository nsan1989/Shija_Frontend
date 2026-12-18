import { getServiceData, getServiceUrl } from "../../services/apiService";
import { useApiData } from "../../hooks/useApiData";
import CardComponent from "../card-component/CardComponent";
import SkeletonComponent from "../skeleton-component/SkeletonComponent";
import { LuCircleArrowOutUpRight } from "react-icons/lu";

export default function ServiceComponent({ style, cardStyle }) {
  const {
    data: service,
    loading,
    error,
  } = useApiData(getServiceData, {
    initialData: [],
    validate: (response) =>
      response?.status === "success" && Array.isArray(response.msg),
  });

  if (error) {
    return <div role="alert">{error}</div>;
  }

  if (loading || !Array.isArray(service)) {
    return (
      <div>
        <SkeletonComponent />
      </div>
    );
  }

  return (
    <div className={`service-list ${style}`}>
      {service.map((item, index) => (
        <div className={`service-card ${cardStyle}`} key={item.id ?? index}>
          <div className="service-thumbnail">
            <CardComponent image={getServiceUrl(item.icon)} />
          </div>
          <div className="service-content">
            <CardComponent
                title={item.service_name}
                text={item.sub_title}
                buttonLabel="Know More"
                icon={<LuCircleArrowOutUpRight />}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
