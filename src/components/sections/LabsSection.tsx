import { loadImagesWithPattern } from '../../utils/loadImagesFromFolder';
import { AnimatedElement } from '../ui/AnimatedElement';
import { Button } from '../ui/Button';
import { Carousel } from '../ui/Carousel';
import { SectionHeading } from '../ui/SectionHeading';

type DownloadType = 'zip' | 'deb' | 'exe' | 'dmg' | 'app' | 'apk' | 'f-droid' | 'apple-store';

interface LabProject {
  id: string;
  title: string;
  description: string;
  labeltolink: string;
  projecturl: string;
  labelToDownload: string | null;
  /** List of [url, type] e.g. [['https://...', 'apk'], ['https://...', 'f-droid']] */
  downloads: [string, DownloadType][] | null;
  labeltodocument: string | null;
  documentlink: string | null;
  documenttype: 'pdf' | 'wiki' | 'article' | null;
  /** Icon shown next to the labeltolink anchor; defaults to the GitHub icon. */
  linkIcon?: string;
  linktoscreenshotfolder?: string;
  imagePattern?: string;
  imageCount?: number;
  imageExtension?: string;
}

const labsProjects: LabProject[] = [
  // TODO: uncomment once the NFT gallery link and screenshots are ready.
  // {
  //   id: 'nftgallery',
  //   title: 'NFT Gallery',
  //   description:
  //     'NFT Gallery is a 3D online art gallery where wCCX, the wrapped version of CCX on Polygon, is used as a staking token: holding wCCX earns points that users spend to build their own gallery spaces and list NFTs for sale.',
  //   labeltolink: 'Project url coming soon.',
  //   projecturl: '#',
  //   labelToDownload: null,
  //   downloads: null,
  //   labeltodocument: null,
  //   documentlink: null,
  //   documenttype: null,
  // },
  {
    id: 'clarity',
    title: 'CLARITY',
    description:
      'CLARITY is the Conceal sidechain: a Byzantine fault-tolerant proof-of-stake chain with immediate finality where tokens, an automated market maker, a limit-order book and NFTs are first-class state objects instead of smart contracts.',
    labeltolink: 'Read the whitepaper.',
    projecturl: 'https://github.com/nullcryptodev/Clarity/blob/main/docs/WHITEPAPER.md',
    linkIcon: 'fas fa-file-lines',
    labelToDownload: null,
    downloads: null,
    labeltodocument: 'Read the Substack article.',
    documentlink:
      'https://concealnetwork.substack.com/p/clarity-another-path-for-ccx-holders?r=85f80j',
    documenttype: 'article',
    imagePattern: 'clarity',
    linktoscreenshotfolder: '/images/labs/clarity',
    imageCount: 2,
    imageExtension: 'png',
  },
  {
    id: 'getnowhere',
    title: 'GetNowHere',
    description:
      'GetNowHere is a one-of-a-kind peer-to-peer chat app: no phone number or email needed, only a Conceal wallet as the anchor to create relationships.\nEncrypted invitations are sent through Conceal Messaging, and conversations run over a direct peer-to-peer connection with ChaCha20-Poly1305 encryption, falling back to Conceal Messaging when a direct connection cannot be established.',
    labeltolink: 'Visit the github repository for more info.',
    projecturl: 'https://github.com/Acktarius/getnowhere',
    labelToDownload: null,
    downloads: null,
    labeltodocument: 'Read the announcement article.',
    documentlink: 'https://concealnetwork.substack.com/p/coming-soon-to-conceal-lab-get-nowhere',
    documenttype: 'article',
    imagePattern: 'getnowhere',
    linktoscreenshotfolder: '/images/labs/getnowhere',
    imageCount: 3,
    imageExtension: 'png',
  },
  {
    id: 'authenticator',
    title: 'Conceal-Authenticator',
    description:
      'Conceal-Authenticator is a secure 2FA (Two-Factor Authentication) app that leverages the Conceal Network blockchain to securely backup your 2FA shared keys using a built-in lite wallet.',
    labeltolink: 'Visit the github repository for more info and direct apk download.',
    projecturl: 'https://github.com/Acktarius/Conceal-2fa-app/',
    labelToDownload: 'Download Conceal-Authenticator',
    downloads: [
      ['https://f-droid.org/en/packages/com.acktarius.concealauthenticator/', 'f-droid'],
      ['https://github.com/Acktarius/Conceal-2fa-app/releases/tag/v1.1.3', 'apk'],
      ['https://apps.apple.com/us/app/conceal-authenticator/id6754612226', 'apple-store'],
    ],
    labeltodocument: 'More information about the app in the wiki page.',
    documentlink: 'https://github.com/Acktarius/Conceal-2fa-app/wiki',
    documenttype: 'wiki',
    linktoscreenshotfolder: '/images/labs/ccxauthenticator',
    imagePattern: 'authenticator',
    imageCount: 5,
    imageExtension: 'png',
  },
  {
    id: 'privacydefensor',
    title: 'Privacy Defensor',
    description:
      'Privacy Defensor is an online arcade game inspired by the 80s to demonstrate a use case of Conceal-faucet-api. Users can get rewarded with 1 CCX, ideal for fueling transactions in the Conceal Authenticator app!',
    labeltolink: 'Play the game, at this url:',
    projecturl: 'https://privacydefensor.nodesandbits.tech/',
    labelToDownload: null,
    downloads: null,
    labeltodocument: null,
    documentlink: null,
    documenttype: null,
    linktoscreenshotfolder: '/images/labs/privacydefensor',
    imagePattern: 'privacydefensor',
    imageCount: 3,
    imageExtension: 'png',
  },
  {
    id: 'assistant',
    title: 'Conceal-Assistant',
    description:
      'Conceal-Assistant is an application made to help you oversee and manage your CCX-Box Node and Miner operations. It simply checks the status of the associated services and also allows you to easily deactivate or activate those services from any device.\n\nThe CCX-Box is a small form-factor PC that will run a Conceal Network Full-Node and Miner out of the box. Utilizing the Conceal-Assistant, this small dedicated Node can be managed remotely and will earn $CCX over time.',
    labeltolink:
      'You can go the the github page for more info and for downloads by clicking on this url.',
    projecturl: 'https://github.com/Acktarius/conceal-assistant',
    labelToDownload: 'Download Conceal-Assistant',
    downloads: [['https://github.com/Acktarius/conceal-assistant/releases/latest/', 'zip']],
    labeltodocument: 'You can find more information about the product in this PDF.',
    documentlink: '/labs-data/conceal-assistant_info.pdf',
    documenttype: 'pdf',
    linktoscreenshotfolder: '/images/labs/ccxassistant',
    imagePattern: 'assistant',
    imageCount: 5,
    imageExtension: 'png',
  },
];

