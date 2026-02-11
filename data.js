var APP_DATA = {
  "scenes": [
    {
      "id": "0-dji_fly_20260211_124834_16_1770781857381_pano_optimized",
      "name": "dji_fly_20260211_124834_16_1770781857381_pano_optimized",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.224512998958396,
        "pitch": 1.0230192118240247,
        "fov": 1.1899125648089124
      },
      "linkHotspots": [
        {
          "yaw": 1.9846994863323957,
          "pitch": 0.6557731630270283,
          "rotation": 12.566370614359176,
          "target": "1-sa"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 1.7232555105157479,
          "pitch": 1.1342472919604205,
          "title": "횡단보도",
          "text": "무단횡단 하지마라"
        }
      ]
    },
    {
      "id": "1-sa",
      "name": "sa",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 240,
      "initialViewParameters": {
        "yaw": 0.20101966099440283,
        "pitch": 0.8111235590152788,
        "fov": 1.3116418928398474
      },
      "linkHotspots": [
        {
          "yaw": 0.3500087655799611,
          "pitch": 0.5959068242739374,
          "rotation": 0,
          "target": "0-dji_fly_20260211_124834_16_1770781857381_pano_optimized"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": true
  }
};
