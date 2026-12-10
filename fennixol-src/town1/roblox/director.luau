-- fennixol "In this town" shoot, client-only director for Roblox Studio playtests.
-- Everything here is local to the playtest client: nothing is saved to the place.
-- Film time t drives everything (camera, actors, props), so any frame can be shown again
-- and slow-motion recording (later sped up) stays exact.
-- Control: workspace attributes FilmHold (number) shows one frame; FilmA/FilmB/FilmSpeed/FilmStart run a range.

local RS = game:GetService("RunService")
local Lighting = game:GetService("Lighting")
local Players = game:GetService("Players")
local RepS = game:GetService("ReplicatedStorage")
local player = Players.LocalPlayer
local cam = workspace.CurrentCamera
local T = ... -- timing table { S = {...}, flash = n, beeps = {...}, shoe = n }

local old = workspace:FindFirstChild("FilmSet")
if old then old:Destroy() end
pcall(function() RS:UnbindFromRenderStep("FilmDirector") end)
local set = Instance.new("Folder"); set.Name = "FilmSet"; set.Parent = workspace

local V3, CF = Vector3.new, CFrame.new
local function rgb(r, g, b) return Color3.fromRGB(r, g, b) end
local GOLD, PURPLE, GREY, WHITE, RED = rgb(255, 205, 50), rgb(175, 95, 255), rgb(170, 170, 175), rgb(255, 255, 255), rgb(255, 70, 70)
local function clamp01(x) return math.clamp(x, 0, 1) end
local function prog(t, a, b) return clamp01((t - a) / (b - a)) end
local function smooth(x) return x * x * (3 - 2 * x) end
local function outBack(x) local c = 1.70158; local y = x - 1; return 1 + (c + 1) * y * y * y + c * y * y end
local function lerp(a, b, x) return a + (b - a) * x end
local FAR = CF(0, -600, 0)

-- ground height on the sand
local rayParams = RaycastParams.new(); rayParams.FilterDescendantsInstances = { set, player.Character }; rayParams.FilterType = Enum.RaycastFilterType.Exclude
local function groundY(x, z)
	local hit = workspace:Raycast(V3(x, 60, z), V3(0, -120, 0), rayParams)
	return hit and hit.Position.Y or 0
end
local G = groundY(0, -45)

----------------------------------------------------------------------
-- parts
----------------------------------------------------------------------
local function part(props, parent)
	local p = Instance.new("Part")
	p.Anchored = true; p.CanCollide = false; p.CanQuery = false; p.CanTouch = false; p.CastShadow = true
	p.Material = Enum.Material.SmoothPlastic; p.TopSurface = Enum.SurfaceType.Smooth; p.BottomSurface = Enum.SurfaceType.Smooth
	for k, v in props do p[k] = v end
	p.Parent = parent or set
	return p
end
-- a model of parts described relative to its own origin; moved with place(model, cframe)
local function build(name, pieces)
	local m = { name = name, parts = {}, scale = 1 }
	local folder = Instance.new("Model"); folder.Name = name; folder.Parent = set
	for _, pc in pieces do
		local p = part({ Size = pc.size, Color = pc.color, Material = pc.mat or Enum.Material.SmoothPlastic, Shape = pc.shape or Enum.PartType.Block, Transparency = pc.tr or 0, CFrame = FAR, CastShadow = pc.shadow ~= false }, folder)
		if pc.light then local l = Instance.new("PointLight"); l.Color = pc.light; l.Range = pc.range or 12; l.Brightness = pc.bright or 2; l.Parent = p end
		table.insert(m.parts, { p = p, off = pc.cf or CF(), size = pc.size })
	end
	m.model = folder
	return m
end
local function place(m, cf, scale)
	scale = scale or 1
	if not cf then
		if m.shown ~= false then for _, e in m.parts do e.p.CFrame = FAR end; m.shown = false end
		return
	end
	m.shown = true
	for _, e in m.parts do
		if scale ~= m.scale then e.p.Size = e.size * scale end
		e.p.CFrame = cf * CF(e.off.Position * scale) * e.off.Rotation
	end
	m.scale = scale
end

local METAL = Enum.Material.Metal
local NEON = Enum.Material.Neon
local function crownPieces()
	local t = {}
	for i = 0, 3 do
		local a = CFrame.Angles(0, math.rad(90 * i), 0)
		table.insert(t, { size = V3(1.5, 0.45, 0.22), color = GOLD, mat = METAL, cf = a * CF(0, 0, 0.64) })
		table.insert(t, { size = V3(0.3, 0.55, 0.22), color = GOLD, mat = METAL, cf = a * CF(0, 0.5, 0.64) })
		table.insert(t, { size = V3(0.3, 0.75, 0.3), color = GOLD, mat = METAL, cf = a * CF(0.62, 0.55, 0.62) })
		table.insert(t, { size = V3(0.24, 0.24, 0.1), color = (i % 2 == 0) and rgb(230, 40, 60) or rgb(60, 140, 255), mat = NEON, cf = a * CF(0, 0, 0.78) })
	end
	table.insert(t, { size = V3(0.3, 0.3, 0.3), color = GOLD, mat = NEON, tr = 1, cf = CF(), light = rgb(255, 210, 90), range = 14, bright = 3 })
	return t
end
local function coinPieces()
	local rot = CFrame.Angles(0, 0, math.rad(90))
	return {
		{ size = V3(0.22, 1.7, 1.7), color = rgb(205, 150, 60), mat = METAL, shape = Enum.PartType.Cylinder, cf = CFrame.Angles(0, math.rad(90), 0) },
		{ size = V3(0.3, 1.25, 1.25), color = rgb(235, 185, 85), mat = METAL, shape = Enum.PartType.Cylinder, cf = CFrame.Angles(0, math.rad(90), 0) },
		{ size = V3(0.45, 0.5, 0.36), color = rgb(170, 115, 40), mat = METAL, cf = CF(0, 0.08, 0) },
		{ size = V3(0.6, 0.16, 0.36), color = rgb(170, 115, 40), mat = METAL, cf = CF(0, -0.3, 0) },
		{ size = V3(0.3, 0.3, 0.3), color = PURPLE, tr = 1, cf = CF(), light = rgb(200, 130, 255), range = 12, bright = 3 },
	}
end
local function shoePieces()
	local brown, dark = rgb(120, 78, 45), rgb(60, 40, 28)
	return {
		{ size = V3(0.62, 0.16, 1.5), color = dark, cf = CF(0, -0.34, 0) },
		{ size = V3(0.56, 0.36, 1.4), color = brown, cf = CF(0, -0.1, 0), mat = Enum.Material.Fabric },
		{ size = V3(0.56, 0.6, 0.62), color = brown, cf = CF(0, 0.34, 0.38), mat = Enum.Material.Fabric },
		{ size = V3(0.4, 0.12, 0.3), color = rgb(225, 220, 200), cf = CF(0, 0.12, -0.2) },
		{ size = V3(0.3, 0.2, 0.2), color = rgb(40, 30, 22), cf = CF(0.1, 0.1, -0.62) }, -- hole in the toe
	}
end
local function vasePieces()
	local c = rgb(255, 190, 60)
	return {
		{ size = V3(1.0, 0.3, 1.0), color = c, mat = METAL, cf = CF(0, -0.9, 0) },
		{ size = V3(1.5, 1.2, 1.5), color = c, mat = METAL, cf = CF(0, -0.2, 0) },
		{ size = V3(0.8, 0.5, 0.8), color = c, mat = METAL, cf = CF(0, 0.6, 0) },
		{ size = V3(1.1, 0.25, 1.1), color = c, mat = METAL, cf = CF(0, 0.95, 0) },
		{ size = V3(1.6, 0.2, 0.3), color = rgb(190, 60, 50), cf = CF(0, -0.1, 0) },
		{ size = V3(0.3, 0.3, 0.3), color = c, tr = 1, cf = CF(), light = rgb(255, 210, 90), range = 12, bright = 2 },
	}
