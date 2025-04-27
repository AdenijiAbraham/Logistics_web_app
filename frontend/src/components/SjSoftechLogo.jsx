import sj from '../assets/sj.jpeg';
const SjSoftechLogo = () => {
  return (
    <>
    <div className="sjlogo position-fixed z-3">
        <div className="d-flex gap-3 align-items-center">
        <img src={sj} alt="" />
        <p className='text-white mb-0'>By SjSoftTech</p>
        </div>
    </div>
    </>
  )
}

export default SjSoftechLogo