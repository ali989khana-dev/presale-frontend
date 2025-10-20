export default function InfiniteScroll() {
  const imagesSet1: {
    src: string;
    type: string;
    width: string;
    height: string;
  }[] = [
    {
      src: '/images/hero-animation/real/0.jpg',
      type: 'real',
      width: '110px',
      height: '160px'
    },
    {
      src: '/images/hero-animation/fake/43.jpg',
      type: 'fake',
      width: '180px',
      height: '110px'
    },
    {
      src: '/images/hero-animation/real/6.jpg',
      type: 'real',
      width: '140px',
      height: '140px'
    },
    {
      src: '/images/hero-animation/real/22.jpg',
      type: 'real',
      width: '200px',
      height: '100px'
    },
    {
      src: '/images/hero-animation/real/14.jpg',
      type: 'real',
      width: '120px',
      height: '180px'
    },
    {
      src: '/images/hero-animation/fake/27.jpg',
      type: 'fake',
      width: '180px',
      height: '120px'
    },
    {
      src: '/images/hero-animation/fake/37.jpg',
      type: 'fake',
      width: '160px',
      height: '160px'
    },
    {
      src: '/images/hero-animation/real/11.jpg',
      type: 'real',
      width: '200px',
      height: '140px'
    },

    {
      src: '/images/hero-animation/fake/36.jpg',
      type: 'fake',
      width: '220px',
      height: '120px'
    },
    {
      src: '/images/hero-animation/real/23.jpg',
      type: 'real',
      width: '120px',
      height: '120px'
    },
    {
      src: '/images/hero-animation/real/18.jpg',
      type: 'real',
      width: '160px',
      height: '110px'
    },
    {
      src: '/images/hero-animation/fake/11.jpg',
      type: 'fake',
      width: '110px',
      height: '160px'
    },
    {
      src: '/images/hero-animation/fake/34.jpg',
      type: 'fake',
      width: '110px',
      height: '110px'
    }
  ];
  const imagesSet2: {
    src: string;
    type: string;
    width: string;
    height: string;
  }[] = [
    {
      src: '/images/hero-animation/fake/3.jpg',
      type: 'fake',
      width: '140px',
      height: '140px'
    },
    {
      src: '/images/hero-animation/fake/8.jpg',
      type: 'fake',
      width: '160px',
      height: '110px'
    },
    {
      src: '/images/hero-animation/fake/2.jpg',
      type: 'fake',
      width: '130px',
      height: '130px'
    },
    {
      src: '/images/hero-animation/real/33.jpg',
      type: 'real',
      width: '200px',
      height: '130px'
    },
    {
      src: '/images/hero-animation/real/27.jpg',
      type: 'real',
      width: '130px',
      height: '200px'
    },
    {
      src: '/images/hero-animation/fake/16.jpg',
      type: 'fake',
      width: '110px',
      height: '160px'
    },
    {
      src: '/images/hero-animation/real/9.jpg',
      type: 'real',
      width: '200px',
      height: '200px'
    },
    {
      src: '/images/hero-animation/fake/26.jpg',
      type: 'fake',
      width: '200px',
      height: '140px'
    },

    {
      src: '/images/hero-animation/real/11.jpg',
      type: 'real',
      width: '160px',
      height: '110px'
    }
  ];
  const imagesSet3: {
    src: string;
    type: string;
    width: string;
    height: string;
  }[] = [
    {
      src: '/images/hero-animation/fake/21.jpg',
      type: 'fake',
      width: '120px',
      height: '180px'
    },
    {
      src: '/images/hero-animation/fake/42.jpg',
      type: 'fake',
      width: '120px',
      height: '120px'
    },
    {
      src: '/images/hero-animation/real/7.jpg',
      type: 'real',
      width: '180px',
      height: '180px'
    },
    {
      src: '/images/hero-animation/fake/25.jpg',
      type: 'fake',
      width: '200px',
      height: '130px'
    },

    {
      src: '/images/hero-animation/fake/51.jpg',
      type: 'fake',
      width: '130px',
      height: '200px'
    },
    {
      src: '/images/hero-animation/fake/48.jpg',
      type: 'fake',
      width: '110px',
      height: '160px'
    },
    {
      src: '/images/hero-animation/real/29.jpg',
      type: 'real',
      width: '160px',
      height: '200px'
    },

    {
      src: '/images/hero-animation/real/10.jpg',
      type: 'real',
      width: '200px',
      height: '140px'
    },
    {
      src: '/images/hero-animation/fake/18.jpg',
      type: 'fake',
      width: '130px',
      height: '200px'
    },
    {
      src: '/images/hero-animation/fake/14.jpg',
      type: 'fake',
      width: '110px',
      height: '160px'
    }
  ];
  const imagesSet4: {
    src: string;
    type: string;
    width: string;
    height: string;
  }[] = [
    {
      src: '/images/hero-animation/fake/20.jpg',
      type: 'fake',
      width: '120px',
      height: '180px'
    },
    {
      src: '/images/hero-animation/fake/31.jpg',
      type: 'fake',
      width: '120px',
      height: '120px'
    },
    {
      src: '/images/hero-animation/real/31.jpg',
      type: 'real',
      width: '120px',
      height: '140px'
    },
    {
      src: '/images/hero-animation/fake/32.jpg',
      type: 'fake',
      width: '160px',
      height: '160px'
    },

    {
      src: '/images/hero-animation/real/16.jpg',
      type: 'real',
      width: '130px',
      height: '180px'
    },
    {
      src: '/images/hero-animation/real/35.jpg',
      type: 'real',
      width: '180px',
      height: '110px'
    },
    {
      src: '/images/hero-animation/fake/17.jpg',
      type: 'fake',
      width: '120px',
      height: '160px'
    },

    {
      src: '/images/hero-animation/fake/1.jpg',
      type: 'fake',
      width: '130px',
      height: '130px'
    },
    {
      src: '/images/hero-animation/fake/6.jpg',
      type: 'fake',
      width: '200px',
      height: '120px'
    },
    {
      src: '/images/hero-animation/fake/12.jpg',
      type: 'fake',
      width: '110px',
      height: '160px'
    }
  ];
  return (
    <div className="w-full overflow-hidden absolute h-full top-0 left-0 flex flex-col lg:justify-center items-start gap-1 bg-gradient-to-r from-[#060B1D] to-[#151D37]">
      <div className="flex animate-scroll items-center">
        {[...imagesSet1, ...imagesSet1].map((img, index) => (
          <div key={index} className="flex-shrink-0 relative mx-2">
            <img
              src={img.src}
              alt={`Image ${index}`}
              className="rounded-2xl object-cover"
              style={{
                width: img.width,
                height: img.height
              }}
            />
            <div
              itemType={img.type}
              className="scrolling-images absolute top-0 left-0 rounded-2xl text-center text-lg w-full h-full flex flex-col justify-end font-bold opacity-0 hover:opacity-100"
            >
              <p
                className="rounded-[4px] py-0.5 px-2 bg-black/40 backdrop-blur-lg translate-y-4 self-center"
                style={{ color: img.type === 'fake' ? '#FF4C4C' : '#4CAF50' }}
              >
                {img.type === 'fake' ? 'Fake' : 'Real'}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex animate-scroll items-center reverse">
        {[...imagesSet2, ...imagesSet2].map((img, index) => (
          <div
            key={index}
            className="scrolling-images-container flex-shrink-0 relative mx-2"
          >
            <img
              src={img.src}
              alt={`Image ${index}`}
              className="scrolling-images rounded-2xl object-cover"
              style={{
                width: img.width,
                height: img.height
              }}
            />
            <div
              itemType={img.type}
              className="scrolling-images absolute top-0 left-0 rounded-2xl text-center text-lg w-full h-full flex flex-col justify-end font-bold opacity-0 hover:opacity-100"
            >
              <p
                className="rounded-[4px] py-0.5 px-2 bg-black/40 backdrop-blur-lg translate-y-4 self-center"
                style={{ color: img.type === 'fake' ? '#FF4C4C' : '#4CAF50' }}
              >
                {img.type === 'fake' ? 'Fake' : 'Real'}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex animate-scroll items-center">
        {[...imagesSet3, ...imagesSet3].map((img, index) => (
          <div
            key={index}
            className="scrolling-images-container flex-shrink-0 relative mx-2"
          >
            <img
              src={img.src}
              alt={`Image ${index}`}
              className="scrolling-images rounded-2xl object-cover"
              style={{
                width: img.width,
                height: img.height
              }}
            />
            <div
              itemType={img.type}
              className="scrolling-images absolute top-0 left-0 rounded-2xl text-center text-lg w-full h-full flex flex-col justify-end font-bold opacity-0 hover:opacity-100"
            >
              <p
                className="rounded-[4px] py-0.5 px-2 bg-black/40 backdrop-blur-lg translate-y-4 self-center"
                style={{ color: img.type === 'fake' ? '#FF4C4C' : '#4CAF50' }}
              >
                {img.type === 'fake' ? 'Fake' : 'Real'}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex animate-scroll items-center reverse">
        {[...imagesSet4, ...imagesSet4].map((img, index) => (
          <div
            key={index}
            className="scrolling-images-container flex-shrink-0 relative mx-2"
          >
            <img
              src={img.src}
              alt={`Image ${index}`}
              className="scrolling-images rounded-2xl object-cover"
              style={{
                width: img.width,
                height: img.height
              }}
            />
            <div
              itemType={img.type}
              className="scrolling-images absolute top-0 left-0 rounded-2xl text-center text-lg w-full h-full flex flex-col justify-end font-bold opacity-0 hover:opacity-100"
            >
              <p
                className="rounded-[4px] py-0.5 px-2 bg-black/40 backdrop-blur-lg translate-y-4 self-center"
                style={{ color: img.type === 'fake' ? '#FF4C4C' : '#4CAF50' }}
              >
                {img.type === 'fake' ? 'Fake' : 'Real'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
