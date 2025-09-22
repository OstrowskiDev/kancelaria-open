import LawyerData from "./LawyerData"

export default function KontaktData({ contentful }) {
  return (
    <>
      <div className="contact-data mt-20">
        <h2 className="contact-data-header uppercase font-semibold text-xl below-sm:text-center">
          Dane kontaktowe
        </h2>
        <div className="separator relative bottom-2"></div>
        <div className="contact-data-container flex flex-col above-560:flex-col above-560:justify-around min-w-[240px] below-560:ml-[10vw] ml-8">
          {contentful.team.map((lawyer, index) => {
            return (
              <LawyerData
                key={index}
                name={lawyer.name}
                email={lawyer.email}
                phone={lawyer.phone}
              />
            )
          })}
        </div>
      </div>
    </>
  )
}
