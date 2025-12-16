import GroupDetail from "../pages/teacher/groups/group-detail";
import Groups from "../pages/teacher/groups/groups";
import { useStudentDetail } from "../pages/teacher/service/query/useStudentDetail";
import Students from "../pages/teacher/students/students";


export default [
  {
    path: "groups",
    page: Groups,
  },
  {
    path: "group/:id",
    page: GroupDetail
  },
  {
    path: "students",
    page: Students,
  },
  {
    path: "student/:id",
    page: useStudentDetail
  }
]