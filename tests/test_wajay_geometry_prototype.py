import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
HTML_PATH = ROOT / "prototypes" / "wajay-validation" / "geometry" / "index.html"


class WajayGeometryPrototypeTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = HTML_PATH.read_text(encoding="utf-8")

    def test_uses_own_three_dimensional_geometry(self):
        self.assertIn("three@0.128.0", self.html)
        self.assertIn("THREE.ExtrudeGeometry", self.html)
        self.assertIn("THREE.InstancedMesh", self.html)
        self.assertIn("createFacadeDetails", self.html)

    def test_builds_roads_and_buildings_from_osm_geometry(self):
        self.assertIn("overpass-api.de/api/interpreter", self.html)
        self.assertIn('way["building"]', self.html)
        self.assertIn('way["highway"]', self.html)
        self.assertIn("out body geom", self.html)

    def test_does_not_use_a_cartographic_tile_layer_as_the_scene(self):
        lower = self.html.lower()
        self.assertNotIn("maplibre", lower)
        self.assertNotIn("tiles.openfreemap.org", lower)
        self.assertNotIn('type="module"', lower)

    def test_approximate_visual_details_are_disclosed(self):
        lower = self.html.lower()
        self.assertIn("aproximados", lower)
        self.assertIn("vegetación", lower)
        self.assertIn("openstreetmap", lower)
        self.assertIn("odbl", lower)


if __name__ == "__main__":
    unittest.main()