end
local function unikatPieces()
	local t = {}
	local function shard(size, cf) table.insert(t, { size = size, color = WHITE, mat = NEON, cf = cf, shadow = false }) end
	shard(V3(1.3, 1.3, 1.3), CFrame.Angles(math.rad(45), 0, math.rad(35.26)))
	shard(V3(0.9, 2.6, 0.9), CFrame.Angles(0, math.rad(45), 0))
	shard(V3(0.55, 3.4, 0.55), CFrame.Angles(0, math.rad(20), 0))
	shard(V3(2.3, 0.5, 0.5), CFrame.Angles(0, math.rad(30), math.rad(8)))
	shard(V3(0.5, 0.5, 2.3), CFrame.Angles(math.rad(8), math.rad(30), 0))
	table.insert(t, { size = V3(0.2, 5.2, 5.2), color = WHITE, mat = NEON, tr = 0.8, shape = Enum.PartType.Cylinder, cf = CFrame.Angles(0, 0, math.rad(90)), shadow = false })
	table.insert(t, { size = V3(0.12, 7, 7), color = rgb(255, 250, 220), mat = NEON, tr = 0.9, shape = Enum.PartType.Cylinder, cf = CFrame.Angles(0, 0, math.rad(90)), shadow = false })
	table.insert(t, { size = V3(0.3, 0.3, 0.3), color = WHITE, tr = 1, cf = CF(), light = WHITE, range = 40, bright = 6 })
	return t
end
local function holePieces(seed)
	local r = Random.new(seed)
	local t = { { size = V3(0.12, 3.4, 3.4), color = rgb(45, 32, 22), shape = Enum.PartType.Cylinder, cf = CF(0, 0.07, 0) * CFrame.Angles(0, 0, math.rad(90)), shadow = false } }
	for i = 1, 7 do
		local a = i / 7 * math.pi * 2 + r:NextNumber(-0.3, 0.3)
		local s = r:NextNumber(0.7, 1.3)
		table.insert(t, { size = V3(s, s * 0.6, s), color = rgb(214, 180, 120), mat = Enum.Material.Sand, cf = CF(math.cos(a) * 2.0, s * 0.2, math.sin(a) * 2.0) * CFrame.Angles(0, a, 0) })
	end
	return t
end
local function shovelPieces()
	return {
		{ size = V3(0.28, 3.2, 0.28), color = rgb(150, 95, 55), mat = Enum.Material.Wood, cf = CF(0, -1.4, 0) },
		{ size = V3(1.15, 1.3, 0.15), color = rgb(200, 205, 215), mat = METAL, cf = CF(0, -3.5, 0) },
	}
end
local function detectorPieces(golden)
	local c = golden and GOLD or rgb(120, 125, 135)
	return {
		{ size = V3(0.24, 3.6, 0.24), color = c, mat = golden and NEON or METAL, cf = CF(0, -1.6, 0) },
		{ size = V3(0.3, 1.5, 1.5), color = golden and rgb(255, 225, 120) or rgb(60, 62, 70), mat = METAL, shape = Enum.PartType.Cylinder, cf = CF(0, -3.5, 0) * CFrame.Angles(0, 0, math.rad(90)) },
		{ size = V3(0.5, 0.6, 0.4), color = rgb(40, 40, 46), cf = CF(0, -0.3, -0.3) },
		{ size = V3(0.22, 0.22, 0.12), color = rgb(255, 60, 60), mat = NEON, cf = CF(0, -0.25, -0.52), light = rgb(255, 60, 60), range = 0, bright = 0 },
	}
end

----------------------------------------------------------------------
-- actors (blocky R15 rigs made on the server, cloned locally)
----------------------------------------------------------------------
local ANIM = { idle = 507766388, walk = 507777826, dig = 522635514, cheer = 507770677, wave = 507770239, point = 507770453, laugh = 507770818, dance = 507771019 }
local rigTemplate = RepS:WaitForChild("FilmRig", 20)
local SKIN = { rgb(245, 205, 160), rgb(225, 175, 130), rgb(160, 110, 75), rgb(250, 220, 185), rgb(120, 80, 55) }
local function makeActor(name, look)
	local model = rigTemplate:Clone(); model.Name = name
	local hum = model:FindFirstChildOfClass("Humanoid")
	hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None
	local root = model:FindFirstChild("HumanoidRootPart")
	for _, d in model:GetDescendants() do
		if d:IsA("BasePart") then
			d.CanCollide = false; d.CanQuery = false; d.CanTouch = false
			local n = d.Name
			if n == "Head" or n:find("Hand") then d.Color = look.skin
			elseif n == "UpperTorso" or n:find("Arm") then d.Color = look.shirt
			elseif n:find("Foot") then d.Color = rgb(40, 40, 45)
			elseif n ~= "HumanoidRootPart" then d.Color = look.pants end
		elseif d:IsA("Script") or d:IsA("LocalScript") or d:IsA("BodyColors") then d:Destroy() end
	end
	root.Anchored = true
	model.Parent = set
	local animator = hum:FindFirstChildOfClass("Animator") or Instance.new("Animator", hum)
	local head = model:FindFirstChild("Head")
	local function wear(size, color, c0, mat)
		local p = Instance.new("Part"); p.Size = size; p.Color = color; p.Material = mat or Enum.Material.SmoothPlastic
		p.CanCollide = false; p.CanQuery = false; p.CanTouch = false; p.Massless = true; p.CFrame = head.CFrame * c0
		local w = Instance.new("Weld"); w.Part0 = head; w.Part1 = p; w.C0 = c0; w.Parent = p
		p.Parent = model
	end
	local hs = head.Size
	do -- simple face
		local z = -hs.Z / 2 - 0.01
		wear(V3(0.15, 0.24, 0.05), rgb(25, 25, 30), CF(-0.24, 0.1, z)); wear(V3(0.15, 0.24, 0.05), rgb(25, 25, 30), CF(0.24, 0.1, z))
		wear(V3(0.42, 0.08, 0.05), rgb(25, 25, 30), CF(0, -0.26, z))
		if look.sad then wear(V3(0.1, 0.1, 0.05), rgb(25, 25, 30), CF(-0.25, -0.33, z)); wear(V3(0.1, 0.1, 0.05), rgb(25, 25, 30), CF(0.25, -0.33, z))
		else wear(V3(0.1, 0.1, 0.05), rgb(25, 25, 30), CF(-0.25, -0.19, z)); wear(V3(0.1, 0.1, 0.05), rgb(25, 25, 30), CF(0.25, -0.19, z)) end
	end
	if look.cap then
		wear(V3(hs.X + 0.12, 0.42, hs.Z + 0.12), look.cap, CF(0, hs.Y / 2 + 0.12, 0))
		wear(V3(hs.X + 0.12, 0.12, 0.7), look.cap, CF(0, hs.Y / 2 - 0.03, -hs.Z / 2 - 0.36))
	elseif look.hair then
		wear(V3(hs.X + 0.14, 0.4, hs.Z + 0.14), look.hair, CF(0, hs.Y / 2 + 0.08, 0))
		wear(V3(hs.X + 0.14, 0.75, 0.3), look.hair, CF(0, hs.Y / 2 - 0.25, hs.Z / 2 + 0.03))
	end
	if look.glasses then
		local z = -hs.Z / 2 - 0.04
		wear(V3(0.42, 0.34, 0.08), rgb(25, 25, 30), CF(-0.27, 0.1, z))
		wear(V3(0.42, 0.34, 0.08), rgb(25, 25, 30), CF(0.27, 0.1, z))
		wear(V3(0.3, 0.3, 0.1), rgb(170, 215, 255), CF(-0.27, 0.1, z), Enum.Material.Glass)
		wear(V3(0.3, 0.3, 0.1), rgb(170, 215, 255), CF(0.27, 0.1, z), Enum.Material.Glass)
		wear(V3(0.2, 0.07, 0.08), rgb(25, 25, 30), CF(0, 0.14, z))
	end
	local a = { model = model, hum = hum, root = root, animator = animator, tracks = {}, held = {}, rootH = hum.HipHeight + root.Size.Y / 2 }
	return a
