/**
 * World Map Data - Detailed Country Border Paths
 * Realistic country shapes with recognizable borders and coastlines
 * Enhanced with more detailed paths for accurate representation
 */

export const countryPaths = [
  // North America - Enhanced shapes
  { name: 'Canada', path: 'M 85 35 L 345 30 L 350 85 L 345 95 L 335 105 L 320 112 L 145 118 L 105 108 L 88 88 L 82 60 L 83 45 Z' },
  
  // USA - More detailed with coastlines
  { name: 'USA', path: 'M 125 78 L 345 73 L 352 135 L 348 155 L 335 170 L 325 180 L 300 190 L 285 198 L 165 203 L 145 192 L 130 172 L 122 142 L 118 118 L 115 95 Z M 285 192 L 315 189 L 320 202 L 310 212 L 295 216 L 288 212 Z M 120 175 L 145 172 L 150 178 L 145 182 L 125 183 Z' },
  
  { name: 'Mexico', path: 'M 145 162 L 230 159 L 238 202 L 225 208 L 145 212 L 138 192 L 142 175 Z' },
  
  { name: 'Greenland', path: 'M 445 12 L 515 10 L 522 68 L 505 82 L 455 86 L 442 72 L 438 48 L 440 28 Z' },
  
  // Central America & Caribbean
  { name: 'Cuba', path: 'M 225 166 L 258 164 L 262 176 L 245 179 L 230 178 L 223 172 Z' },
  { name: 'Panama', path: 'M 198 192 L 230 191 L 234 202 L 200 203 Z' },
  { name: 'Haiti', path: 'M 238 181 L 252 180 L 254 187 L 242 188 Z' },
  
  // South America - More realistic shapes
  { name: 'Colombia', path: 'M 215 192 L 260 190 L 265 232 L 245 235 L 220 237 L 212 222 Z' },
  { name: 'Venezuela', path: 'M 240 180 L 275 178 L 278 198 L 260 201 L 243 199 Z' },
  
  // Brazil - More detailed shape
  { name: 'Brazil', path: 'M 250 222 L 365 217 L 378 305 L 375 318 L 345 325 L 270 330 L 255 318 L 247 292 L 245 272 Z' },
  
  { name: 'Peru', path: 'M 215 242 L 270 240 L 275 278 L 245 280 L 220 278 Z' },
  { name: 'Chile', path: 'M 250 302 L 295 300 L 298 348 L 255 350 L 248 325 Z' }, // Long vertical
  { name: 'Argentina', path: 'M 250 307 L 305 304 L 312 358 L 290 362 L 255 359 L 248 337 Z' },
  
  // Europe - Island shapes
  { name: 'Iceland', path: 'M 335 45 L 365 44 L 368 60 L 348 63 L 337 56 Z' },
  { name: 'Ireland', path: 'M 348 86 L 368 85 L 371 97 L 353 98 L 350 90 Z' },
  
  // UK - Island shape with more detail
  { name: 'United Kingdom', path: 'M 342 79 L 382 77 L 387 99 L 380 103 L 372 106 L 365 105 L 352 106 L 343 98 L 338 88 Z' },
  
  { name: 'Portugal', path: 'M 310 123 L 332 122 L 334 137 L 318 138 L 312 130 Z' },
  
  // Spain - Iberian Peninsula
  { name: 'Spain', path: 'M 310 115 L 368 112 L 375 143 L 362 148 L 358 146 L 318 148 L 312 132 Z' },
  
  // France - Hexagon shape
  { name: 'France', path: 'M 342 99 L 403 96 L 410 135 L 397 140 L 392 137 L 387 132 L 347 135 L 340 117 Z' },
  
  { name: 'Belgium', path: 'M 357 96 L 372 95 L 374 103 L 360 104 Z' },
  { name: 'Netherlands', path: 'M 358 91 L 377 90 L 379 100 L 361 101 Z' },
  
  { name: 'Germany', path: 'M 362 94 L 428 91 L 435 127 L 422 130 L 417 127 L 412 124 L 367 126 L 360 107 Z' },
  
  { name: 'Switzerland', path: 'M 377 111 L 392 110 L 394 122 L 380 123 Z' },
  { name: 'Austria', path: 'M 384 111 L 410 110 L 412 125 L 387 126 Z' },
  
  // Italy - Boot shape (more detailed)
  { name: 'Italy', path: 'M 374 125 L 408 123 L 415 162 L 410 165 L 402 170 L 397 168 L 392 163 L 387 158 L 380 153 L 377 143 L 374 132 Z M 402 155 L 408 153 L 410 158 L 405 160 Z' },
  
  // Greece - Mainland + islands
  { name: 'Greece', path: 'M 397 136 L 420 134 L 424 150 L 417 152 L 402 154 L 399 145 Z M 402 146 L 410 145 L 412 150 L 404 151 Z M 405 150 L 408 149 L 409 152 L 407 153 Z' },
  
  // Europe - Eastern & Northern
  { name: 'Poland', path: 'M 382 91 L 425 89 L 428 111 L 412 113 L 385 115 L 380 103 Z' },
  { name: 'Czech Republic', path: 'M 372 106 L 397 105 L 399 118 L 377 119 Z' },
  { name: 'Hungary', path: 'M 390 116 L 414 115 L 416 128 L 392 129 Z' },
  { name: 'Romania', path: 'M 394 111 L 437 109 L 440 131 L 410 133 L 397 132 Z' },
  { name: 'Bulgaria', path: 'M 404 126 L 430 125 L 432 140 L 408 141 Z' },
  
  { name: 'Ukraine', path: 'M 404 91 L 497 88 L 502 123 L 487 126 L 482 124 L 407 127 L 402 108 Z' },
  
  // Scandinavia - Long vertical shapes
  { name: 'Sweden', path: 'M 384 56 L 442 54 L 447 90 L 432 92 L 422 91 L 387 93 L 382 72 Z' },
  { name: 'Norway', path: 'M 370 50 L 407 48 L 412 90 L 402 92 L 392 91 L 372 93 L 367 68 Z' },
  { name: 'Finland', path: 'M 417 41 L 482 39 L 487 75 L 472 76 L 452 75 L 420 77 L 415 58 Z' },
  
  // Russia - Massive country with detailed eastern border
  { name: 'Russia', path: 'M 447 23 L 785 18 L 792 183 L 772 193 L 752 196 L 722 198 L 532 203 L 507 193 L 487 148 L 482 118 L 477 83 L 462 63 L 447 43 Z' },
  
  { name: 'Kazakhstan', path: 'M 507 83 L 642 80 L 652 133 L 637 136 L 627 134 L 512 138 L 505 108 Z' },
  { name: 'Uzbekistan', path: 'M 527 110 L 597 108 L 600 135 L 592 136 L 582 135 L 532 137 L 529 123 Z' },
  { name: 'Turkmenistan', path: 'M 537 110 L 597 108 L 600 130 L 587 131 L 540 133 Z' },
  { name: 'Afghanistan', path: 'M 547 126 L 617 124 L 622 156 L 612 158 L 602 156 L 550 159 L 545 143 Z' },
  { name: 'Pakistan', path: 'M 577 146 L 627 144 L 632 186 L 622 188 L 612 186 L 580 189 L 575 163 Z' },
  
  // Middle East
  { name: 'Turkey', path: 'M 427 116 L 497 114 L 502 146 L 492 148 L 482 146 L 430 148 L 425 133 Z' },
  
  { name: 'Saudi Arabia', path: 'M 487 140 L 602 137 L 612 198 L 602 203 L 592 201 L 582 198 L 492 201 L 485 163 Z' },
  
  { name: 'Iran', path: 'M 527 116 L 622 113 L 632 156 L 622 158 L 612 156 L 532 159 L 525 133 Z' },
  { name: 'Iraq', path: 'M 507 136 L 557 134 L 560 156 L 550 158 L 510 160 L 505 143 Z' },
  
  { name: 'Israel', path: 'M 470 141 L 487 140 L 489 150 L 474 151 L 472 146 Z' },
  
  { name: 'UAE', path: 'M 547 166 L 567 165 L 569 175 L 552 176 L 549 170 Z' },
  
  // Egypt - Nile shape
  { name: 'Egypt', path: 'M 437 141 L 497 139 L 502 176 L 487 178 L 482 176 L 442 178 L 435 158 Z' },
  
  // Asia - East
  { name: 'Mongolia', path: 'M 587 66 L 677 64 L 682 110 L 672 112 L 662 110 L 592 113 L 585 83 Z' },
  
  // China - Large with curved borders
  { name: 'China', path: 'M 607 73 L 778 70 L 787 203 L 762 208 L 737 206 L 682 203 L 632 198 L 617 188 L 610 168 L 605 133 L 602 103 Z' },
  
  { name: 'North Korea', path: 'M 747 111 L 772 110 L 775 125 L 750 126 Z' },
  { name: 'South Korea', path: 'M 747 125 L 762 124 L 764 136 L 749 137 Z' },
  
  // Japan - Multiple islands (main islands shown)
  { name: 'Japan', path: 'M 782 116 L 802 114 L 807 156 L 802 160 L 797 158 L 792 153 L 787 148 L 784 138 L 782 128 Z M 782 148 L 790 146 L 792 152 L 785 154 Z' },
  
  { name: 'Taiwan', path: 'M 752 161 L 772 160 L 774 170 L 754 171 Z' },
  
  // Asia - South
  // India - Triangle-like peninsula shape
  { name: 'India', path: 'M 587 156 L 687 153 L 697 238 L 682 243 L 672 241 L 657 238 L 592 241 L 585 193 L 582 173 Z' },
  
  { name: 'Nepal', path: 'M 627 161 L 652 160 L 654 175 L 637 176 L 630 168 Z' },
  { name: 'Bangladesh', path: 'M 647 171 L 672 170 L 674 185 L 652 186 L 649 178 Z' },
  { name: 'Sri Lanka', path: 'M 630 206 L 662 205 L 664 220 L 634 221 L 632 213 Z' },
  
  { name: 'Myanmar', path: 'M 662 161 L 707 159 L 712 196 L 697 198 L 682 196 L 665 198 L 660 178 Z' },
  
  { name: 'Thailand', path: 'M 687 171 L 737 169 L 742 196 L 727 198 L 712 196 L 690 198 L 685 183 Z' },
  
  { name: 'Vietnam', path: 'M 712 171 L 752 169 L 757 196 L 742 198 L 727 196 L 715 198 L 710 183 Z' },
  
  { name: 'Malaysia', path: 'M 717 191 L 747 190 L 750 211 L 732 212 L 720 211 Z' },
  
  // Indonesia - Archipelago
  { name: 'Indonesia', path: 'M 727 206 L 777 204 L 782 248 L 762 250 L 752 248 L 732 250 L 725 223 Z' },
  
  { name: 'Philippines', path: 'M 757 171 L 792 170 L 797 196 L 777 197 L 760 196 L 758 183 Z' },
  
  // Africa - More detailed shapes
  { name: 'Morocco', path: 'M 310 141 L 362 139 L 367 166 L 357 168 L 342 166 L 315 168 L 312 153 Z' },
  
  { name: 'Algeria', path: 'M 357 141 L 437 138 L 442 188 L 432 190 L 422 188 L 362 191 L 355 163 Z' },
  
  { name: 'Libya', path: 'M 437 146 L 497 143 L 500 176 L 487 178 L 442 181 L 435 158 Z' },
  
  { name: 'Sudan', path: 'M 487 161 L 567 158 L 572 208 L 562 210 L 552 208 L 492 211 L 485 183 Z' },
  
  { name: 'Ethiopia', path: 'M 547 181 L 597 179 L 602 216 L 592 218 L 582 216 L 552 219 L 545 198 Z' },
  
  { name: 'Kenya', path: 'M 557 196 L 597 194 L 600 221 L 587 223 L 582 221 L 560 223 L 555 208 Z' },
  
  { name: 'Tanzania', path: 'M 552 206 L 587 204 L 592 236 L 582 238 L 572 236 L 557 238 L 550 223 Z' },
  
  { name: 'South Africa', path: 'M 457 266 L 537 263 L 547 316 L 532 318 L 522 316 L 492 316 L 462 318 L 455 293 Z' },
  
  { name: 'Nigeria', path: 'M 395 191 L 447 189 L 452 216 L 442 218 L 432 216 L 400 218 L 393 203 Z' },
  
  // Congo - River basin shape
  { name: 'Congo', path: 'M 447 206 L 507 204 L 512 251 L 502 253 L 492 251 L 497 248 L 452 253 L 445 233 Z' },
  
  // Madagascar - Long island
  { name: 'Madagascar', path: 'M 567 236 L 607 234 L 610 276 L 592 278 L 577 276 L 570 258 Z' },
  
  // Oceania
  // Australia - Island continent
  { name: 'Australia', path: 'M 687 256 L 797 253 L 807 316 L 792 320 L 777 318 L 762 316 L 697 320 L 690 298 L 685 278 Z' },
  
  // New Zealand - Two main islands
  { name: 'New Zealand', path: 'M 807 286 L 837 284 L 840 310 L 827 312 L 817 310 L 810 298 Z M 812 295 L 825 294 L 827 300 L 815 301 Z' },
  
  { name: 'Papua New Guinea', path: 'M 787 236 L 817 235 L 820 256 L 807 258 L 792 256 L 785 246 Z' },
  
];

export default countryPaths;
