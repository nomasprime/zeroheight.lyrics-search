import * as React from "react";
import XMLParser from "react-xml-parser";

export const useArtistTracks = (artist: string) => {
  const [trackNames, setTrackNames] = React.useState<string[]>([]);

  React.useEffect(() => {
    let ignore = false;

    fetch(`https://musicbrainz.org/ws/2/release/?artist=${artist}`)
      .then((response) => response.text())
      .then((text) => {
        const xml: releaseResponse = new XMLParser().parseFromString(text);

        if (!ignore) setTrackNames([
          ...new Set(
            xml.children[0].children.map((child) => child.children[0].value)
          ),
        ]);
      });

    return () => {
      ignore = true;
    }
  }, [artist]);

  return {
    trackNames,
  };
};

// Types

type basicResponse = {
  name: string;
  attributes: {
    [key: string]: string;
  };
};

type releaseDetails = basicResponse & {
  value: string;
};

type release = basicResponse & {
  children: releaseDetails[];
};

type responseChild = basicResponse & {
  children: release[];
};

type releaseResponse = basicResponse & {
  children: responseChild[];
};
