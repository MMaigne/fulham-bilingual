"""Build the browser-ready map from a Natural Earth 1:50m countries GeoJSON."""
import json
import sys
from pathlib import Path

WEST, SOUTH, EAST, NORTH = -27, 33, 51, 72
WIDTH, HEIGHT = 900, 640


def svg_path(ring):
    if (max(lon for lon, _ in ring) < WEST or min(lon for lon, _ in ring) > EAST or
            max(lat for _, lat in ring) < SOUTH or min(lat for _, lat in ring) > NORTH):
        return ''
    points = [
        (round((lon - WEST) * WIDTH / (EAST - WEST), 1),
         round((NORTH - lat) * HEIGHT / (NORTH - SOUTH), 1))
        for lon, lat in ring[:-1]
    ]
    return 'M' + ' '.join(f'{x:g},{y:g}' for x, y in points) + 'Z'


def main(source):
    shapes = json.loads(Path(source).read_text())['features']
    paths = {}
    for shape in shapes:
        geometry = shape['geometry']
        polygons = geometry['coordinates']
        if geometry['type'] == 'Polygon':
            polygons = [polygons]
        path = ''.join(svg_path(ring) for polygon in polygons for ring in polygon)
        if path:
            info = shape['properties']
            code = info['ISO_A2_EH'].lower()
            if info['ADMIN'] == 'Northern Cyprus':
                code = 'cy'
            paths[code] = paths.get(code, '') + path

    target = Path(__file__).resolve().parents[1] / 'games/europe/geometry.js'
    target.write_text(
        '// Generated from Natural Earth by tools/build_europe_map.py.\n'
        f'export const bounds = {json.dumps([WEST, SOUTH, EAST, NORTH])};\n'
        f'export const dimensions = {json.dumps([WIDTH, HEIGHT])};\n'
        'export const paths = ' + json.dumps(paths, indent=2, sort_keys=True) + ';\n',
        encoding='utf-8',
    )


if __name__ == '__main__':
    main(sys.argv[1])