const LINK_CLASS = 'text-[var(--color1)] hover:underline';

function getDownloadIcon(type: DownloadType): string {
  if (type === 'deb') return 'fab fa-ubuntu';
  if (type === 'exe') return 'fab fa-windows';
  if (type === 'dmg' || type === 'app' || type === 'apple-store') return 'fab fa-apple';
  if (type === 'apk' || type === 'f-droid') return 'fab fa-android';
  if (type === 'zip') return 'fas fa-file-zipper';
  return 'fas fa-download';
}

function getDocumentIcon(type: LabProject['documenttype']): string {
  if (type === 'pdf') return 'fas fa-file-pdf';
  if (type === 'wiki') return 'fab fa-wikipedia-w';
  if (type === 'article') return 'fas fa-newspaper';
  return 'fas fa-file';
}

function ProjectLinks({ project }: Readonly<{ project: LabProject }>) {
  return (
    <>
      <AnimatedElement types={['fadeIn']} triggerImmediately={false}>
        <p className="text-[1.7rem] text-[#757575] mb-4">
          <a
            href={project.projecturl}
            className={LINK_CLASS}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.labeltolink}
            <i className={`${project.linkIcon || 'fab fa-github'} ml-2`}></i>
          </a>
        </p>
      </AnimatedElement>
      {project.documentlink && project.labeltodocument && (
        <AnimatedElement types={['fadeIn']} triggerImmediately={false}>
          <p className="text-[1.7rem] text-[#757575] mb-6">
            <a
              href={project.documentlink}
              className={LINK_CLASS}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.labeltodocument}
              <i className={`ml-2 ${getDocumentIcon(project.documenttype)}`}></i>
            </a>
          </p>
        </AnimatedElement>
      )}
      {project.labelToDownload && project.downloads && project.downloads.length > 0 && (
        <AnimatedElement types={['fadeIn']} triggerImmediately={false}>
          <p className="text-[1.7rem] text-[#757575] mb-6">
            {project.labelToDownload}{' '}
            {project.downloads.map(([url, type], i) => (
              <span key={`${url}-${type}`}>
                {i > 0 && ' - '}
                <a href={url} className={LINK_CLASS} target="_blank" rel="noopener noreferrer">
                  <i className={`${getDownloadIcon(type)} mr-1`}></i>
                  {type}
                </a>
              </span>
            ))}
          </p>
        </AnimatedElement>
      )}
    </>
  );
}