end
local function hold(actor, key, pieces, handName, c0)
	local hand = actor.model:FindFirstChild(handName)
	local items = {}
	for _, pc in pieces do
		local p = Instance.new("Part"); p.Size = pc.size; p.Color = pc.color; p.Material = pc.mat or Enum.Material.SmoothPlastic; p.Shape = pc.shape or Enum.PartType.Block
		p.CanCollide = false; p.CanQuery = false; p.CanTouch = false; p.Massless = true
		local w = Instance.new("Weld"); w.Part0 = hand; w.Part1 = p; w.C0 = c0 * (pc.cf or CF()); w.Parent = p
		if pc.light then local l = Instance.new("PointLight"); l.Color = pc.light; l.Range = pc.range or 8; l.Brightness = pc.bright or 1; l.Parent = p end
		p.Parent = actor.model
		table.insert(items, p)
	end
	actor.held[key] = { items = items, on = true }
end
local function showHeld(actor, key, on)
	local h = actor.held[key]
	if h and h.on ~= on then h.on = on; for _, p in h.items do p.Transparency = on and 0 or 1 end end
end
-- pose an actor: position on the ground, facing yaw (degrees, 0 = looking to -Z), animation scrubbed by time
local function pose(actor, x, z, yaw, anim, at, y)
	if not x then
		if actor.shown ~= false then actor.root.CFrame = FAR; actor.shown = false end
		return
	end
	actor.shown = true
	actor.root.CFrame = CF(x, (y or groundY(x, z)) + actor.rootH, z) * CFrame.Angles(0, math.rad(yaw), 0)
	local tr = actor.tracks[anim]
	if not tr then
		local an = Instance.new("Animation"); an.AnimationId = "rbxassetid://" .. ANIM[anim]
		tr = actor.animator:LoadAnimation(an); tr.Priority = Enum.AnimationPriority.Action
		actor.tracks[anim] = tr
	end
	if actor.cur ~= anim then
		for name, other in actor.tracks do if name ~= anim and other.IsPlaying then other:Stop(0) end end
		tr:Play(0, 1, 0); actor.cur = anim
	end
	if not tr.IsPlaying then tr:Play(0, 1, 0) end
	if tr.Length > 0 then tr.TimePosition = at % tr.Length end
end
local function yawTo(x, z, tx, tz) return math.deg(math.atan2(-(tx - x), -(tz - z))) end

