import {
  boolean,
  customType,
  doublePrecision,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const maneuverTypeEnum = pgEnum("maneuver_type", [
  "sail",
  "tack",
  "gybe",
  "motor",
]);

/*
  Vessel polar speed table:
 */
export type PolarData = Record<string, Record<string, number>>;

export type GeoJsonGeometry =
  | { type: "Point"; coordinates: [number, number] }
  | { type: "LineString"; coordinates: [number, number][] }
  | { type: "MultiPolygon"; coordinates: [number, number][][][] };

export interface GeoJsonFeatureCollection {
  type: "FeatureCollection";
  features: Array<{
    type: "Feature";
    geometry: GeoJsonGeometry;
    properties: Record<string, unknown>;
  }>;
}

/*
 * PostGIS geometry column helpers
 */
function postgisGeometry(sqlType: string) {
  return customType<{ data: string; driverData: string }>({
    dataType() {
      return sqlType;
    },
  });
}

export const geometryPoint = (name: string) =>
  postgisGeometry("geometry(Point, 4326)")(name);

export const geometryLineString = (name: string) =>
  postgisGeometry("geometry(LineString, 4326)")(name);

export const geometryMultiPolygon = (name: string) =>
  postgisGeometry("geometry(MultiPolygon, 4326)")(name);



export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});



export const crewProfiles = pgTable("crew_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  profileName: varchar("profile_name", { length: 120 }).notNull(),
  experienceLevel: varchar("experience_level", { length: 50 }).notNull(),
  crewSize: integer("crew_size").notNull(),
  maxWindKnots: doublePrecision("max_wind_knots").notNull(),
  maxWaveMeters: doublePrecision("max_wave_meters").notNull(),
  nightSailingAllowed: boolean("night_sailing_allowed").default(true).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});



export const vessels = pgTable("vessels", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 120 }).notNull(),
  vesselType: varchar("vessel_type", { length: 80 }).notNull(),
  lengthMeters: doublePrecision("length_meters").notNull(),
  draftMeters: doublePrecision("draft_meters").notNull(),
  beamMeters: doublePrecision("beam_meters").notNull(),
  polarData: jsonb("polar_data").$type<PolarData>().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});



export const routes = pgTable("routes", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  vesselId: uuid("vessel_id")
    .notNull()
    .references(() => vessels.id, { onDelete: "restrict" }),
  crewProfileId: uuid("crew_profile_id").references(() => crewProfiles.id, {
    onDelete: "set null",
  }),
  name: varchar("name", { length: 160 }).notNull(),
  departureTime: timestamp("departure_time", { withTimezone: true }).notNull(),
  estimatedArrivalTime: timestamp("estimated_arrival_time", {
    withTimezone: true,
  }),
  originGeom: geometryPoint("origin_geom").notNull(),
  destinationGeom: geometryPoint("destination_geom").notNull(),
  routeGeom: geometryLineString("route_geom"),
  pathGeojson: jsonb("path_geojson").$type<GeoJsonFeatureCollection>(),
  isochronesGeojson: jsonb("isochrones_geojson").$type<GeoJsonFeatureCollection>(),
  totalDistanceNm: doublePrecision("total_distance_nm"),
  status: varchar("status", { length: 32 }).default("planned").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});



export const routeWaypoints = pgTable("route_waypoints", {
  id: uuid("id").defaultRandom().primaryKey(),
  routeId: uuid("route_id")
    .notNull()
    .references(() => routes.id, { onDelete: "cascade" }),
  sequenceOrder: integer("sequence_order").notNull(),
  pointGeom: geometryPoint("point_geom").notNull(),
  eta: timestamp("eta", { withTimezone: true }),
  expectedTwsKnots: doublePrecision("expected_tws_knots"),
  expectedTwaDeg: doublePrecision("expected_twa_deg"),
  targetSpeedKnots: doublePrecision("target_speed_knots"),
  maneuver: maneuverTypeEnum("maneuver").default("sail").notNull(),
});



export const vesselLiveStatus = pgTable("vessel_live_status", {
  id: uuid("id").defaultRandom().primaryKey(),
  vesselId: uuid("vessel_id")
    .notNull()
    .unique()
    .references(() => vessels.id, { onDelete: "cascade" }),
  currentPosGeom: geometryPoint("current_pos_geom").notNull(),
  sogKnots: doublePrecision("sog_knots").notNull(),
  cogDeg: doublePrecision("cog_deg").notNull(),
  headingDeg: doublePrecision("heading_deg"),
  windSpeedKnots: doublePrecision("wind_speed_knots"),
  windAngleDeg: doublePrecision("wind_angle_deg"),
  isAnchored: boolean("is_anchored").default(false).notNull(),
  recordedAt: timestamp("recorded_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});



export const mapHazards = pgTable(
  "map_hazards",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 160 }).notNull(),
    hazardType: varchar("hazard_type", { length: 64 }).notNull(),
    minDepthMeters: doublePrecision("min_depth_meters").notNull(),
    severity: varchar("severity", { length: 32 }).default("high").notNull(),
    source: varchar("source", { length: 120 }),
    polygonGeom: geometryMultiPolygon("polygon_geom").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("map_hazards_polygon_geom_gist_idx").using("gist", table.polygonGeom),
  ]
);