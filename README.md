# Car Tag
A networked browser game- bumper cars with friends!

Invite users to lobbies with separated context. Each lobby can be customized with a different ruleset and coordinates the physics and state between connected clients.

## Technical Implementation
* Hosted on Azure but designed to be cloud portable.
* Leverages Easel, my personal solutions library - [aidanbeck.com/easel](https://aidanbeck.com/easel).
* Made from scratch. No external libraries (besides Easel and WS), no AI (this would disqualify the project from competitions such as the GMTK game jam). The primary goal of CarTag is personal learning and skill development.

## Feature Road (haha) map
* [x] Render 3D Voxel Layers
* [x] 2D Physics Networking
* [x] Crash Reaction
* [x] World Collision Handling
* [x] Mobile Controls
* [x] Tagging & Gameplay Rules
* [x] Client Side Prediction for Car-World Collisions
* [x] Fix Debug Shape Rendering
* [x] Prevent Tagbacks
* [x] Fix Triangle collision edge case
* [x] Encapsulate Car.js methods regarding api.js
* [x] Re-work shared module state & parameter architecture

* Enforce arrow blueprint architecture
 - Car only calls on TagMan. not TagMes, not Chat, nothing else
 - TagMes only calls on TagMan, and only TagMan can call TagMes.
  - TagMes is only a router of information- no logic. Take input, send json packets. Take json packets, send input.
 - TagMan has methods to control events and call Chat

 - Nothing calls render. Render extracts state from TagMan's Chat and Cars and Level

* Level Class: shape map, layout editing, eventually things like zones.
 - shapeMap is an asset (loaded as json?)

* UI Class - see physical notes

* Rulesets: Tag, Zombie, CTF
* Particle effects
* Fix slower physics on mobile
* Polish Mobile UI
* Fine Tune Driving Physics
* Server Loading Screen
* Driving & Collision sounds

* Server Lobbies & Invites
* Select username & stackModel
* Select map & ruleset
* Tutorial
* Maps
* StackModels

## Deployment Notes
* cd tag
* zip -r ../tag-server.zip . -x "node_modules/*" ".git/*"
* Upload ZIP in Azure deployment center