local me = makeActor("Me", { skin = SKIN[1], shirt = rgb(150, 152, 160), pants = rgb(50, 80, 150), cap = rgb(40, 110, 235) })
local teacher = makeActor("Teacher", { skin = SKIN[2], shirt = rgb(125, 82, 48), pants = rgb(70, 70, 78), hair = rgb(120, 120, 125), glasses = true })
local friend = makeActor("Friend", { skin = SKIN[3], shirt = rgb(70, 190, 110), pants = rgb(60, 60, 110), cap = rgb(255, 215, 40) })
local extras = {}
do
	local r = Random.new(7)
	local shirts = { rgb(230, 90, 90), rgb(90, 160, 235), rgb(240, 150, 60), rgb(160, 110, 220), rgb(60, 200, 190), rgb(235, 110, 180), rgb(120, 200, 90), rgb(240, 235, 235), rgb(60, 60, 70), rgb(200, 170, 60) }
	local hairs = { rgb(60, 40, 25), rgb(30, 30, 30), rgb(200, 150, 60), rgb(150, 70, 40), rgb(240, 240, 240) }
	for i = 1, 10 do
		local e = makeActor("Extra" .. i, { skin = SKIN[r:NextInteger(1, #SKIN)], shirt = shirts[i], pants = rgb(r:NextInteger(40, 90), r:NextInteger(50, 90), r:NextInteger(70, 130)), hair = (i % 3 ~= 0) and hairs[r:NextInteger(1, #hairs)] or nil, cap = (i % 3 == 0) and shirts[(i % #shirts) + 1] or nil })
		table.insert(extras, e)
	end
end
local toolC0 = CF(0, -0.1, -0.1) * CFrame.Angles(math.rad(55), 0, 0)
for _, a in { me, teacher, friend, table.unpack(extras) } do hold(a, "shovel", shovelPieces(), "RightHand", toolC0) end
hold(me, "detector", detectorPieces(false), "RightHand", toolC0); hold(me, "gold", detectorPieces(true), "RightHand", toolC0)
do -- the shoe in my left hand (running gag)
	local pcs = shoePieces(); for _, pc in pcs do pc.size = pc.size * 0.7; local c = pc.cf or CF(); pc.cf = CF(c.Position * 0.7) * c.Rotation end
	hold(me, "shoe", pcs, "LeftHand", CF(0, -0.45, -0.2) * CFrame.Angles(math.rad(-90), 0, 0))
end

----------------------------------------------------------------------
-- props
----------------------------------------------------------------------
local crown, roman, shoe, vase, unikat = build("Crown", crownPieces()), build("Roman", coinPieces()), build("Shoe", shoePieces()), build("Vase", vasePieces()), build("Unikat", unikatPieces())
local beam = part({ Size = V3(400, 2.2, 2.2), Shape = Enum.PartType.Cylinder, Color = WHITE, Material = NEON, Transparency = 0.45, CFrame = FAR, CastShadow = false })
local glow = part({ Size = V3(0.1, 4, 4), Shape = Enum.PartType.Cylinder, Color = WHITE, Material = NEON, CFrame = FAR, CastShadow = false })
local rays = {}
for i = 1, 8 do rays[i] = part({ Size = V3(0.5, 0.5, 14), Color = WHITE, Material = NEON, Transparency = 0.25, CFrame = FAR, CastShadow = false }) end
local rings = {}
for i = 1, 4 do rings[i] = part({ Size = V3(0.08, 2, 2), Shape = Enum.PartType.Cylinder, Color = rgb(255, 80, 80), Material = NEON, Transparency = 0.4, CFrame = FAR, CastShadow = false }) end
local lantern = part({ Size = V3(0.6, 0.9, 0.6), Color = rgb(255, 200, 110), Material = NEON, CFrame = FAR })
do local l = Instance.new("PointLight"); l.Color = rgb(255, 190, 110); l.Range = 26; l.Brightness = 3; l.Parent = lantern end
local stink = {}
for i = 1, 7 do stink[i] = part({ Size = V3(0.5, 0.5, 0.5), Shape = Enum.PartType.Ball, Color = rgb(140, 200, 70), Material = Enum.Material.SmoothPlastic, Transparency = 0.45, CFrame = FAR, CastShadow = false }) end
local flies = {}
for i = 1, 3 do flies[i] = part({ Size = V3(0.14, 0.14, 0.14), Shape = Enum.PartType.Ball, Color = rgb(20, 20, 20), CFrame = FAR, CastShadow = false }) end
local function stinkAt(t, pos, scale)
	for i, p in stink do
		local ph = (t * 0.55 + i / #stink) % 1
		local s = lerp(0.35, 0.9, ph) * scale
		p.Size = V3(s, s, s); p.Transparency = lerp(0.35, 1, ph)
		p.CFrame = CF(pos + V3(math.sin(i * 2.4 + t * 2) * 0.35 * scale, 0.5 * scale + ph * 2.4 * scale, math.cos(i * 1.7 + t * 1.6) * 0.35 * scale))
	end
	for i, p in flies do
		local a = t * (5 + i) + i * 2.1
		p.CFrame = CF(pos + V3(math.cos(a) * 0.9 * scale, (0.5 + 0.35 * math.sin(a * 1.7)) * scale, math.sin(a) * 0.9 * scale))
	end
end
local function stinkOff() for _, p in stink do p.CFrame = FAR end; for _, p in flies do p.CFrame = FAR end end

-- holes
local holes = {}
local function hole(x, z, from, to)
	local m = build("Hole", holePieces(#holes + 1))
	table.insert(holes, { m = m, x = x, z = z, from = from or -1, to = to or 999 })
end

-- pedestals and the vitrine in front of the museum
local function pedestalPieces(h, glass)
	local marble = rgb(235, 232, 225)
	local t = {
		{ size = V3(3, 0.4, 3), color = marble, mat = Enum.Material.Marble, cf = CF(0, 0.2, 0) },
		{ size = V3(2.2, h, 2.2), color = marble, mat = Enum.Material.Marble, cf = CF(0, 0.4 + h / 2, 0) },
		{ size = V3(2.8, 0.35, 2.8), color = marble, mat = Enum.Material.Marble, cf = CF(0, 0.4 + h + 0.17, 0) },
		{ size = V3(2.9, 0.12, 2.9), color = GOLD, mat = METAL, cf = CF(0, 0.4 + h + 0.4, 0) },
	}
	if glass then table.insert(t, { size = V3(2.6, glass, 2.6), color = rgb(190, 230, 255), mat = Enum.Material.Glass, tr = 0.75, cf = CF(0, 0.4 + h + 0.45 + glass / 2, 0), shadow = false }) end
	return t
end
local bigPed, smallPed = build("Vitrine", pedestalPieces(2.6, 4.2)), build("ShoePed", pedestalPieces(1.3, 1.6))

----------------------------------------------------------------------
-- bursts of coins / dirt with exact ballistic paths
----------------------------------------------------------------------
local bursts = {}
local GRAV = 46
local function burst(t0, origin, n, speed, spread, kind, life)
	local r = Random.new(#bursts * 31 + 5)
	local b = { t0 = t0, o = origin, life = life or 1.6, kind = kind or "coin", v = {}, parts = nil }
	for i = 1, n do
		local a = r:NextNumber(0, math.pi * 2); local up = r:NextNumber(0.75, 1.15) * speed; local out = r:NextNumber(0.15, 1) * spread
		b.v[i] = { v = V3(math.cos(a) * out, up, math.sin(a) * out), spin = r:NextNumber(4, 11), ph = r:NextNumber(0, 6) }
	end
	table.insert(bursts, b)
end
local function drawBursts(t)
	for _, b in bursts do
		local dt = t - b.t0
		if dt >= 0 and dt < b.life then
			if not b.parts then
				b.parts = {}
				for i = 1, #b.v do
					if b.kind == "coin" then
						b.parts[i] = part({ Size = V3(0.16, 0.85, 0.85), Shape = Enum.PartType.Cylinder, Color = rgb(255, 208, 40), Material = METAL, CFrame = FAR, CastShadow = false })
					else
						b.parts[i] = part({ Size = V3(0.4, 0.4, 0.4), Color = rgb(196, 160, 100), Material = Enum.Material.Sand, CFrame = FAR, CastShadow = false })
					end
				end
			end
			for i, e in b.v do
				local p = b.o + e.v * dt + V3(0, -GRAV / 2 * dt * dt, 0)
				local gy = G + 0.3
				if p.Y < gy and dt > 0.2 then p = V3(p.X, gy, p.Z) end
				local fade = clamp01((b.life - dt) / 0.25)
				b.parts[i].Transparency = 1 - fade
				b.parts[i].CFrame = CF(p) * CFrame.Angles(e.ph + e.spin * dt, e.ph * 2 + e.spin * 0.7 * dt, 0)
			end
		elseif b.parts then
			for _, p in b.parts do p:Destroy() end
			b.parts = nil
		end
	end
end

----------------------------------------------------------------------
-- world texts (BillboardGuis in the world, pixel font)
----------------------------------------------------------------------
local function tag(lines, studsW, studsH)
	local holder = part({ Size = V3(0.2, 0.2, 0.2), Transparency = 1, CFrame = FAR, CastShadow = false })
	local bb = Instance.new("BillboardGui"); bb.Size = UDim2.fromScale(studsW, studsH); bb.LightInfluence = 0; bb.MaxDistance = 2000; bb.Brightness = 1.4; bb.Parent = holder
	local scale = Instance.new("UIScale"); scale.Parent = bb
	local labels = {}
	local y = 0
	for _, ln in lines do
		local l = Instance.new("TextLabel"); l.BackgroundTransparency = 1; l.Size = UDim2.fromScale(1, ln.h); l.Position = UDim2.fromScale(0, y); y += ln.h
		l.Font = ln.font or Enum.Font.Arcade; l.TextScaled = true; l.Text = ln.text; l.TextColor3 = ln.color
		local st = Instance.new("UIStroke"); st.Thickness = ln.stroke or 3; st.Color = ln.strokeColor or Color3.new(0, 0, 0); st.Parent = l
		l.Parent = bb
		table.insert(labels, l)
	end
	return { holder = holder, bb = bb, scale = scale, labels = labels }
end
local function showTag(tg, pos, k)
	if not pos or k <= 0 then tg.holder.CFrame = FAR; tg.bb.Enabled = false; return end
	tg.bb.Enabled = true; tg.holder.CFrame = CF(pos); tg.scale.Scale = k
end
local function pop(t, at) return (t < at) and 0 or outBack(prog(t, at, at + 0.22)) end
local tagCrown = tag({ { text = "LEGENDARY", h = 0.34, color = GOLD }, { text = "+600 / HOUR", h = 0.66, color = GOLD } }, 9, 2.6)
local tagRoman = tag({ { text = "EPIC", h = 0.34, color = PURPLE }, { text = "+120 / HOUR", h = 0.66, color = PURPLE } }, 9, 2.6)
local tagShoe = tag({ { text = "COMMON", h = 0.34, color = GREY }, { text = "+1 / HOUR", h = 0.66, color = GREY } }, 7, 2.2)
local tagDay = tag({ { text = "DAY 1", h = 1, color = RED, stroke = 4, strokeColor = rgb(90, 0, 0) } }, 16, 4.2)
local tagUni = tag({ { text = "UNIKAT", h = 0.6, color = WHITE, stroke = 4 }, { text = "#1/1", h = 0.4, color = GOLD, stroke = 3 } }, 15, 6)
local tagOdds = tag({ { text = "1 IN", h = 0.4, color = WHITE }, { text = "100,000,000", h = 0.6, color = RED } }, 15, 4.4)
local tagMil = tag({ { text = "+1,000,000", h = 0.62, color = GOLD, stroke = 4 }, { text = "/ HOUR", h = 0.38, color = WHITE } }, 17, 5.6)
local tagRank = tag({ { text = "#1 RICHEST", h = 0.5, color = GOLD }, { text = "fennixol", h = 0.5, color = WHITE } }, 10, 3.4)
local tagPlaque = tag({ { text = "GRANDPA'S SHOE", h = 0.55, color = WHITE }, { text = "+1 / HOUR", h = 0.45, color = GREY } }, 6.5, 1.7)
local tagTitle = tag({ { text = "DIG A MUSEUM", h = 0.4, color = GOLD, stroke = 4 }, { text = "RELEASE:", h = 0.22, color = WHITE }, { text = "DECEMBER 11, 2026", h = 0.38, color = RED, stroke = 4, strokeColor = rgb(90, 0, 0) } }, 30, 13)
local function bubble(text)
	local holder = part({ Size = V3(0.2, 0.2, 0.2), Transparency = 1, CFrame = FAR, CastShadow = false })
	local bb = Instance.new("BillboardGui"); bb.Size = UDim2.fromScale(0.62 * #text + 1.2, 1.5); bb.LightInfluence = 0; bb.Parent = holder
	local scale = Instance.new("UIScale"); scale.Parent = bb
	local f = Instance.new("Frame"); f.Size = UDim2.fromScale(1, 1); f.BackgroundColor3 = rgb(245, 243, 238); f.Parent = bb
	local c = Instance.new("UICorner"); c.CornerRadius = UDim.new(0.3, 0); c.Parent = f
	local l = Instance.new("TextLabel"); l.BackgroundTransparency = 1; l.Size = UDim2.fromScale(0.9, 0.7); l.Position = UDim2.fromScale(0.05, 0.15); l.Font = Enum.Font.GothamBold; l.TextScaled = true; l.Text = text; l.TextColor3 = rgb(30, 30, 35); l.Parent = f
	return { holder = holder, bb = bb, scale = scale }
end
local bub1, bub2, bub3 = bubble("LOL"), bubble("a SHOE??"), bubble("HAHAHA")

-- white flash and markers (screen)
local gui = Instance.new("ScreenGui"); gui.Name = "FilmGui"; gui.IgnoreGuiInset = true; gui.DisplayOrder = 999; gui.ResetOnSpawn = false; gui.Parent = player:WaitForChild("PlayerGui")
local white = Instance.new("Frame"); white.Size = UDim2.fromScale(1, 1); white.BackgroundColor3 = Color3.new(1, 1, 1); white.BackgroundTransparency = 1; white.BorderSizePixel = 0; white.Parent = gui
local marker = Instance.new("Frame"); marker.Size = UDim2.fromScale(1, 1); marker.BackgroundColor3 = Color3.fromRGB(255, 0, 255); marker.BorderSizePixel = 0; marker.Visible = false; marker.ZIndex = 5; marker.Parent = gui

----------------------------------------------------------------------
-- places
----------------------------------------------------------------------
local P = workspace:GetAttribute("FilmPlaces") -- optional overrides, set from outside as "name=x,z,yaw;..."
local SHOP = { x = -18, z = 6, yaw = 0 }     -- where I stand at the tool shop (yaw 0 looks to -Z)
local MUS = { x = 0, z = 34, yaw = 180 }     -- display spot near the museum, facing +Z
if type(P) == "string" then
	for name, x, z, yaw in P:gmatch("(%w+)=([%-%d%.]+),([%-%d%.]+),([%-%d%.]+)") do
		local tb = (name == "SHOP") and SHOP or (name == "MUS") and MUS or nil
		if tb then tb.x, tb.z, tb.yaw = tonumber(x), tonumber(z), tonumber(yaw) end
	end
end
local ME, TEA, FRI = { x = 0, z = -44 }, { x = -9, z = -52 }, { x = 9, z = -50 }
local UNI = { x = -4, z = -78 }
local EX = { { -26, -40 }, { -20, -68 }, { -36, -82 }, { 24, -70 }, { 30, -42 }, { 42, -86 }, { -48, -58 }, { 52, -60 }, { 4, -88 }, { 16, -34 } }

hole(ME.x, ME.z - 2.4, -1, 29.15); hole(TEA.x + 1.2, TEA.z + 2.2); hole(FRI.x - 1.2, FRI.z + 2.2); hole(UNI.x, UNI.z, 37.8, 45.4)
for i, e in EX do hole(e[1], e[2] - 2.4) end
do -- more and more holes while I dig day and night
	local r = Random.new(3)
	for i = 1, 34 do
		local a = r:NextNumber(0, math.pi * 2); local d = r:NextNumber(5, 21)
		hole(ME.x + math.cos(a) * d, ME.z - 2 + math.sin(a) * d * 0.8, (i <= 8) and 25.0 or 27.0, 29.15)
	end
end

-- coin and dirt bursts on the timeline
local S = T.S
for i, e in EX do -- scene 1: the whole town digs and money flies
	local t0 = -1.2 + (i * 0.37) % 1.1
	while t0 < 4.3 do burst(t0, V3(e[1], G + 0.4, e[2] - 2.4), 7, 22, 5, "coin", 1.5); t0 += 1.15 end
end
for _, pt in { { TEA.x + 1.2, TEA.z + 2.2 }, { FRI.x - 1.2, FRI.z + 2.2 }, { ME.x, ME.z - 2.4 } } do
	local t0 = -0.9
	while t0 < 4.3 do burst(t0, V3(pt[1], G + 0.4, pt[2]), 6, 21, 5, "coin", 1.5); t0 += 1.3 end
end
burst(3.0, V3(EX[10][1], G + 5.2, EX[10][2] - 2.4), 46, 17, 9, "coin", 1.9)
burst(3.35, V3(EX[10][1], G + 5.2, EX[10][2] - 2.4), 30, 14, 8, "coin", 1.6)
local crownPos = V3(TEA.x + 1.2, G + 6.6, TEA.z + 2.2)
burst(5.0, V3(TEA.x + 1.2, G + 0.4, TEA.z + 2.2), 10, 14, 6, "dirt", 1.0)
do local t0 = 5.95; while t0 < 9.0 do burst(t0, crownPos, 9, 9, 5, "coin", 1.3); t0 += 0.3 end end
local romanPos = V3(FRI.x - 1.2, G + 6.4, FRI.z + 2.2)
burst(10.4, V3(FRI.x - 1.2, G + 0.4, FRI.z + 2.2), 10, 14, 6, "dirt", 1.0)
do local t0 = 11.8; while t0 < 14.2 do burst(t0, romanPos, 4, 8, 4, "coin", 1.3); t0 += 0.6 end end
local shoePos = V3(ME.x, G + 4.3, ME.z - 2.4)
burst(T.shoe, V3(ME.x, G + 0.4, ME.z - 2.4), 12, 13, 6, "dirt", 1.0)
burst(18.0, shoePos, 1, 6, 1.5, "coin", 1.4)
for i = 0, 40 do -- digging dirt in the day-and-night part
	burst(23.2 + i * 0.145, V3(ME.x, G + 0.4, ME.z - 2.4), 4, 11, 5, "dirt", 0.8)
end
for i = 0, 6 do burst(37.85 + i * 0.14, V3(UNI.x, G + 0.4, UNI.z), 8, 15, 7, "dirt", 0.9) end
local uniPos = V3(UNI.x, G + 7.2, UNI.z)
do local t0 = 43.3; while t0 < 45.4 do burst(t0, uniPos, 34, 26, 16, "coin", 2.1); t0 += 0.22 end end

----------------------------------------------------------------------
-- shots: { a, b, from pos, from look, to pos, to look, fov from, fov to }
----------------------------------------------------------------------
local shots = {}
local function shot(a, b, p0, l0, p1, l1, f0, f1, opt) table.insert(shots, { a = a, b = b, p0 = p0, l0 = l0, p1 = p1, l1 = l1, f0 = f0, f1 = f1 or f0, opt = opt or {} }) end
local g = G
shot(0, 2.3, V3(26, g + 46, 6), V3(0, g + 2, -58), V3(13, g + 14, -22), V3(2, g + 3, -52), 62, 55)
shot(2.3, S[2], V3(21.5, g + 1.6, -30.5), V3(EX[10][1], g + 3.4, EX[10][2] - 2), V3(20.5, g + 2.4, -31.5), V3(EX[10][1], g + 4.6, EX[10][2] - 2.4), 58, 52)
shot(S[2], 5.75, V3(-3.2, g + 3.4, -43.5), V3(TEA.x + 0.4, g + 2.8, TEA.z + 1), V3(-4.2, g + 3.1, -45), V3(TEA.x + 0.6, g + 3.6, TEA.z + 1.4), 50, 46)
shot(5.75, S[3], crownPos + V3(3.4, -1.6, 5.6), crownPos + V3(0, -0.9, 0), crownPos + V3(2.2, -1.0, 4.2), crownPos + V3(0, -0.7, 0), 48, 42)
shot(S[3], 11.6, V3(15.5, g + 1.3, -44.5), V3(FRI.x - 0.5, g + 2.6, FRI.z + 1), V3(14.3, g + 2, -45), V3(FRI.x - 0.8, g + 3.6, FRI.z + 1.6), 52, 48)
shot(11.6, S[4], romanPos + V3(-3.2, -1.4, 5.4), romanPos + V3(0, -0.9, 0), romanPos + V3(-2.2, -0.9, 4.2), romanPos + V3(0, -0.7, 0), 48, 42)
shot(S[4], 16.4, V3(2.2, g + 5.6, -39.2), V3(0, g + 1.6, -46.8), V3(1.6, g + 4.8, -40.4), V3(0, g + 2.4, -46.8), 55, 50)
shot(16.4, S[5], V3(-2.6, g + 3.0, -51.5), shoePos + V3(0, -0.5, 1.2), V3(-1.8, g + 3.2, -50.6), shoePos + V3(0, -0.4, 1.0), 46, 40)
shot(S[5], 21.4, V3(0, g + 3.6, -32.5), V3(0, g + 3.2, -45), V3(0, g + 3.3, -34.5), V3(0, g + 3.2, -45), 52, 48)
shot(21.4, S[6], V3(0.9, g + 4.7, -40.0), V3(0, g + 4.45, -44), V3(0.5, g + 4.6, -41.3), V3(0, g + 4.5, -44), 40, 33)
shot(S[6], 25.0, V3(7, g + 2.0, -40), V3(0, g + 3.4, -46), V3(5.5, g + 2.4, -39), V3(0, g + 3.6, -46), 55, 52)
shot(25.0, 27.0, V3(-6.5, g + 2.6, -39), V3(0, g + 3.2, -46), V3(-5, g + 3, -38), V3(0, g + 3.4, -46), 55, 52)
shot(27.0, S[7], V3(0, g + 24, -44.5), V3(0, g, -46), V3(0, g + 36, -44.5), V3(0, g, -46), 55, 55)
-- scene 7 and 10/11/12 are placed relative to SHOP / MUS below (built in shotCam)
shot(34.0, 36.3, V3(-6, g + 1.6, -70.5), V3(-11, g + 2.6, -72), V3(-1.5, g + 1.8, -73.5), V3(-6.5, g + 2.6, -75.5), 55, 52)
shot(36.3, 37.8, V3(UNI.x + 2.6, g + 1.2, UNI.z + 3.6), V3(UNI.x, g + 0.5, UNI.z), V3(UNI.x + 1.9, g + 1.0, UNI.z + 2.6), V3(UNI.x, g + 0.5, UNI.z), 46, 40)
shot(37.8, 39.74, V3(UNI.x + 5, g + 2.4, UNI.z + 7), V3(UNI.x, g + 2.6, UNI.z + 1), V3(UNI.x + 4, g + 2.2, UNI.z + 6), V3(UNI.x, g + 3.4, UNI.z + 0.5), 55, 50, { shake = 0.12 })

local function orbit(c, ang, r, h) return c + V3(math.sin(math.rad(ang)) * r, h, math.cos(math.rad(ang)) * r) end
local function shotCam(t)
	if t >= S[7] and t < 34.0 then -- tool shop
		local base = CF(SHOP.x, g, SHOP.z) * CFrame.Angles(0, math.rad(SHOP.yaw), 0)
		local function w(x, y, z) return (base * CF(x, y, z)).Position end
		if t < 30.7 then local k = smooth(prog(t, S[7], 30.7)); return CFrame.lookAt(w(lerp(4.5, 3.6, k), 3.4, 6.5), w(0, 3.2, -2.5)), lerp(55, 50, k) end
		if t < 32.3 then local k = smooth(prog(t, 30.7, 32.3)); return CFrame.lookAt(w(-2.4, 3.6, lerp(-4.8, -4.2, k)), w(0.4, 3.4, 0)), lerp(44, 40, k) end
		local k = smooth(prog(t, 32.3, 34.0)); return CFrame.lookAt(w(1.6, lerp(1.1, 1.5, k), -4.6), w(0.2, 4.4, 0)), lerp(52, 46, k)
	end
	if t >= S[9] and t < S[10] then -- the Unikat
		if t < 41.9 then local k = smooth(prog(t, S[9], 41.9)); return CFrame.lookAt(orbit(V3(UNI.x, g, UNI.z), lerp(20, 60, k), 10.5, 2.0), uniPos + V3(0, 0.6, 0)), lerp(62, 56, k) end
		if t < 43.4 then local k = smooth(prog(t, 41.9, 43.4)); return CFrame.lookAt(orbit(V3(UNI.x, g, UNI.z), lerp(-30, -10, k), 6.0, 7.4), uniPos + V3(0, 0.9, 0)), lerp(46, 42, k) end
		local k = smooth(prog(t, 43.4, S[10])); return CFrame.lookAt(orbit(V3(UNI.x, g, UNI.z), lerp(15, 35, k), lerp(13, 18, k), 3.2), uniPos + V3(0, 0.5, 0)), 60
	end
	if t >= S[10] then
		local base = CF(MUS.x, g, MUS.z) * CFrame.Angles(0, math.rad(MUS.yaw), 0)
		local function w(x, y, z) return (base * CF(x, y, z)).Position end
		if t < 47.4 then local k = smooth(prog(t, S[10], 47.4)); return CFrame.lookAt(w(lerp(3.5, 2.2, k), 2.6, lerp(-13, -10.5, k)), w(0.6, 5.2, 0)), lerp(58, 54, k) end
		if t < S[11] then local k = smooth(prog(t, 47.4, S[11])); return CFrame.lookAt(w(lerp(5.6, 5.0, k), 3.0, lerp(-5.2, -4.2, k)), w(4.6, 2.9, 0)), lerp(42, 36, k) end
		if t < S[12] then local k = smooth(prog(t, S[11], S[12])); return CFrame.lookAt(w(-3.2, 4.6, lerp(-5.6, -4.4, k)), w(-3.2, 4.5, 0)), lerp(44, 36, k) end
		local k = smooth(prog(t, S[12], T.total - 0.3)); return CFrame.lookAt(w(lerp(2, 10, k), lerp(4, 30, k), lerp(-12, -52, k)), w(0, lerp(5, 10, k), 0)), lerp(55, 62, k)
	end
	for _, s in shots do
		if t >= s.a and t < s.b then
			local k = smooth(prog(t, s.a, s.b))
			local pos, look = s.p0:Lerp(s.p1, k), s.l0:Lerp(s.l1, k)
			if s.opt.shake then
				local a = s.opt.shake * prog(t, s.a, s.b)
				pos += V3(math.noise(t * 9, 1) * a, math.noise(t * 9, 2) * a, math.noise(t * 9, 3) * a)
			end
			return CFrame.lookAt(pos, look), lerp(s.f0, s.f1, k)
		end
	end
	return CFrame.lookAt(V3(0, g + 20, 0), V3(0, g, -45)), 60
end

----------------------------------------------------------------------
-- one frame
----------------------------------------------------------------------
local savedSky = {}
local function light(clock, bright, tint, expo)
	Lighting.ClockTime = clock; Lighting.Brightness = bright; Lighting.ExposureCompensation = expo or 0
	for _, c in Lighting:GetChildren() do
		if c:IsA("ColorCorrectionEffect") then c.TintColor = tint; c.Brightness = 0.02; c.Contrast = 0.06; c.Saturation = 0.2 end
		if c:IsA("DepthOfFieldEffect") then c.Enabled = false end
	end
end
local DAYTINT, NIGHTTINT, EVETINT = Color3.new(1, 1, 1), rgb(150, 170, 255), rgb(255, 215, 170)
local allActors = { me, teacher, friend, table.unpack(extras) }

local function render(t)
	-- light
	if t >= 25.0 and t < 27.0 then light(0.5, 1.6, NIGHTTINT, 0.6)
	elseif t >= 27.0 and t < S[7] then light(17.4, 2.2, EVETINT, 0.1)
	else light(13.0, 2.6, DAYTINT, 0.05) end

	local c, fov = shotCam(t)
	cam.CameraType = Enum.CameraType.Scriptable; cam.CFrame = c; cam.FieldOfView = fov

	for _, h in holes do place(h.m, (t >= h.from and t < h.to) and CF(h.x, groundY(h.x, h.z), h.z) or nil) end

	-- tools in hands
	local detector = t >= 30.95 and t < 32.4
	local gold = t >= 32.4 and t < S[9]
	showHeld(me, "shovel", not detector and not (gold and t < 37.8) and t < S[10])
	showHeld(me, "detector", detector); showHeld(me, "gold", gold and t < 37.8)
	showHeld(me, "shoe", t >= S[5] and t < 47.4)

	-- defaults: everybody hidden, then each part of the film places who it needs
	local posed = {}
	local function act(a, x, z, yaw, anim, at) pose(a, x, z, yaw, anim, at); posed[a] = true end
	local digRate = 1.0

	if t < S[5] then -- scenes 1 to 4: everybody digs at their own hole
		for i, e in extras do act(e, EX[i][1], EX[i][2], 0, (t > 3.0 and i == 10) and "cheer" or "dig", t * 1.1 + i * 0.23) end
		act(teacher, TEA.x, TEA.z, yawTo(TEA.x, TEA.z, TEA.x + 1.2, TEA.z + 2.2), t >= 5.3 and "cheer" or "dig", t * 1.1)
		act(friend, FRI.x, FRI.z, yawTo(FRI.x, FRI.z, FRI.x - 1.2, FRI.z + 2.2), t >= 10.9 and "cheer" or "dig", t * 1.1 + 0.3)
		act(me, ME.x, ME.z, 0, (t >= T.shoe) and "idle" or "dig", t * 1.1 + 0.5)
	elseif t < S[6] then -- scene 5: everybody laughed
		act(me, ME.x, ME.z, 180, "idle", t)
		local ring = { { teacher, -4.6, -48.2 }, { friend, 4.6, -48.2 }, { extras[1], -7.4, -44.5 }, { extras[2], 7.4, -44.5 }, { extras[3], -2.2, -50.2 }, { extras[4], 2.2, -50.2 } }
		for i, r in ring do act(r[1], r[2], r[3], yawTo(r[2], r[3], ME.x, ME.z), (i % 3 == 0) and "point" or "laugh", t * 1.2 + i * 0.4) end
	elseif t < S[7] then -- scene 6: day and night
		act(me, ME.x, ME.z, 0, "dig", t * ((t >= 27.0) and 2.2 or 1.5))
	elseif t < 34.0 then -- scene 7: the tool shop
		act(me, SHOP.x, SHOP.z, SHOP.yaw, (t >= 32.4) and "cheer" or "idle", t)
	elseif t < 36.3 then -- scene 8: sweeping the sand
		local k = prog(t, 34.0, 36.3)
		local x, z = lerp(-13, -5.2, k), lerp(-72, -76.6, k)
		act(me, x, z, yawTo(-13, -72, -5.2, -76.6), "walk", t * 0.9)
	elseif t < 37.8 then
		act(me, UNI.x - 1.1, UNI.z + 2.3, yawTo(UNI.x - 1.1, UNI.z + 2.3, UNI.x, UNI.z), "idle", t)
	elseif t < S[9] then
		act(me, UNI.x - 1.1, UNI.z + 2.3, yawTo(UNI.x - 1.1, UNI.z + 2.3, UNI.x, UNI.z), "dig", t * 2.6)
	elseif t < S[10] then -- scene 9
		act(me, UNI.x - 1.6, UNI.z + 3.4, yawTo(UNI.x - 1.6, UNI.z + 3.4, UNI.x, UNI.z), (t >= 43.4) and "cheer" or "idle", t)
	else -- scenes 10 to 12 at the museum
		local base = CF(MUS.x, g, MUS.z) * CFrame.Angles(0, math.rad(MUS.yaw), 0)
		local function w(x, z) local p = (base * CF(x, 0, z)).Position; return p.X, p.Z end
		local mx, mz = w(-3.2, 0)
		act(me, mx, mz, MUS.yaw, (t >= S[11] and t < S[12]) and "point" or ((t >= S[12]) and "wave" or "idle"), t)
		local crowd = { { teacher, 5.5, -6.5 }, { friend, -6.5, -6 }, { extras[1], 1.5, -8.5 }, { extras[2], -2.5, -9 }, { extras[3], 8, -9 }, { extras[4], -9, -8.5 }, { extras[5], 4.5, -11 }, { extras[6], -5.5, -11.5 } }
		for i, r in crowd do
			local x, z = w(r[2], r[3]); local tx, tz = w(0, 0)
			act(r[1], x, z, yawTo(x, z, tx, tz), "cheer", t * 1.1 + i * 0.35)
		end
	end
	for _, a in allActors do if not posed[a] then pose(a) end end

	-- relics
	local spin = CFrame.Angles(0, t * 2.2, 0)
	place(vase, (t >= 2.35 and t < S[2]) and CF(EX[10][1], g + lerp(-1.5, 5.2, outBack(prog(t, 2.35, 2.95))), EX[10][2] - 2.4) * spin or nil, 1.3)
	place(crown, (t >= 4.95 and t < S[3]) and CF(crownPos.X, g + lerp(-1, 6.6, outBack(prog(t, 4.95, 5.6))) + math.sin(t * 2.4) * 0.12, crownPos.Z) * spin * CFrame.Angles(math.rad(12), 0, 0) or nil, 1.25)
	place(roman, (t >= 10.4 and t < S[4]) and CF(romanPos.X, g + lerp(-1, 6.4, outBack(prog(t, 10.4, 11.1))) + math.sin(t * 2.4) * 0.12, romanPos.Z) * CFrame.Angles(0, t * 2.6, 0) or nil, 1.25)
	local shoeFloat = t >= T.shoe and t < S[5]
	place(shoe, shoeFloat and CF(shoePos.X, g + lerp(-1, 4.3, outBack(prog(t, T.shoe, T.shoe + 0.55))) + math.sin(t * 2) * 0.1, shoePos.Z) * CFrame.Angles(math.rad(-15), t * 1.1, 0) or nil, 1.5)
	showTag(tagCrown, crownPos + V3(0, 2.6, 0), (t < S[3]) and pop(t, 6.0) or 0)
	showTag(tagRoman, romanPos + V3(0, 2.6, 0), (t < S[4]) and pop(t, 11.8) or 0)
	showTag(tagShoe, shoePos + V3(0, 2.3, 0), (t < S[5]) and pop(t, 17.85) or 0)

	-- stink (floating shoe, then the shoe in my hand, then on its pedestal)
	local base = CF(MUS.x, g, MUS.z) * CFrame.Angles(0, math.rad(MUS.yaw), 0)
	if shoeFloat and t > T.shoe + 0.4 then stinkAt(t, V3(shoePos.X, g + 4.3, shoePos.Z), 1)
	elseif t >= S[5] and t < S[6] then local lh = me.model:FindFirstChild("LeftHand"); stinkAt(t, lh.Position + V3(0, -0.3, 0), 0.6)
	elseif t >= S[10] then stinkAt(t, (base * CF(4.6, 2.7, 0)).Position, 0.7)
	else stinkOff() end

	-- chat bubbles
	local function bub(b, who, at) local k = (t >= S[5] and t < 21.4) and pop(t, at) or 0; showTag(b, k > 0 and (who.model.Head.Position + V3(0, 2.1, 0)) or nil, k) end
	bub(bub1, teacher, 19.95); bub(bub2, friend, 20.35); bub(bub3, extras[2], 20.75)

	-- day counter in the sky
	local dayText = (t < 25.0) and "DAY 1" or (t < 27.0) and "DAY 7" or "DAY 30"
	if tagDay.labels[1].Text ~= dayText then tagDay.labels[1].Text = dayText end
	if t >= S[6] and t < S[7] then
		local at = (t < 25.0) and S[6] or (t < 27.0) and 25.0 or 27.0
		local pos = (t >= 27.0) and V3(0, g + 3, -57.5) or V3(0, g + 9.5, -50)
		showTag(tagDay, pos, pop(t, at + 0.05) * (1 + 0.04 * math.sin(t * 9)))
	else showTag(tagDay, nil, 0) end
	lantern.CFrame = (t >= 25.0 and t < 27.0) and CF(ME.x + 2.2, g + 0.6, ME.z - 1) or FAR

	-- detector beeps: rings growing from the detector head, the sand starts to glow
	local head = nil
	local gh = me.held.gold.items[2]
	for i, ring in rings do ring.CFrame = FAR end
	if t >= 34.0 and t < 37.8 then
		local n = 0
		for _, bt in T.beeps do
			local dt = t - bt
			if dt >= 0 and dt < 0.45 and n < #rings then
				n += 1
				local s = 1.6 + dt * 14
				rings[n].Size = V3(0.08, s, s); rings[n].Transparency = lerp(0.2, 1, dt / 0.45)
				rings[n].CFrame = CF(gh.Position.X, groundY(gh.Position.X, gh.Position.Z) + 0.15, gh.Position.Z) * CFrame.Angles(0, 0, math.rad(90))
			end
		end
	end
	if t >= 36.3 and t < S[9] then
		local k = prog(t, 36.3, T.flash)
		local s = lerp(1.5, 7, k)
		glow.Size = V3(0.1, s, s); glow.Transparency = lerp(0.6, 0, k); glow.CFrame = CF(UNI.x, g + 0.12, UNI.z) * CFrame.Angles(0, 0, math.rad(90))
	else glow.CFrame = FAR end
	for i, r in rays do
		if t >= 37.8 and t < S[9] then
			local k = prog(t, 37.8 + i * 0.07, T.flash)
			local len = 2 + 26 * k
			r.Size = V3(0.35 + k * 0.5, 0.35 + k * 0.5, len)
			r.CFrame = CF(UNI.x, g, UNI.z) * CFrame.Angles(0, i * 0.785 + t * 0.6, 0) * CFrame.Angles(math.rad(50 + (i % 3) * 14), 0, 0) * CF(0, 0, -len / 2)
			r.Transparency = (k <= 0) and 1 or 0.2
		else r.CFrame = FAR end
	end

	-- the Unikat
	local uniOn = t >= T.flash and t < S[10]
	place(unikat, uniOn and CF(uniPos + V3(0, math.sin(t * 1.8) * 0.25, 0)) * CFrame.Angles(0, t * 1.4, math.rad(8)) or nil, 1.25)
	beam.CFrame = uniOn and CF(uniPos.X, g + 200, uniPos.Z) * CFrame.Angles(0, 0, math.rad(90)) or FAR
	showTag(tagUni, uniOn and (uniPos + V3(0, 6.2, 0)) or nil, (t < 41.9) and pop(t, 40.0) or 0)
	showTag(tagOdds, uniOn and (uniPos + V3(0, 4.6, 0)) or nil, (t >= 41.9 and t < 43.4) and pop(t, 41.95) or 0)
	showTag(tagMil, uniOn and (uniPos + V3(0, 5.6, 0)) or nil, (t >= 43.4) and pop(t, 43.45) * (1 + 0.03 * math.sin(t * 10)) or 0)

	-- the museum display
	local mus = t >= S[10]
	place(bigPed, mus and base or nil); place(smallPed, mus and base * CF(4.6, 0, 0) or nil)
	if mus then
		place(unikat, base * CF(0, 5.6 + math.sin(t * 1.8) * 0.12, 0) * CFrame.Angles(0, t * 1.4, math.rad(8)), 0.62)
		place(shoe, base * CF(4.6, 2.75, 0) * CFrame.Angles(0, math.rad(200) + t * 0.5, 0), 0.9)
	end
	showTag(tagRank, mus and (base * CF(0, 9.3, 0)).Position or nil, (t < S[12]) and pop(t, S[10] + 0.25) or 0)
	showTag(tagPlaque, mus and (base * CF(4.6, 4.6, 0)).Position or nil, (t >= 47.4 and t < S[12]) and pop(t, 47.5) or 0)
	showTag(tagTitle, (t >= S[12]) and (cam.CFrame * CF(0, 6.5, -44)).Position or nil, pop(t, S[12] + 0.35))

	drawBursts(t)

	-- white flash at the find
	local wa = 0
	if t >= T.flash - 0.3 and t < T.flash then wa = prog(t, T.flash - 0.3, T.flash)
	elseif t >= T.flash and t < T.flash + 0.55 then wa = 1
	elseif t < T.flash + 1.2 then wa = 1 - prog(t, T.flash + 0.55, T.flash + 1.2) end
	if t < T.flash - 0.3 then wa = 0 end
	white.BackgroundTransparency = 1 - wa
end

-- extra coin rain at the museum (uses MUS, so made here)
do
	local base = CF(MUS.x, g, MUS.z) * CFrame.Angles(0, math.rad(MUS.yaw), 0)
	local t0 = S[10] - 0.2
	while t0 < S[11] do burst(t0, (base * CF(0, 6, 0)).Position, 16, 20, 12, "coin", 1.9); t0 += 0.3 end
end

-- hide the own character and the game interface
local function hideOwn()
	local ch = player.Character
	if ch then for _, d in ch:GetDescendants() do if d:IsA("BasePart") or d:IsA("Decal") then d.LocalTransparencyModifier = 1; d.Transparency = 1 end end end
	for _, s in player.PlayerGui:GetChildren() do if s:IsA("ScreenGui") and s ~= gui then s.Enabled = false end end
	pcall(function() game:GetService("StarterGui"):SetCoreGuiEnabled(Enum.CoreGuiType.All, false) end)
end
hideOwn()
task.spawn(function() while set.Parent do hideOwn(); task.wait(0.5) end end)

local frames = 0
RS:BindToRenderStep("FilmDirector", Enum.RenderPriority.Camera.Value + 20, function()
	if not set.Parent then RS:UnbindFromRenderStep("FilmDirector"); return end
	local t
	local start = workspace:GetAttribute("FilmStart")
	if start then
		local a, b, sp = workspace:GetAttribute("FilmA"), workspace:GetAttribute("FilmB"), workspace:GetAttribute("FilmSpeed")
		local now = os.clock()
		if now < start then t = a; marker.Visible = true
		else
			t = a + (now - start) * sp
			marker.Visible = t >= b
			if t >= b then t = b - 0.001 end
		end
	else
		marker.Visible = false
		t = workspace:GetAttribute("FilmHold") or 0
	end
	local ok, err = pcall(render, t)
	if not ok then workspace:SetAttribute("FilmError", tostring(err)) end
	frames += 1
	workspace:SetAttribute("FilmFrames", frames)
end)
return "director ready, ground " .. G
