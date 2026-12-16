import { archive } from "../archive";
import officePortrait from "../assets/professor-gu-illustrated.webp";

export default function Home() {
  return (
    <>
      <header className="home-profile">
        <div className="home-profile-inner">
          <div className="home-profile-copy">
            <h1><span lang="ko">구균철</span> Prof. Dr. Gyun&nbsp;Cheol&nbsp;Gu</h1>
            <div className="home-profile-affiliation">
              <p lang="ko">경기대학교 경제학부 부교수</p>
              <p>Associate Professor, <a href="http://www.kyonggi.ac.kr/kguSbjInfo.kgu?mzcode=K00M010400&orgCd=K010601">Department of Economics</a></p>
              <p>Kyonggi University, South Korea</p>
            </div>
          </div>
          <img className="home-profile-portrait" src={officePortrait} alt="Illustrated portrait of Professor Gu seated in his office, with bookshelves behind him" width={880} height={642} fetchPriority="high" />
        </div>
      </header>
      <div className="archive-content">
        <section className="archive-row home-announcements" aria-labelledby="home-announcements-heading">
          <h2 id="home-announcements-heading">Announcements <span lang="ko">공지사항</span></h2>
          <p>No announcements at the moment.</p>
          <p lang="ko">현재 공지사항이 없어요.</p>
        </section>
        <div className="archive-home" dangerouslySetInnerHTML={{ __html: archive.home.html }} />
      </div>
    </>
  );
}
