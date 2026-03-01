import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Galaxy {
    galaxyType: string;
    distanceMillionsLightYears: number;
    name: string;
    description: string;
}
export interface Star {
    sizeDescription: string;
    constellation: string;
    name: string;
    distanceLightYears: number;
    funFact: string;
}
export interface Planet {
    planetType: string;
    name: string;
    numberOfMoons: bigint;
    distanceFromSun: number;
    facts: Array<string>;
}
export interface backendInterface {
    getAllGalaxies(): Promise<Array<Galaxy>>;
    getAllPlanets(): Promise<Array<Planet>>;
    getAllSpaceFacts(): Promise<Array<string>>;
    getAllStars(): Promise<Array<Star>>;
}
