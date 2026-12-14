import { Point, Circle, Rectangle, Triangle } from '../easel/Shape.js';

const map = [
    {
        "x": 1950,
        "y": 1700,
        "w": -825,
        "h": 1250,
        "class": "Triangle"
    },
    {
        "x": 1025,
        "y": 2844,
        "w": 100,
        "h": 106,
        "class": "Triangle"
    },
    {
        "x": 538,
        "y": 2813,
        "w": 418,
        "h": 185,
        "class": "Triangle"
    },
    {
        "x": 956,
        "y": 2942,
        "w": 67,
        "h": 56,
        "class": "Rectangle"
    },
    {
        "x": 1097,
        "y": 2919,
        "w": -73,
        "h": 80,
        "class": "Triangle"
    },
    {
        "x": 368,
        "y": 2646,
        "w": 53,
        "h": 135,
        "class": "Triangle"
    },
    {
        "x": 501,
        "y": 2791,
        "w": 47,
        "h": 24,
        "class": "Rectangle"
    },
    {
        "x": 420,
        "y": 2782,
        "w": 81,
        "h": 34,
        "class": "Triangle"
    },
    {
        "x": 478,
        "y": 1639,
        "w": 549,
        "h": 40,
        "class": "Rectangle"
    },
    {
        "x": 1027,
        "y": 1639,
        "w": 350,
        "h": 61,
        "class": "Rectangle"
    },
    {
        "x": 503,
        "y": 1785,
        "w": 128,
        "h": -105,
        "class": "Triangle"
    },
    {
        "x": 412,
        "y": 1979,
        "w": 100,
        "h": 383,
        "class": "Rectangle"
    },
    {
        "x": 412,
        "y": 1979,
        "w": 93,
        "h": -195,
        "class": "Triangle"
    },
    {
        "x": 368,
        "y": 2573,
        "w": 61,
        "h": -338,
        "class": "Triangle"
    },
    {
        "x": 369,
        "y": 2572,
        "w": 60,
        "h": 74,
        "class": "Rectangle"
    },
    {
        "x": 1151,
        "y": 3373,
        "w": 87,
        "h": 101,
        "class": "Triangle"
    },
    {
        "x": 1431,
        "y": 3489,
        "r": 63,
        "class": "Circle"
    },
    {
        "x": 2195,
        "y": 1629,
        "w": 434,
        "h": -646,
        "class": "Triangle"
    },
    {
        "x": 2729,
        "y": 952,
        "w": 184,
        "h": 60,
        "class": "Rectangle"
    },
    {
        "x": 2626,
        "y": 984,
        "w": 103,
        "h": -32,
        "class": "Triangle"
    },
    {
        "x": 3297,
        "y": 1004,
        "w": 171,
        "h": 78,
        "class": "Rectangle"
    },
    {
        "x": 3348,
        "y": 1005,
        "w": -434,
        "h": -53,
        "class": "Triangle"
    },
    {
        "x": 3596,
        "y": 1098,
        "w": -127,
        "h": -94,
        "class": "Triangle"
    },
    {
        "x": 3596,
        "y": 1211,
        "w": -89,
        "h": 343,
        "class": "Triangle"
    },
    {
        "x": 3485,
        "y": 1099,
        "w": 110,
        "h": 112,
        "class": "Rectangle"
    },
    {
        "x": 2628,
        "y": 1551,
        "w": 867,
        "h": 77,
        "class": "Rectangle"
    },
    {
        "x": 1153,
        "y": 3260,
        "w": 343,
        "h": -524,
        "class": "Triangle"
    },
    {
        "x": 1482,
        "y": 2756,
        "w": 264,
        "h": -405,
        "class": "Triangle"
    },
    {
        "x": 1730,
        "y": 2373,
        "w": 437,
        "h": -664,
        "class": "Triangle"
    },
    {
        "x": 4046,
        "y": 386,
        "r": 172,
        "class": "Circle"
    },
    {
        "x": 2172,
        "y": 1694,
        "w": 1327,
        "h": 29,
        "class": "Rectangle"
    },
    {
        "x": 3499,
        "y": 1723,
        "w": -132,
        "h": 153,
        "class": "Triangle"
    },
    {
        "x": 3370,
        "y": 1873,
        "w": -233,
        "h": 107,
        "class": "Triangle"
    },
    {
        "x": 3148,
        "y": 1970,
        "w": -178,
        "h": 209,
        "class": "Triangle"
    },
    {
        "x": 3839,
        "y": 183,
        "r": 229,
        "class": "Circle"
    },
    {
        "x": 2807,
        "y": 2116,
        "w": 163,
        "h": 63,
        "class": "Rectangle"
    },
    {
        "x": 2823,
        "y": 2173,
        "w": -575,
        "h": 219,
        "class": "Triangle"
    },
    {
        "x": 2280,
        "y": 2379,
        "w": -293,
        "h": 179,
        "class": "Triangle"
    },
    {
        "x": 1899,
        "y": 2658,
        "w": -146,
        "h": 120,
        "class": "Triangle"
    },
    {
        "x": 1867,
        "y": 2647,
        "w": -242,
        "h": 255,
        "class": "Triangle"
    },
    {
        "x": 1636,
        "y": 2878,
        "w": -144,
        "h": 401,
        "class": "Triangle"
    },
    {
        "x": 1398,
        "y": 3257,
        "w": 96,
        "h": 239,
        "class": "Rectangle"
    },
    {
        "x": 1238,
        "y": 3473,
        "w": 192,
        "h": 77,
        "class": "Triangle"
    },
    {
        "x": 999,
        "y": 2894,
        "r": 20,
        "class": "Circle"
    },
    {
        "x": 1152,
        "y": 3260,
        "w": 91,
        "h": 112,
        "class": "Rectangle"
    },
    {
        "x": 3103,
        "y": 217,
        "w": 582,
        "h": 80,
        "class": "Triangle"
    },
    {
        "x": 3979,
        "y": 527,
        "w": 84,
        "h": 313,
        "class": "Rectangle"
    },
    {
        "x": 3909,
        "y": 959,
        "w": 82,
        "h": -204,
        "class": "Triangle"
    },
    {
        "x": 3832,
        "y": 1250,
        "w": 123,
        "h": -321,
        "class": "Triangle"
    },
    {
        "x": 3909,
        "y": 959,
        "w": 80,
        "h": 98,
        "class": "Rectangle"
    },
    {
        "x": 3715,
        "y": 1463,
        "w": 130,
        "h": -239,
        "class": "Triangle"
    },
    {
        "x": 3716,
        "y": 1462,
        "w": 128,
        "h": 150,
        "class": "Rectangle"
    },
    {
        "x": 3712,
        "y": 1708,
        "w": 79,
        "h": 137,
        "class": "Triangle"
    },
    {
        "x": 3790,
        "y": 1841,
        "w": 128,
        "h": 102,
        "class": "Triangle"
    },
    {
        "x": 3918,
        "y": 1848,
        "w": 177,
        "h": 95,
        "class": "Rectangle"
    },
    {
        "x": 3838,
        "y": 1598,
        "w": 81,
        "h": 120,
        "class": "Rectangle"
    },
    {
        "x": 3792,
        "y": 1708,
        "w": 127,
        "h": 46,
        "class": "Rectangle"
    },
    {
        "x": 3108,
        "y": 217,
        "w": 147,
        "h": -219,
        "class": "Triangle"
    },
    {
        "x": 3085,
        "y": -1,
        "w": -79,
        "h": 121,
        "class": "Triangle"
    },
    {
        "x": 3009,
        "y": 116,
        "w": -97,
        "h": 47,
        "class": "Triangle"
    },
    {
        "x": 2918,
        "y": 155,
        "w": -56,
        "h": 75,
        "class": "Triangle"
    },
    {
        "x": 2868,
        "y": 225,
        "w": -344,
        "h": 129,
        "class": "Triangle"
    },
    {
        "x": 2481,
        "y": 346,
        "w": -156,
        "h": 139,
        "class": "Triangle"
    },
    {
        "x": 2450,
        "y": 300,
        "w": 74,
        "h": 54,
        "class": "Rectangle"
    },
    {
        "x": 2326,
        "y": 483,
        "w": -81,
        "h": 40,
        "class": "Triangle"
    },
    {
        "x": 1781,
        "y": 446,
        "r": 195,
        "class": "Circle"
    },
    {
        "x": 1960,
        "y": 471,
        "w": 285,
        "h": 53,
        "class": "Rectangle"
    },
    {
        "x": 1696,
        "y": 636,
        "w": -147,
        "h": 89,
        "class": "Triangle"
    },
    {
        "x": 1680,
        "y": 619,
        "w": 129,
        "h": 20,
        "class": "Rectangle"
    },
    {
        "x": 1358,
        "y": 675,
        "w": 191,
        "h": 52,
        "class": "Rectangle"
    },
    {
        "x": 1423,
        "y": 727,
        "w": -232,
        "h": 126,
        "class": "Triangle"
    },
    {
        "x": 1025,
        "y": 840,
        "w": -90,
        "h": 84,
        "class": "Triangle"
    },
    {
        "x": 992,
        "y": 771,
        "w": 198,
        "h": 81,
        "class": "Rectangle"
    },
    {
        "x": 944,
        "y": 920,
        "w": -277,
        "h": 78,
        "class": "Triangle"
    },
    {
        "x": 579,
        "y": 945,
        "w": 88,
        "h": 55,
        "class": "Rectangle"
    },
    {
        "x": 591,
        "y": 999,
        "w": -209,
        "h": 194,
        "class": "Triangle"
    },
    {
        "x": 426,
        "y": 1136,
        "w": -167,
        "h": 533,
        "class": "Triangle"
    },
    {
        "x": 222,
        "y": 1611,
        "w": 29,
        "h": 266,
        "class": "Rectangle"
    },
    {
        "x": 252,
        "y": 1866,
        "w": -54,
        "h": 120,
        "class": "Triangle"
    },
    {
        "x": 173,
        "y": 1917,
        "w": 46,
        "h": 1737,
        "class": "Rectangle"
    },
    {
        "x": 144,
        "y": 3653,
        "r": 75,
        "class": "Circle"
    },
    {
        "x": 324,
        "y": 3947,
        "w": -173,
        "h": -249,
        "class": "Triangle"
    },
    {
        "x": 453,
        "y": 4015,
        "w": -47,
        "h": 79,
        "class": "Triangle"
    },
    {
        "x": 450,
        "y": 4016,
        "w": -152,
        "h": -83,
        "class": "Triangle"
    },
    {
        "x": 576,
        "y": 4093,
        "w": 38,
        "h": -61,
        "class": "Triangle"
    },
    {
        "x": 614,
        "y": 4033,
        "w": 537,
        "h": 62,
        "class": "Rectangle"
    },
    {
        "x": 1088,
        "y": 4037,
        "w": 548,
        "h": -82,
        "class": "Triangle"
    },
    {
        "x": 1584,
        "y": 3971,
        "w": 411,
        "h": -186,
        "class": "Triangle"
    },
    {
        "x": 1891,
        "y": 3842,
        "w": 267,
        "h": -233,
        "class": "Triangle"
    },
    {
        "x": 2152,
        "y": 3620,
        "w": 126,
        "h": -60,
        "class": "Triangle"
    },
    {
        "x": 2186,
        "y": 3582,
        "w": 387,
        "h": 42,
        "class": "Rectangle"
    },
    {
        "x": 2576,
        "y": 3609,
        "w": -147,
        "h": -49,
        "class": "Triangle"
    },
    {
        "x": 2746,
        "y": 3841,
        "w": -108,
        "h": -202,
        "class": "Triangle"
    },
    {
        "x": 3148,
        "y": 3947,
        "w": -423,
        "h": -116,
        "class": "Triangle"
    },
    {
        "x": 3101,
        "y": 3938,
        "w": 522,
        "h": 79,
        "class": "Rectangle"
    },
    {
        "x": 3299,
        "y": 3959,
        "w": 410,
        "h": -120,
        "class": "Triangle"
    },
    {
        "x": 3649,
        "y": 3876,
        "w": 163,
        "h": -152,
        "class": "Triangle"
    },
    {
        "x": 3775,
        "y": 3761,
        "w": 131,
        "h": -305,
        "class": "Triangle"
    },
    {
        "x": 3892,
        "y": 3480,
        "w": 140,
        "h": -360,
        "class": "Triangle"
    },
    {
        "x": 3943,
        "y": 2666,
        "w": 153,
        "h": 503,
        "class": "Rectangle"
    },
    {
        "x": 3943,
        "y": 2668,
        "w": 79,
        "h": -244,
        "class": "Triangle"
    },
    {
        "x": 4021,
        "y": 2420,
        "w": 73,
        "h": 132,
        "class": "Rectangle"
    },
    {
        "x": 4092,
        "y": 1876,
        "w": 50,
        "h": 548,
        "class": "Rectangle"
    },
    {
        "x": 3000,
        "y": -204,
        "w": 86,
        "h": 203,
        "class": "Rectangle"
    },
    {
        "x": 3253,
        "y": -199,
        "w": 146,
        "h": 271,
        "class": "Rectangle"
    },
    {
        "x": 3001,
        "y": -258,
        "w": 397,
        "h": 59,
        "class": "Rectangle"
    },
    {
        "x": 341,
        "y": 4035,
        "w": 66,
        "h": 189,
        "class": "Rectangle"
    },
    {
        "x": 574,
        "y": 4093,
        "w": 96,
        "h": 183,
        "class": "Rectangle"
    },
    {
        "x": 329,
        "y": 4217,
        "w": 307,
        "h": 59,
        "class": "Rectangle"
    },
    {
        "x": 1328,
        "y": 3484,
        "w": 128,
        "h": 140,
        "class": "Rectangle"
    },
    {
        "x": 1357,
        "y": 3606,
        "w": 76,
        "h": 34,
        "class": "Rectangle"
    },
    {
        "x": 1329,
        "y": 3887,
        "w": 128,
        "h": 126,
        "class": "Rectangle"
    },
    {
        "x": 1324,
        "y": 3974,
        "w": 7,
        "h": 48,
        "class": "Rectangle"
    },
    {
        "x": 1457,
        "y": 3921,
        "w": 119,
        "h": 37,
        "class": "Rectangle"
    },
    {
        "x": 1575,
        "y": 3923,
        "w": 419,
        "h": -349,
        "class": "Triangle"
    },
    {
        "x": 1995,
        "y": 3573,
        "w": 194,
        "h": 37,
        "class": "Rectangle"
    },
    {
        "x": 2565,
        "y": 3572,
        "w": 96,
        "h": 26,
        "class": "Rectangle"
    },
    {
        "x": 2278,
        "y": 3560,
        "w": 152,
        "h": 47,
        "class": "Rectangle"
    },
    {
        "x": 2986,
        "y": 3851,
        "w": -325,
        "h": -279,
        "class": "Triangle"
    },
    {
        "x": 2957,
        "y": 3846,
        "w": 152,
        "h": 48,
        "class": "Rectangle"
    },
    {
        "x": 3106,
        "y": 3684,
        "w": 214,
        "h": 229,
        "class": "Rectangle"
    },
    {
        "x": 3318,
        "y": 3850,
        "w": 148,
        "h": 42,
        "class": "Rectangle"
    },
    {
        "x": 3466,
        "y": 3849,
        "w": 418,
        "h": -353,
        "class": "Triangle"
    },
    {
        "x": 3881,
        "y": 3190,
        "w": 47,
        "h": 312,
        "class": "Rectangle"
    },
    {
        "x": 3880,
        "y": 3190,
        "w": 99,
        "h": -94,
        "class": "Triangle"
    },
    {
        "x": 3871,
        "y": 2470,
        "w": 132,
        "h": 112,
        "class": "Triangle"
    },
    {
        "x": 3872,
        "y": 1963,
        "w": 133,
        "h": 508,
        "class": "Rectangle"
    },
    {
        "x": 3626,
        "y": 1890,
        "w": 127,
        "h": 119,
        "class": "Rectangle"
    },
    {
        "x": 3872,
        "y": 1963,
        "w": 56,
        "h": -55,
        "class": "Triangle"
    },
    {
        "x": 3747,
        "y": 1975,
        "w": 143,
        "h": 14,
        "class": "Rectangle"
    },
    {
        "x": 3299,
        "y": 1890,
        "w": 127,
        "h": 119,
        "class": "Rectangle"
    },
    {
        "x": 3315,
        "y": 1991,
        "w": -444,
        "h": 371,
        "class": "Triangle"
    },
    {
        "x": 2461,
        "y": 2289,
        "w": 410,
        "h": 73,
        "class": "Rectangle"
    },
    {
        "x": 2482,
        "y": 2345,
        "w": -380,
        "h": 322,
        "class": "Triangle"
    },
    {
        "x": 1885,
        "y": 2624,
        "w": 217,
        "h": 43,
        "class": "Rectangle"
    },
    {
        "x": 1751,
        "y": 2758,
        "w": 7,
        "h": 85,
        "class": "Rectangle"
    },
    {
        "x": 1741,
        "y": 2846,
        "w": 179,
        "h": 335,
        "class": "Rectangle"
    },
    {
        "x": 1968,
        "y": 2846,
        "w": 180,
        "h": 335,
        "class": "Rectangle"
    },
    {
        "x": 1922,
        "y": 2880,
        "w": 44,
        "h": 247,
        "class": "Rectangle"
    },
    {
        "x": 2318,
        "y": 2665,
        "w": 368,
        "h": 512,
        "class": "Rectangle"
    },
    {
        "x": 2258,
        "y": 2714,
        "w": 61,
        "h": 463,
        "class": "Rectangle"
    },
    {
        "x": 2255,
        "y": 2760,
        "w": 5,
        "h": 417,
        "class": "Rectangle"
    },
    {
        "x": 2258,
        "y": 2714,
        "w": 59,
        "h": -49,
        "class": "Triangle"
    },
    {
        "x": 2685,
        "y": 2664,
        "w": 37,
        "h": 25,
        "class": "Rectangle"
    },
    {
        "x": 2799,
        "y": 2729,
        "w": -77,
        "h": -66,
        "class": "Triangle"
    },
    {
        "x": 2775,
        "y": 2729,
        "w": 28,
        "h": 284,
        "class": "Rectangle"
    },
    {
        "x": 2759,
        "y": 3006,
        "w": 128,
        "h": 132,
        "class": "Rectangle"
    },
    {
        "x": 2681,
        "y": 3092,
        "w": 88,
        "h": 30,
        "class": "Rectangle"
    },
    {
        "x": 3117,
        "y": 2657,
        "w": 178,
        "h": 335,
        "class": "Rectangle"
    },
    {
        "x": 3366,
        "y": 2658,
        "w": 179,
        "h": 334,
        "class": "Rectangle"
    },
    {
        "x": 3614,
        "y": 2657,
        "w": 179,
        "h": 334,
        "class": "Rectangle"
    },
    {
        "x": 3132,
        "y": 2466,
        "w": 649,
        "h": 9,
        "class": "Rectangle"
    },
    {
        "x": 1455,
        "y": 3589,
        "w": 121,
        "h": 20,
        "class": "Rectangle"
    },
    {
        "x": 1749,
        "y": 3463,
        "w": -173,
        "h": 145,
        "class": "Triangle"
    },
    {
        "x": 1715,
        "y": 3171,
        "w": 37,
        "h": 293,
        "class": "Rectangle"
    },
    {
        "x": 3125,
        "y": 2466,
        "w": 7,
        "h": 201,
        "class": "Rectangle"
    },
    {
        "x": 3774,
        "y": 2475,
        "w": 7,
        "h": 184,
        "class": "Rectangle"
    }
];

function getShapeMap() {
    const shapes = [];

    for (const shape of map) {
        let newShape;

        if (shape.class == "Rectangle") {
            newShape = new Rectangle(shape.x, shape.y, shape.w, shape.h);
        }
        if (shape.class == "Circle") {
            newShape = new Circle(shape.x, shape.y, shape.r);
        }
        if (shape.class == "Triangle") {
            newShape = new Triangle(shape.x, shape.y, shape.w, shape.h);
        }

        shapes.push(newShape);
    }

    return shapes;
}

export default getShapeMap; 
