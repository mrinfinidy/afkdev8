import { Badge, SimpleGrid, Heading, Link } from "@chakra-ui/react";
import { Title, PostImage } from "../../components/post";
import { GridItem } from "../../components/grid-item";
import P from "../../components/paragraph";
import Layout from "../../components/layouts/article";
import Container4k from "../../components/layouts/container";

import printCase from "../../public/images/posts/ergodash/printCase.jpg";
import diodesSoldered from "../../public/images/posts/ergodash/diodesSoldered.jpg";
import switchesInstalled from "../../public/images/posts/ergodash/switchesInstalled.jpg";
import caseAssembled from "../../public/images/posts/ergodash/caseAssembled.jpg";
import catArtisanKeycap from "../../public/images/posts/ergodash/catArtisanKeycap.jpg";
import transparentPinkBoard from "../../public/images/posts/ergodash/transparentPinkBoard.jpg";
import dygmaDefy from "../../public/images/posts/ergodash/dygmaDefy.jpg";

const ErgoDash = () => {
  return (
    <Layout title="">
      <Container4k>
        <Title>
          ErgoDash Keyboard &#8594; Dygma Defy&nbsp;
          <Badge>December 2022-2026</Badge>
        </Title>
        <P>
          Let me take you through my journey with keyboard and inspire you what
          to build / buy next. I promise you there&#39;s much more to keyboards
          than you think.
          <br />
          I used a Cherry keyboard with brown (tactile) switches for many years.
          It was fine, but boring. So wihout further ado, let&#39;s get started
          with my first experiment.
          <br /> <br />
        </P>
        <Heading as="h3" fontSize={20}>
          ErgoDash
        </Heading>
        <br />
        <P>
          <Link
            href="https://github.com/omkbd/ErgoDash"
            target="_blank"
            _focus={{ boxShadow: "none" }}
          >
            ErgoDash{" "}
          </Link>
          is an open source split keyboard. I was introduced to it by a generous
          friend when he gave me two ErgoDash PCBs and let me try out the one he
          built. No need to say I was amazed. I will not go into details about
          the build guide but you can check out my progress in the picture
          below.
        </P>
        <SimpleGrid columns={[1, 1, 2]} gap={6} my={4}>
          <GridItem
            title="3D Print Switch Case"
            thumbnail={printCase}
            href="/images/posts/ergodash/printCase.jpg"
          >
            I 3D printed all the case parts like the switch plate and bottom
            plate. You can find various models on Thingiverse.
          </GridItem>
          <GridItem
            title="Solder Diodes on PCB"
            thumbnail={diodesSoldered}
            href="/images/posts/ergodash/diodesSoldered.jpg"
          >
            Here you can see the diodes and backlight LEDs soldered on the
            backside of the PCB.
          </GridItem>
          <GridItem
            title="Install and Solder Switches"
            thumbnail={switchesInstalled}
            href="/images/posts/ergodash/switchesInstalled.jpg"
          >
            It took me about two afternoons to finish soldering everything.
          </GridItem>
          <GridItem
            title="Assemble Case"
            thumbnail={caseAssembled}
            href="/images/posts/ergodash/caseAssembled.jpg"
          >
            It was actually not that easy to get 6mm spacers (fast). They are
            used to create the space between switch and bottom plate.
          </GridItem>
        </SimpleGrid>
        <P>
          The build is now ready for a firmware installation, or so I thought.
          Apparently there was some connection that wasn&#39;t properly
          soldered. This resulted in only the left side of the keyboard being
          connected to the microcontroller. At this point I was way to exhausted
          to figure out which of the many soldering points I messed up.
          <br />
          So this project was hidden in some box and cast aside.
          <br /> <br />
        </P>
        <Heading as="h3" fontSize={20}>
          Regular Keyboards
        </Heading>
        <br />
        <P>
          Even with regular keyboards you can have a lot of fun. I tried out
          various switches and keycaps.
        </P>
        <SimpleGrid columns={[1, 1, 2]} gap={6} my={4}>
          <GridItem
            title="Cat Artisan Keycap"
            thumbnail={catArtisanKeycap}
            href="/images/posts/ergodash/catArtisanKeycap.jpg"
          >
            This was my main keyboard for a long time. I started off with the
            same Gateron Blue switches as in the ErgoDash build. But when the
            first keys started not sounding that clicky anymore I experimented
            with various kinds of switches. In the end I settled with&nbsp;
            <Link
              href="https://www.gateron.com/products/gateron-mini-i-switch?VariantsId=10728"
              target="_blank"
              _focus={{ boxShadow: "none" }}
            >
              Gateron Mini i Tactile{" "}
            </Link>
            switches. They satisfied my two most important criteria, sound and
            feel.
          </GridItem>
          <GridItem
            title="Transparent Keycaps with Pink Switches"
            thumbnail={transparentPinkBoard}
            href="/images/posts/ergodash/transparentPinkBoard.jpg"
          >
            This was my secondary keyboard which I used carried with me for
            traveling. Compared to the alimnum body of the main keyboard this
            beautiful white plastic body weighs less than half. The transparent
            keycaps let me enjoy the pink&nbsp;
            <Link
              href="https://kailhswitch.net/products/kailh-linear-cp-pro-keyboard-switch-pom-speed-gaming-switches-smooth-lengthening-switch?variant=43840762282170"
              target="_blank"
              _focus={{ boxShadow: "none" }}
            >
              Kailh Linear CP Pro{" "}
            </Link>
            switches. I enjoy this creamy sound even more than the thocky
            Gaterons but for typing I think the tactile feedback feels more
            comfortable.
          </GridItem>
        </SimpleGrid>
        <Heading as="h3" fontSize={20}>
          Dygma Defy
        </Heading>
        <br />
        <P>
          Who would&#39;ve thought that after almost 4 years I&#39;d revisit
          ergonomic split keyboards again. I went to&nbsp;
          <Link
            href="https://mechanicon.io/"
            target="_blank"
            _focus={{ boxShadow: "none" }}
          >
            Mechanicon{" "}
          </Link>
          in Frankfurt to try numerous split keyboards live. Even though another
          go at building a split keyboard sounded fun my verdict was that 3D
          printed cases just their build quality stands no chance against
          aluminum bodies.
          <br />
          This time the deciding factor was ergonomic feel. The typing movements
          felt so natural. The split design just makes so much sense compared to
          the archaic typewriter design. To be honest the Kinesis 360 felt like
          it&#39;d support my hand and wrist slightly stronger. Nontheless the
          individual column length based on which finger rests on that column
          makes up for the curved design on the Kinesis. Also the Dygma Defy is
          aesthetically so much more pleasing, look at it!
          <PostImage
            src={"/images/posts/ergodash/dygmaDefy.jpg"}
            alt="Dygma Defy"
          ></PostImage>
        </P>
      </Container4k>
    </Layout>
  );
};

export default ErgoDash;