function ProjectCard({ project }: { project: LabProject }) {
  const carouselImages =
    project.linktoscreenshotfolder && project.imageCount
      ? loadImagesWithPattern(
          project.linktoscreenshotfolder,
          project.imagePattern || 'assistant',
          project.imageCount,
          project.imageExtension || 'png'
        )
      : [];
  return (
    <div id={project.id} className="mb-16 scroll-mt-24">
      <AnimatedElement types={['fadeIn']} triggerImmediately={false}>
        <h1 className="text-[4rem] uppercase text-[var(--color1)] mb-6">{project.title}</h1>
      </AnimatedElement>
      {project.description
        .split('\n')
        .filter((p) => p.trim())
        .map((paragraph) => (
          <AnimatedElement key={paragraph} types={['fadeIn']} triggerImmediately={false}>
            <p className="text-[1.7rem] text-[#757575] mb-4">{paragraph}</p>
          </AnimatedElement>
        ))}
      <ProjectLinks project={project} />
      {carouselImages.length > 0 && (
        <>
          <AnimatedElement types={['fadeIn']} triggerImmediately={false}>
            <h3 className="text-2xl uppercase text-[var(--color1)] mb-6">How it looks...</h3>
          </AnimatedElement>
          <AnimatedElement types={['fadeIn']} triggerImmediately={false}>
            <Carousel
              images={carouselImages}
              altPrefix={project.title}
              className="max-w-4xl mx-auto"
            />
          </AnimatedElement>
        </>
      )}
    </div>
  );
}

