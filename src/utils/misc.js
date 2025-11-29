import { useContext } from "react";
import { ClassContext } from "../context/ClassContext";
import { BusContext } from "../context/BusContext";

const useClassAndBus = () => {
  const { classes } = useContext(ClassContext);
  const { buses } = useContext(BusContext);

  const getClass = (classId) => {
    const classItem = classes.find((c) => c._id === classId);
    return classItem ? `${classItem.num}-${classItem.section}` : "N/A";
  };

  const getBus = (busId) => {
    const busItem = buses.find((b) => b._id === busId);
    return busItem ? `${busItem.routeNum}` : "N/A";
  };

  return { getClass, getBus };
};

export default useClassAndBus;
