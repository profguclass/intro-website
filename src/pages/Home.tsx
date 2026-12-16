import { archive } from "../archive";

export default function Home() {
  return (
    <>
      <header className="desk-banner profile">
        <div className="profile-name">
          <h1 lang="ko">구균철</h1>
          <p>Prof. Dr. Gyun Cheol Gu</p>
        </div>
        <div className="profile-affiliation">
          <p lang="ko">경기대학교 경제학부 부교수</p>
          <p>Associate Professor, <a href="http://www.kyonggi.ac.kr/kguSbjInfo.kgu?mzcode=K00M010400&orgCd=K010601">Department of Economics</a></p>
          <p><strong>Kyonggi University</strong></p>
          <p><strong>South Korea</strong></p>
        </div>
      </header>
      <div className="archive-content archive-home" dangerouslySetInnerHTML={{ __html: archive.home.html }} />
    </>
  );
}
