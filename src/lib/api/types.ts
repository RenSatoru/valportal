export interface BaseItem {
  uuid: string;
  displayName: string;
  displayIcon?: string | null;
}

export interface Agent extends BaseItem {
  description?: string;
  developerName?: string;
  role?: {
    uuid: string;
    displayName: string;
    description?: string;
    displayIcon?: string;
  } | null;
  fullPortrait?: string | null;
  bustPortrait?: string | null;
  background?: string | null;
  backgroundGradientColors?: string[];
  abilities?: Array<{
    slot: string;
    displayName: string;
    description?: string;
    displayIcon?: string | null;
  }>;
  isPlayableCharacter?: boolean;
}

export interface Weapon extends BaseItem {
  category?: string;
  defaultSkinUuid?: string;
  shopData?: {
    cost?: number;
    category?: string;
    categoryText?: string;
  } | null;
  weaponStats?: {
    fireRate?: number;
    magazineSize?: number;
    runSpeedMultiplier?: number;
    equipTimeSeconds?: number;
    reloadTimeSeconds?: number;
    damageRanges?: Array<{
      rangeStartMeters: number;
      rangeEndMeters: number;
      headDamage: number;
      bodyDamage: number;
      legDamage: number;
    }>;
  } | null;
  skins?: WeaponSkin[];
}

export interface WeaponSkin extends BaseItem {
  themeUuid?: string;
  contentTierUuid?: string | null;
  assetPath?: string;
  wallpaper?: string | null;
  chromas?: Array<{
    uuid: string;
    displayName: string;
    displayIcon?: string | null;
    fullRender?: string | null;
    swatch?: string | null;
    streamedVideo?: string | null;
    assetPath?: string;
  }>;
  levels?: Array<{
    uuid: string;
    displayName: string;
    levelItem?: string | null;
    displayIcon?: string | null;
    streamedVideo?: string | null;
    assetPath?: string;
  }>;
}

export interface GameMap extends BaseItem {
  narrativeDescription?: string;
  tacticalDescription?: string;
  coordinates?: string;
  splash?: string | null;
  listViewIcon?: string | null;
  mapUrl?: string;
}

export interface PlayerCard extends BaseItem {
  isHiddenIfNotOwned?: boolean;
  themeUuid?: string | null;
  displayIcon?: string | null;
  smallArt?: string | null;
  wideArt?: string | null;
  largeArt?: string | null;
}

export interface Spray extends BaseItem {
  category?: string | null;
  themeUuid?: string | null;
  fullIcon?: string | null;
  fullTransparentIcon?: string | null;
  animationPng?: string | null;
  animationGif?: string | null;
}

export interface Buddy extends BaseItem {
  isHiddenIfNotOwned?: boolean;
  themeUuid?: string | null;
  levels?: Array<{ uuid: string; charmLevel: number; displayName: string; displayIcon?: string | null }>;
}

export interface PlayerTitle extends BaseItem {
  titleText?: string | null;
  isHiddenIfNotOwned?: boolean;
}

export interface Season extends BaseItem {
  type?: string | null;
  startTime?: string;
  endTime?: string;
  parentUuid?: string | null;
}
