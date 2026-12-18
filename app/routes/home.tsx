import json from "~/assets/text/1-Basics.json";
import { useNavigate } from "react-router";
import { BottomScrollButton } from "~/components/bottomScrollButton";
import Section from "~/components/section";
import { Paragraph } from "~/components/paragraph";
import Sidenote from "~/components/sidenote";
import logoLight from "~/assets/logo/logo_light.svg";
import logoDark from "~/assets/logo/logo_dark.svg";
import ExternalIcon from "~/assets/icons/externalIcon";
import ytIcon from "app/assets/icons/yt_icon_red_digital.png";

export default function Home() {
  const navigate = useNavigate();
  return (
    <>
      <div className="flex flex-col sm:flex-row items-center justify-center sm:gap-4 text-center mb-4 sm:max-h-48">
        <img
          src={logoLight}
          alt="Mappa Imperium Logo"
          className="min-h-24 min-w-24 max-h-24 sm:max-h-48 dark:hidden"
        ></img>
        <img
          src={logoDark}
          alt="Mappa Imperium Logo"
          className="min-h-24 min-w-24 max-h-24 sm:max-h-48 hidden dark:block"
        ></img>
        <div className="font-medieval text-7xl sm:text-8xl">Mappa Imperium</div>
      </div>
      <Section noUnderline>
        <div className="flex flex-col pt-3 ps-3 gap-2">
          <p className="text-xl font-bold">
            A World Building Game by <i>Nookrium</i>{" "}
            <a
              href="https://nookrium.itch.io/mappa-imperium"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1"
            >
              Mappa Imperium on itch.io
              <ExternalIcon />
            </a>
          </p>
          <p>
            <b>Gameplay Time</b>: 1.5-3 hours
          </p>
          <p>
            <b>Players</b>: 1 or more
          </p>
          <p>
            <b>Watch</b>:{" "}
            <a
              href="https://www.youtube.com/watch?v=Gdv9FZsW7Hg"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1"
            >
              Let Your Players Build the World - how I run homebrew campaigns
              with it
              <img
                src={ytIcon}
                alt="Let Your Players Build the World - how I run homebrew campaigns with it"
                className="inline-flex items-center gap-1 size-6"
              ></img>
            </a>
          </p>
        </div>
        {/*Inspiration*/}
        <Section
          title={json["Inspiration"].Title}
          noUnderline
          noShadow
          customClass="pt-1"
        >
          <ul className="list-disc list-inside">
            {json["Inspiration"].LinkList.map(
              (link: { text: string; url: string }, index) => (
                <li key={index}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1"
                  >
                    {link.text}
                    <ExternalIcon />
                  </a>
                </li>
              ),
            )}
          </ul>
        </Section>
      </Section>
      <div className="grid lg:grid-cols-2 lg:auto-rows-fr gap-4">
        {/*Basics*/}
        <div className="row-span-3">
          <Section title={json.Intro.Title} noUnderline main>
            <Paragraph textHtml={json.Intro.Text} />
            <Sidenote textHtml={json.Sidenote} sidenoteType={"accent"} />
          </Section>
        </div>
        {/*Setup*/}
        <Section title={json.Setup.Title}>
          <Paragraph textHtml={json.Setup.Text} />
        </Section>
        {/*Game Components*/}
        <div className="row-span-2">
          <Section title={json["Game Components"].Title}>
            <Section noUnderline noShadow customClass="pb-0">
              <ul className="list-disc list-inside">
                {json["Game Components"].List.map((text, index) => (
                  <li
                    key={index}
                    dangerouslySetInnerHTML={{ __html: text }}
                  ></li>
                ))}
              </ul>
            </Section>
            <Section title={json["Play Online"].Title} noUnderline noShadow>
              <ul className="list-disc list-inside">
                {json["Play Online"].LinkList.map(
                  (link: { text: string; url: string }, index) => (
                    <li key={index}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1"
                      >
                        {link.text}
                        <ExternalIcon />
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </Section>
          </Section>
        </div>
      </div>
      <div className="grid lg:grid-rows-2 lg:auto-cols-fr lg:grid-flow-col gap-4">
        {/*Solo Play*/}
        <Section title={json.SoloPlay.Title}>
          <Paragraph textHtml={json.SoloPlay.Text} />
        </Section>
        {/*Multiplayer*/}
        <Section title={json.Multiplayer.Title}>
          <Paragraph textHtml={json.Multiplayer.Text} />
        </Section>
        {/*Drawing*/}
        <div className="row-span-2">
          <Section title={json.Drawing.Title}>
            <Paragraph textHtml={json.Drawing.Text} />
            <Paragraph textHtml={json["Resources"].Map.Text} />
            <ul className="list-disc list-inside">
              {json["Resources"].Map.LinkList.map(
                (link: { text: string; url: string }, index) => (
                  <li key={index}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1"
                    >
                      {link.text}
                      <ExternalIcon />
                    </a>
                  </li>
                ),
              )}
            </ul>
          </Section>
        </div>
      </div>
      <BottomScrollButton
        onClick={() => navigate("/play-overview")}
        targetSelector="#mainPage"
        bottomPosition={200}
      >
        Play Overview
      </BottomScrollButton>
    </>
  );
}