export function LabsSection() {
  return (
    <section id="labs" className="py-16 px-4 border-b border-[rgba(255,255,255,0.2)] relative">
      {/* Background image */}
      <div
        id="herobg"
        className="absolute top-0 left-0 w-full h-full bg-[url('/images/background_bw.jpg')] bg-center bg-cover bg-no-repeat"
        style={{
          backgroundAttachment: 'fixed',
        }}
      ></div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black opacity-10"></div>

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4">
        {/* Hero Title Section */}
        <div className="mb-16">
          <AnimatedElement types={['fadeIn']} triggerImmediately={true} offset={0}>
            <span className="block mb-3 text-[1.4rem] text-[rgba(255,255,255,0.7)] uppercase tracking-[0.2rem]">
              CONCEAL LABS
            </span>
          </AnimatedElement>
          <AnimatedElement types={['fadeIn']} triggerImmediately={true} offset={0}>
            <h1 className="text-[4rem] md:text-[5rem] text-white mb-6 [text-shadow:0_0_24px_rgba(0,0,0,0.9)]">
              <span data-tkey="labsTitle1">Bring your dreams</span>{' '}
              <em className="text-[var(--color1)]" data-tkey="labsTitle2">
                forward
              </em>
            </h1>
          </AnimatedElement>
          <div className="flex flex-wrap gap-4">
            <Button variant="slide" asChild href="https://discord.gg/YbpHVSd">
              <i className="fas fa-pencil-alt text-xl mr-2"></i>
              <span>Apply</span>
            </Button>
            <Button variant="slideToId" targetId="labsHeading">
              <i className="fas fa-flask text-xl mr-2"></i>
              <span>Projects</span>
            </Button>
            <Button variant="slideToId" targetId="labs-about" scrollOffset={200}>
              <i className="fab fa-leanpub text-xl mr-2"></i>
              <span>Learn More</span>
            </Button>
          </div>
        </div>

        {/* About Section */}
        <div id="labs-about" className="mb-24 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-1">
              <AnimatedElement types={['fadeIn']} triggerImmediately={false}>
                <SectionHeading title="About" />
              </AnimatedElement>
            </div>
            <div className="lg:col-span-2">
              <AnimatedElement types={['fadeIn']} triggerImmediately={false}>
                <p className="text-[1.7rem] text-[#757575]">
                  We strive to grow a broad ecosystem by supporting the community. Conceal Labs
                  provides developers, entrepreneurs & creators with the jump start that they need
                  to make vision a reality.
                </p>
              </AnimatedElement>
            </div>
          </div>
        </div>

        {/* Feature Sections */}
        <div className="space-y-24 mb-24">
          {/* Have an idea? */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="order-2 lg:order-1">
              <AnimatedElement types={['rotateInY']} triggerImmediately={true}>
                <div
                  className="w-auto max-w-[340px] h-[322px] mx-auto"
                  style={{
                    backgroundImage: "url('/images/labs/landingLabsScreenshots.png')",
                    backgroundPositionY: '0',
                    backgroundRepeat: 'no-repeat',
                  }}
                ></div>
              </AnimatedElement>
            </div>
            <div className="order-1 lg:order-2 pl-0 lg:pl-12">
              <AnimatedElement types={['fadeIn']} triggerImmediately={false}>
                <h2
                  className="text-3xl uppercase text-[var(--color1)] mb-6"
                  data-tkey="labsIdeaTitle"
                >
                  Have an idea?
                </h2>
              </AnimatedElement>
              <AnimatedElement types={['fadeIn']} triggerImmediately={false}>
                <p className="text-[1.7rem] text-[#757575] mb-4">
                  <span data-tkey="labsIdeaText">
                    Do you have a project that involves Conceal in some way?
                  </span>{' '}
                  <a
                    href="https://discord.gg/YbpHVSd"
                    className="text-[var(--color1)] hover:underline"
                    data-tkey="labsIdeaLink"
                  >
                    We want to hear about it!
                  </a>
                </p>
              </AnimatedElement>
            </div>
          </div>

          {/* Would money help? */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="order-1 lg:order-2">
              <AnimatedElement types={['rotateInY']} triggerImmediately={false}>
                <div
                  className="w-auto max-w-[340px] h-[340px] mx-auto"
                  style={{
                    backgroundImage: "url('/images/labs/landingLabsScreenshots.png')",
                    backgroundPositionY: '-322px',
                    backgroundRepeat: 'no-repeat',
                  }}
                ></div>
              </AnimatedElement>
            </div>
            <div className="order-2 lg:order-1 pr-0 lg:pr-12">
              <AnimatedElement types={['fadeIn']} triggerImmediately={false}>
                <h2 className="text-3xl uppercase text-[var(--color1)] mb-6">Would money help?</h2>
              </AnimatedElement>
              <AnimatedElement types={['fadeIn']} triggerImmediately={false}>
                <p className="text-[1.7rem] text-[#757575] mb-4">
                  Sometimes money is just what it takes to get your idea off the ground.
                </p>
              </AnimatedElement>
            </div>
          </div>

          {/* Get support from us */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="order-2 lg:order-1">
              <AnimatedElement types={['rotateInY']} triggerImmediately={false}>
                <div
                  className="w-auto max-w-[340px] h-[340px] mx-auto"
                  style={{
                    backgroundImage: "url('/images/labs/landingLabsScreenshots.png')",
                    backgroundPositionY: '-662px',
                    backgroundRepeat: 'no-repeat',
                  }}
                ></div>
              </AnimatedElement>
            </div>
            <div className="order-1 lg:order-2 pl-0 lg:pl-12">
              <AnimatedElement types={['fadeIn']} triggerImmediately={false}>
                <h2 className="text-3xl uppercase text-[var(--color1)] mb-6">
                  Get support from us
                </h2>
              </AnimatedElement>
              <AnimatedElement types={['fadeIn']} triggerImmediately={false}>
                <p className="text-[1.7rem] text-[#757575] mb-4">
                  We may fund promising projects when it helps, and we also promote and showcase
                  community work that fits the Conceal ecosystem.
                </p>
              </AnimatedElement>
            </div>
          </div>

          {/* Get listed by us */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="order-1 lg:order-2">
              <AnimatedElement types={['rotateInY']} triggerImmediately={false}>
                <div
                  className="w-auto max-w-[340px] h-[265px] mx-auto"
                  style={{
                    backgroundImage: "url('/images/labs/landingLabsScreenshots.png')",
                    backgroundPositionY: '-1002px',
                    backgroundRepeat: 'no-repeat',
                  }}
                ></div>
              </AnimatedElement>
            </div>
            <div className="order-2 lg:order-1 pr-0 lg:pr-12">
              <AnimatedElement types={['fadeIn']} triggerImmediately={false}>
                <h2 className="text-3xl uppercase text-[var(--color1)] mb-6">Get listed by us</h2>
              </AnimatedElement>
              <AnimatedElement types={['fadeIn']} triggerImmediately={false}>
                <p className="text-[1.7rem] text-[#757575] mb-4">
                  Selected projects — whether funded, promoted, or showcased — can be listed here on
                  our website.
                </p>
              </AnimatedElement>
            </div>
          </div>
        </div>

        {/* Projects Section */}
        <div id="labsHeading" className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-1">
              <AnimatedElement types={['fadeIn']} triggerImmediately={false}>
                <SectionHeading title={<span data-tkey="labsProjectsTitle">Projects</span>} />
              </AnimatedElement>
            </div>
            <div className="lg:col-span-2">
              <AnimatedElement types={['fadeIn']} triggerImmediately={false}>
                <p className="text-[1.7rem] text-[#757575]">
                  <span data-tkey="labsProjectsText">
                    Check out some of the cool projects we fund, promote, or showcase.
                  </span>{' '}
                  <a
                    href="https://discord.gg/YbpHVSd"
                    className="text-[var(--color1)] hover:underline"
                    data-tkey="labsProjectsLink"
                  >
                    Apply to be next!
                  </a>
                </p>
              </AnimatedElement>
            </div>
          </div>
        </div>

        {/* Projects List */}
        <div id="labsProjects">
          {labsProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
