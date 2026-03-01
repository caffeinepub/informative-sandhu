import Array "mo:core/Array";

actor {
  type Planet = {
    name : Text;
    planetType : Text;
    distanceFromSun : Float;
    numberOfMoons : Nat;
    facts : [Text];
  };

  type Star = {
    name : Text;
    constellation : Text;
    distanceLightYears : Float;
    sizeDescription : Text;
    funFact : Text;
  };

  type Galaxy = {
    name : Text;
    galaxyType : Text;
    distanceMillionsLightYears : Float;
    description : Text;
  };

  let planets : [Planet] = [
    {
      name = "Mercury";
      planetType = "Terrestrial";
      distanceFromSun = 0.39;
      numberOfMoons = 0;
      facts = [
        "Smallest planet in the solar system",
        "Has no atmosphere",
        "Extreme temperature variations"
      ];
    },
    {
      name = "Venus";
      planetType = "Terrestrial";
      distanceFromSun = 0.72;
      numberOfMoons = 0;
      facts = [
        "Hottest planet in the solar system",
        "Thick toxic atmosphere",
        "Rotates in opposite direction to most planets"
      ];
    },
    {
      name = "Earth";
      planetType = "Terrestrial";
      distanceFromSun = 1.0;
      numberOfMoons = 1;
      facts = [
        "Only planet known to support life",
        "70% surface covered in water",
        "Has a strong magnetic field"
      ];
    },
    {
      name = "Mars";
      planetType = "Terrestrial";
      distanceFromSun = 1.52;
      numberOfMoons = 2;
      facts = [
        "Known as the Red Planet",
        "Home to the tallest volcano (Olympus Mons)",
        "Has polar ice caps"
      ];
    },
    {
      name = "Jupiter";
      planetType = "Gas Giant";
      distanceFromSun = 5.20;
      numberOfMoons = 79;
      facts = [
        "Largest planet in the solar system",
        "Has a Great Red Spot (giant storm)",
        "Emits more heat than it receives from the Sun"
      ];
    },
    {
      name = "Saturn";
      planetType = "Gas Giant";
      distanceFromSun = 9.58;
      numberOfMoons = 82;
      facts = [
        "Known for its beautiful ring system",
        "Has the lowest density of all planets",
        "Could float in water"
      ];
    },
    {
      name = "Uranus";
      planetType = "Ice Giant";
      distanceFromSun = 19.18;
      numberOfMoons = 27;
      facts = [
        "Rotates on its side",
        "Coldest planet in the solar system",
        "Pale blue color due to methane"
      ];
    },
    {
      name = "Neptune";
      planetType = "Ice Giant";
      distanceFromSun = 30.07;
      numberOfMoons = 14;
      facts = [
        "Windiest planet in the solar system",
        "Has a deep blue color",
        "Great Dark Spot storm system"
      ];
    },
  ];

  let stars : [Star] = [
    {
      name = "Sun";
      constellation = "N/A";
      distanceLightYears = 0.0000158;
      sizeDescription = "Medium-sized Yellow Dwarf";
      funFact = "Contains 99.86% of the solar system's mass";
    },
    {
      name = "Sirius";
      constellation = "Canis Major";
      distanceLightYears = 8.6;
      sizeDescription = "Brightest star in night sky";
      funFact = "Also known as the Dog Star";
    },
    {
      name = "Betelgeuse";
      constellation = "Orion";
      distanceLightYears = 548.0;
      sizeDescription = "Red Supergiant";
      funFact = "Would engulf Jupiter's orbit if placed at the Sun's position";
    },
    {
      name = "Proxima Centauri";
      constellation = "Centaurus";
      distanceLightYears = 4.24;
      sizeDescription = "Red Dwarf";
      funFact = "Closest known star to the Sun";
    },
    {
      name = "Vega";
      constellation = "Lyra";
      distanceLightYears = 25.0;
      sizeDescription = "Main sequence star";
      funFact = "Was once the pole star";
    },
    {
      name = "Rigel";
      constellation = "Orion";
      distanceLightYears = 863.0;
      sizeDescription = "Blue Supergiant";
      funFact = "One of the most luminous stars visible to the naked eye";
    },
  ];

  let galaxies : [Galaxy] = [
    {
      name = "Milky Way";
      galaxyType = "Barred Spiral";
      distanceMillionsLightYears = 0.0;
      description = "Our home galaxy, contains the Solar System";
    },
    {
      name = "Andromeda";
      galaxyType = "Spiral";
      distanceMillionsLightYears = 2.537;
      description = "Nearest major galaxy to the Milky Way";
    },
    {
      name = "Triangulum";
      galaxyType = "Spiral";
      distanceMillionsLightYears = 3.0;
      description = "Third-largest member of our Local Group";
    },
    {
      name = "Whirlpool";
      galaxyType = "Spiral";
      distanceMillionsLightYears = 23.0;
      description = "Famous for its clearly defined spiral arms";
    },
    {
      name = "Sombrero";
      galaxyType = "Unbarred Spiral";
      distanceMillionsLightYears = 31.1;
      description = "Known for its bright nucleus and dust lane";
    },
  ];

  let spaceFacts : [Text] = [
    "A day on Venus is longer than a year on Venus.",
    "Neutron stars are so dense that a teaspoon would weigh about 6 billion tons.",
    "The largest known galaxy, IC 1101, is 6 million light-years in diameter.",
    "Saturn could float because its density is lower than water.",
    "There are more trees on Earth than stars in the Milky Way.",
    "The observable universe is estimated to be 93 billion light-years in diameter.",
    "A spoonful of a neutron star can weigh about 900 times the mass of the Great Pyramid of Giza.",
    "If two pieces of the same type of metal touch in space, they will bond and be permanently stuck together.",
    "The hottest planet in our solar system is Venus, with surface temperatures over 450°C (840°F).",
    "There is a planet made of diamonds, likely composed of carbon crystallized on the surface.",
    "One million Earths could fit inside the sun.",
    "A full NASA space suit costs about $12 million USD.",
    "Space is not completely silent; some sounds can be detected by instruments.",
    "Astronaut footprints on the moon will remain there for millions of years due to no atmosphere.",
    "There are more atoms in a glass of water than glasses of water in all the oceans on Earth.",
  ];

  public query ({ caller }) func getAllPlanets() : async [Planet] {
    planets;
  };

  public query ({ caller }) func getAllStars() : async [Star] {
    stars;
  };

  public query ({ caller }) func getAllGalaxies() : async [Galaxy] {
    galaxies;
  };

  public query ({ caller }) func getAllSpaceFacts() : async [Text] {
    spaceFacts;
  };
};
