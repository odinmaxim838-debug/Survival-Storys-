-- fennixol 012 director, version 2: village set (workspace.FilmVillage), a new place every ~4.5 s,
-- mood lighting per scene, procedural body animation (AnimationConstraint.Transform) and facial
-- expressions (FaceControls). render(t) is a pure function of t, so any segment can be filmed on its own.
-- Module form: require(module)(T) on the client, T = timing table (see timing.json).
return function(...)
local RS = game:GetService("RunService")
local Lighting = game:GetService("Lighting")
local Players = game:GetService("Players")
local RepS = game:GetService("ReplicatedStorage")
local player = Players.LocalPlayer
local cam = workspace.CurrentCamera
local T = ...
local S = T.S

local old = workspace:FindFirstChild("FilmSet")
if old then old:Destroy() end
pcall(function() RS:UnbindFromRenderStep("FilmDirector") end)
local set = Instance.new("Folder"); set.Name = "FilmSet"; set.Parent = workspace
local village = workspace:WaitForChild("FilmVillage", 20)

local V3, CF = Vector3.new, CFrame.new
local ANG = CFrame.Angles
local rad = math.rad
local function rgb(r, g, b) return Color3.fromRGB(r, g, b) end
local GOLD, PURPLE, GREY, WHITE, RED = rgb(255, 205, 50), rgb(175, 95, 255), rgb(170, 170, 175), rgb(255, 255, 255), rgb(255, 70, 70)
local function clamp01(x) return math.clamp(x, 0, 1) end
local function prog(t, a, b) return clamp01((t - a) / (b - a)) end
local function smooth(x) return x * x * (3 - 2 * x) end
local function smoother(x) return x * x * x * (x * (x * 6 - 15) + 10) end
local function outBack(x) local c = 1.70158; local y = x - 1; return 1 + (c + 1) * y * y * y + c * y * y end
local function lerp(a, b, x) return a + (b - a) * x end
local FAR = CF(0, -600, 0)

local rayParams = RaycastParams.new(); rayParams.FilterDescendantsInstances = { workspace.Terrain }; rayParams.FilterType = Enum.RaycastFilterType.Include
local function groundY(x, z)
	local hit = workspace:Raycast(V3(x, 200, z), V3(0, -200, 0), rayParams)
	return hit and hit.Position.Y or 102.1
end
local G = groundY(3000, 0)

local function part(props, parent)
	local p = Instance.new("Part")
	p.Anchored = true; p.CanCollide = false; p.CanQuery = false; p.CanTouch = false; p.CastShadow = true
	p.Material = Enum.Material.SmoothPlastic; p.TopSurface = Enum.SurfaceType.Smooth; p.BottomSurface = Enum.SurfaceType.Smooth
	for k, v in props do p[k] = v end
	p.Parent = parent or set
	return p
end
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

local props = RepS:WaitForChild("FilmProps", 20)
local function buildModel(name, tmpl, base)
	local folder = props:FindFirstChild(tmpl):Clone(); folder.Name = name
	local pivot = folder:GetBoundingBox()
	local m = { name = name, parts = {}, scale = 1, model = folder }
	for _, d in folder:GetDescendants() do
		if d:IsA("BasePart") then
			local off = pivot:ToObjectSpace(d.CFrame)
			d.Anchored = true; d.CanCollide = false; d.CanQuery = false; d.CanTouch = false
			d.Size = d.Size * base; d.CFrame = FAR
			table.insert(m.parts, { p = d, off = CF(off.Position * base) * off.Rotation, size = d.Size })
		end
	end
	folder.Parent = set
	return m
end
local NEON = Enum.Material.Neon
local function shoePieces()
	local brown, dark = rgb(120, 78, 45), rgb(60, 40, 28)
	return {
		{ size = V3(0.62, 0.16, 1.5), color = dark, cf = CF(0, -0.34, 0) },
		{ size = V3(0.56, 0.36, 1.4), color = brown, cf = CF(0, -0.1, 0), mat = Enum.Material.Fabric },
		{ size = V3(0.56, 0.6, 0.62), color = brown, cf = CF(0, 0.34, 0.38), mat = Enum.Material.Fabric },
		{ size = V3(0.4, 0.12, 0.3), color = rgb(225, 220, 200), cf = CF(0, 0.12, -0.2) },
		{ size = V3(0.3, 0.2, 0.2), color = rgb(40, 30, 22), cf = CF(0.1, 0.1, -0.62) },
	}
end
local function holePieces(seed)
	local r = Random.new(seed)
	local t = { { size = V3(0.12, 3.4, 3.4), color = rgb(52, 38, 26), shape = Enum.PartType.Cylinder, cf = CF(0, 0.07, 0) * ANG(0, 0, rad(90)), shadow = false } }
	for i = 1, 7 do
		local a = i / 7 * math.pi * 2 + r:NextNumber(-0.3, 0.3)
		local s = r:NextNumber(0.7, 1.3)
		table.insert(t, { size = V3(s, s * 0.6, s), color = rgb(116, 90, 62), mat = Enum.Material.Ground, cf = CF(math.cos(a) * 2.0, s * 0.2, math.sin(a) * 2.0) * ANG(0, a, 0) })
	end
	return t
end

---------------------------------------------------------------------------------------------------
-- actors: real avatars (ReplicatedStorage.FilmCast), body driven by procedural poses, faces by FaceControls
---------------------------------------------------------------------------------------------------
local cast = RepS:WaitForChild("FilmCast", 20)
local JOINTS = { "Root", "Waist", "Neck", "LeftShoulder", "LeftElbow", "LeftWrist", "RightShoulder", "RightElbow", "RightWrist", "LeftHip", "LeftKnee", "LeftAnkle", "RightHip", "RightKnee", "RightAnkle" }
local FACEKEYS = { "JawDrop", "LeftLipCornerPuller", "RightLipCornerPuller", "LeftCheekRaiser", "RightCheekRaiser", "LeftEyeClosed", "RightEyeClosed", "Corrugator",
	"LeftInnerBrowRaiser", "RightInnerBrowRaiser", "LeftOuterBrowRaiser", "RightOuterBrowRaiser", "LeftLipCornerDown", "RightLipCornerDown", "ChinRaiser",
	"LeftEyeUpperLidRaiser", "RightEyeUpperLidRaiser", "LeftBrowLowerer", "RightBrowLowerer", "LipPresser", "EyesLookDown", "EyesLookUp", "Pucker", "LeftNoseWrinkler", "RightNoseWrinkler", "MouthLeft" }
local FACES = {
	neutral = {},
	happy = { LeftLipCornerPuller = 0.8, RightLipCornerPuller = 0.8, LeftCheekRaiser = 0.5, RightCheekRaiser = 0.5 },
	joy = { JawDrop = 0.45, LeftLipCornerPuller = 1, RightLipCornerPuller = 1, LeftCheekRaiser = 0.8, RightCheekRaiser = 0.8, LeftOuterBrowRaiser = 0.5, RightOuterBrowRaiser = 0.5 },
	laugh = { JawDrop = 0.6, LeftLipCornerPuller = 1, RightLipCornerPuller = 1, LeftCheekRaiser = 1, RightCheekRaiser = 1, LeftEyeClosed = 0.8, RightEyeClosed = 0.8 },
	sad = { Corrugator = 1, LeftInnerBrowRaiser = 1, RightInnerBrowRaiser = 1, LeftLipCornerDown = 1, RightLipCornerDown = 1, LeftEyeClosed = 0.35, RightEyeClosed = 0.35, ChinRaiser = 0.6, EyesLookDown = 0.7 },
	shock = { JawDrop = 0.85, LeftEyeUpperLidRaiser = 1, RightEyeUpperLidRaiser = 1, LeftInnerBrowRaiser = 1, RightInnerBrowRaiser = 1, LeftOuterBrowRaiser = 1, RightOuterBrowRaiser = 1 },
	determined = { LeftBrowLowerer = 0.9, RightBrowLowerer = 0.9, Corrugator = 0.5, LipPresser = 0.8 },
	disgust = { LeftNoseWrinkler = 1, RightNoseWrinkler = 1, Corrugator = 0.7, LeftLipCornerDown = 0.7, RightLipCornerDown = 0.7, LeftEyeClosed = 0.4, RightEyeClosed = 0.4 },
	jealous = { LeftBrowLowerer = 1, RightBrowLowerer = 1, LeftLipCornerDown = 0.8, RightLipCornerDown = 0.8, MouthLeft = 0.6, LeftEyeClosed = 0.25, RightEyeClosed = 0.25 },
	smirk = { LeftLipCornerPuller = 1, RightLipCornerPuller = 0.35, LeftCheekRaiser = 0.6, RightEyeClosed = 1, LeftOuterBrowRaiser = 0.6 },
	hopeful = { LeftInnerBrowRaiser = 0.6, RightInnerBrowRaiser = 0.6, LeftLipCornerPuller = 0.3, RightLipCornerPuller = 0.3, EyesLookDown = 0.4 },
}

local function makeActor(name, look)
	local model = cast:FindFirstChild(name):Clone()
	local hum = model:FindFirstChildOfClass("Humanoid")
	hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None
	local root = model:FindFirstChild("HumanoidRootPart")
	for _, d in model:GetDescendants() do
		if d:IsA("BasePart") then d.CanCollide = false; d.CanQuery = false; d.CanTouch = false
		elseif d:IsA("Script") or d:IsA("LocalScript") then d:Destroy() end
	end
	root.Anchored = true
	local joints = {}
	for _, d in model:GetDescendants() do if d:IsA("AnimationConstraint") then joints[d.Name] = d end end
	local head = model:FindFirstChild("Head")
	if look and look.glasses then
		local function wear(size, color, c0, mat)
			local p = Instance.new("Part"); p.Size = size; p.Color = color; p.Material = mat or Enum.Material.SmoothPlastic
			p.CanCollide = false; p.CanQuery = false; p.CanTouch = false; p.Massless = true; p.CFrame = head.CFrame * c0
			local w = Instance.new("Weld"); w.Part0 = head; w.Part1 = p; w.C0 = c0; w.Parent = p
			p.Parent = model
		end
		local z = -head.Size.Z / 2 + 0.02
		wear(V3(0.36, 0.26, 0.06), rgb(25, 25, 30), CF(-0.23, 0.12, z)); wear(V3(0.36, 0.26, 0.06), rgb(25, 25, 30), CF(0.23, 0.12, z))
		wear(V3(0.26, 0.16, 0.08), rgb(190, 225, 255), CF(-0.23, 0.12, z), Enum.Material.Glass); wear(V3(0.26, 0.16, 0.08), rgb(190, 225, 255), CF(0.23, 0.12, z), Enum.Material.Glass)
		wear(V3(0.14, 0.05, 0.06), rgb(25, 25, 30), CF(0, 0.15, z))
	end
	if look and look.cap then
		for _, acc in model:GetChildren() do
			if acc:IsA("Accessory") and acc.AccessoryType == Enum.AccessoryType.Hair and look.noHair then acc:Destroy()
			elseif acc:IsA("Accessory") and acc.AccessoryType == Enum.AccessoryType.Hat then local h = acc:FindFirstChild("Handle"); if h then pcall(function() h.TextureID = "" end); h.Color = look.cap end end
		end
	end
	model.Parent = set
	return { model = model, hum = hum, root = root, joints = joints, face = head:FindFirstChildOfClass("FaceControls"), held = {}, rootH = hum.HipHeight + root.Size.Y / 2 }
end

local function holdModel(actor, key, tmpl, handName, c0, tint)
	local hand = actor.model:FindFirstChild(handName)
	local src = props:FindFirstChild(tmpl):Clone()
	local items, low = {}, nil
	for _, d in src:GetDescendants() do
		if d:IsA("BasePart") then
			local rel = d.CFrame
			d.Anchored = false; d.CanCollide = false; d.CanQuery = false; d.CanTouch = false; d.Massless = true
			if tint then d.Color = tint; d.Material = Enum.Material.SmoothPlastic end
			local w = Instance.new("Weld"); w.Part0 = hand; w.Part1 = d; w.C0 = c0 * rel; w.Parent = d
			if not low or rel.Position.Y < low.y then low = { y = rel.Position.Y, p = d } end
			table.insert(items, d)
		end
	end
	for _, d in items do d.Parent = actor.model end
	src:Destroy()
	actor.held[key] = { items = items, on = true, low = low.p }
end
local function holdPieces(actor, key, pieces, handName, c0)
	local hand = actor.model:FindFirstChild(handName)
	local items = {}
	for _, pc in pieces do
		local p = Instance.new("Part"); p.Size = pc.size; p.Color = pc.color; p.Material = pc.mat or Enum.Material.SmoothPlastic; p.Shape = pc.shape or Enum.PartType.Block
		p.CanCollide = false; p.CanQuery = false; p.CanTouch = false; p.Massless = true
		local w = Instance.new("Weld"); w.Part0 = hand; w.Part1 = p; w.C0 = c0 * (pc.cf or CF()); w.Parent = p
		p.Parent = actor.model
		table.insert(items, p)
	end
	actor.held[key] = { items = items, on = true, low = items[1] }
end
local function showHeld(actor, key, on)
	local h = actor.held[key]
	if h and h.on ~= on then h.on = on; for _, p in h.items do p.Transparency = on and 0 or 1 end end
end

-- procedural body animation ----------------------------------------------------------------------
-- J[joint] = Vector3 of degrees (X pitch: + raises an arm/leg forward, + tilts head/torso back;
-- Z roll: + moves the right arm out to the side, - the left arm). root = { y = lift, pitch, roll }
local function newPose() return { J = {}, y = 0 } end
local function add(p, j, x, y, z) local v = p.J[j]; p.J[j] = (v or Vector3.zero) + V3(x or 0, y or 0, z or 0) end
local A = {}
function A.idle(p, t, ph)
	local b = math.sin(t * 2.1 + ph)
	add(p, "Waist", 1.5 * b, 4 * math.sin(t * 0.4 + ph), 0)
	add(p, "Neck", -3 + 2.5 * math.sin(t * 0.7 + ph), 9 * math.sin(t * 0.33 + ph * 2), 2 * math.sin(t * 0.5))
	add(p, "LeftShoulder", 3 + 2 * b, 0, -5 - 1.5 * b); add(p, "RightShoulder", 3 + 2 * b, 0, 5 + 1.5 * b)
	add(p, "LeftElbow", 10, 0, 0); add(p, "RightElbow", 10, 0, 0)
	add(p, "LeftHip", 0, 0, -2); add(p, "RightHip", 0, 0, 2)
	p.y += 0.02 * b
end
function A.dig(p, t, ph, speed)
	local c = (t * (speed or 1.1) + ph) % 1
	local s = math.sin(c * math.pi * 2)
	local down = math.max(0, -s)                     -- strike phase
	add(p, "Waist", -16 + 12 * s, 14 * math.cos(c * math.pi * 2), 0)
	add(p, "Neck", -14 - 6 * down, 0, 0)
	add(p, "RightShoulder", 28 + 26 * s, 0, -14); add(p, "LeftShoulder", 36 + 20 * s, 0, 16)
	add(p, "RightElbow", 40 - 20 * s, 0, 0); add(p, "LeftElbow", 50 - 16 * s, 0, 0)
	add(p, "LeftHip", 18 + 8 * down, 0, -4); add(p, "RightHip", -6, 0, 4)
	add(p, "LeftKnee", -28 - 14 * down, 0, 0); add(p, "RightKnee", -14 - 10 * down, 0, 0)
	p.y += -0.28 - 0.2 * down
end
function A.cheer(p, t, ph)
	local j = math.abs(math.sin(t * 5.2 + ph))
	add(p, "LeftShoulder", 150 + 15 * math.sin(t * 10.4 + ph), 0, -25); add(p, "RightShoulder", 150 + 15 * math.sin(t * 10.4 + ph + 1), 0, 25)
	add(p, "LeftElbow", 15, 0, 0); add(p, "RightElbow", 15, 0, 0)
	add(p, "Neck", 14, 0, 0); add(p, "Waist", 4, 0, 0)
	add(p, "LeftHip", 25 * (1 - j), 0, 0); add(p, "RightHip", 25 * (1 - j), 0, 0)
	add(p, "LeftKnee", -45 * (1 - j), 0, 0); add(p, "RightKnee", -45 * (1 - j), 0, 0)
	p.y += 1.0 * j - 0.3 * (1 - j)
end
function A.laugh(p, t, ph, pointing)
	local b = math.abs(math.sin(t * 9 + ph))
	add(p, "Waist", 6 + 12 * b, 6 * math.sin(t * 3 + ph), 0)
	add(p, "Neck", 16 + 6 * b, 8 * math.sin(t * 4.5 + ph), 0)
	add(p, "LeftShoulder", 35, 0, 25); add(p, "LeftElbow", 95, 0, 0)          -- hand on the belly
	if pointing then add(p, "RightShoulder", 88 - 6 * b, 0, -4); add(p, "RightElbow", 4, 0, 0)
	else add(p, "RightShoulder", 35, 0, -25); add(p, "RightElbow", 95, 0, 0) end
	add(p, "LeftKnee", -10 * b, 0, 0); add(p, "RightKnee", -10 * b, 0, 0); add(p, "LeftHip", 5 * b, 0, 0); add(p, "RightHip", 5 * b, 0, 0)
	p.y += 0.12 * b - 0.08
end
function A.sad(p, t, ph)
	local b = math.sin(t * 1.3 + ph)
	add(p, "Neck", -30 + 3 * b, 4 * math.sin(t * 0.4), 0)
	add(p, "Waist", -12 + 1.5 * b, 0, 0)
	add(p, "LeftShoulder", 6, 0, 3); add(p, "RightShoulder", 6, 0, -3)
	add(p, "LeftElbow", 12, 0, 0); add(p, "RightElbow", 12, 0, 0)
	add(p, "LeftKnee", -4, 0, 0); add(p, "RightKnee", -4, 0, 0)
	p.y += -0.06 + 0.02 * b
end
function A.shock(p, t, ph, k)
	k = k or 1
	add(p, "Waist", 14 * k, 0, 0); add(p, "Neck", 8 * k, 0, 0)
	add(p, "LeftShoulder", 55 * k, 0, -30 * k); add(p, "RightShoulder", 55 * k, 0, 30 * k)
	add(p, "LeftElbow", 70 * k, 0, 0); add(p, "RightElbow", 70 * k, 0, 0)
	add(p, "LeftHip", -8 * k, 0, 0); add(p, "RightHip", 10 * k, 0, 0); add(p, "LeftKnee", -10 * k, 0, 0)
	p.y += 0.05 * k * math.sin(t * 30)
end
function A.walk(p, t, ph, speed, arms)
	local w = (t * (speed or 1.6) + ph) * math.pi * 2
	local s, c = math.sin(w), math.cos(w)
	add(p, "LeftHip", 30 * s, 0, 0); add(p, "RightHip", -30 * s, 0, 0)
	add(p, "LeftKnee", -math.max(0, -s) * 45 - 8, 0, 0); add(p, "RightKnee", -math.max(0, s) * 45 - 8, 0, 0)
	add(p, "LeftAnkle", 10 * s, 0, 0); add(p, "RightAnkle", -10 * s, 0, 0)
	if arms ~= false then add(p, "LeftShoulder", -25 * s, 0, -4); add(p, "RightShoulder", 25 * s, 0, 4); add(p, "LeftElbow", 15, 0, 0); add(p, "RightElbow", 15, 0, 0) end
	add(p, "Waist", -3, 6 * s, 0); add(p, "Neck", -2, -4 * s, 0)
	p.y += 0.14 * math.abs(c) - 0.06
end
function A.detect(p, t, ph, k)                 -- detector held out, sweeping
	local s = math.sin(t * (k or 2.2) + ph)
	add(p, "RightShoulder", 38, 0, 0); add(p, "RightElbow", 18, 0, 0); add(p, "Waist", -6, 22 * s, 0); add(p, "Neck", -18, -10 * s, 0)
	add(p, "LeftShoulder", 8, 0, -6); add(p, "LeftElbow", 20, 0, 0)
end
function A.holdUp(p, t, ph)                     -- left hand raises the found item in front of the face
	add(p, "LeftShoulder", 78, 0, 10); add(p, "LeftElbow", 50, 0, 0); add(p, "Neck", 4, 8, 0)
end
function A.point(p, t, ph)
	add(p, "RightShoulder", 88, 0, 0); add(p, "RightElbow", 3, 0, 0); add(p, "Neck", 2, 0, 0)
end
function A.wave(p, t, ph)
	add(p, "RightShoulder", 0, 0, 150); add(p, "RightElbow", 15, 0, 25 * math.sin(t * 9 + ph))
end
function A.crossed(p, t, ph)
	add(p, "LeftShoulder", 55, 0, 32); add(p, "RightShoulder", 55, 0, -32); add(p, "LeftElbow", 100, 0, 0); add(p, "RightElbow", 100, 0, 0)
	add(p, "Neck", -6, 14 * math.sin(t * 0.5 + ph), 0); add(p, "Waist", -2, 0, 0)
end
function A.coinGive(p, t, ph, k)               -- reach the right hand forward over the counter
	add(p, "RightShoulder", 70 * k, 0, -8 * k); add(p, "RightElbow", 25 * k, 0, 0); add(p, "Waist", -6 * k, 0, 0); add(p, "Neck", -12 * k, 0, 0)
end

local function applyPose(a, p)
	for _, name in JOINTS do
		local j = a.joints[name]
		if j then
			local v = p.J[name]
			j.Transform = v and ANG(rad(v.X), rad(v.Y), rad(v.Z)) or CF()
		end
	end
end
local function setFace(a, mix)                  -- mix = { {name, weight}, ... }
	local f = a.face
	if not f then return end
	local acc = {}
	for _, m in mix do
		local e = FACES[m[1]]
		for k, v in e do acc[k] = (acc[k] or 0) + v * m[2] end
	end
	for _, k in FACEKEYS do f[k] = math.clamp(acc[k] or 0, 0, 1) end
end
-- blink every few seconds (deterministic)
local function blink(t, ph)
	local c = (t * 0.31 + ph) % 1
	return (c < 0.035) and math.sin(c / 0.035 * math.pi) or 0
end

local me = makeActor("Me", { cap = rgb(40, 110, 235), noHair = true })
local teacher = makeActor("Teacher", { glasses = true })
local friend = makeActor("Friend", { cap = rgb(255, 205, 40) })
local extras = {}
for i = 1, 10 do table.insert(extras, makeActor("Extra" .. i)) end
local all = { me, teacher, friend, table.unpack(extras) }
local toolC0 = CF(0, -0.1, -0.1) * ANG(rad(55), 0, 0)
for _, a in all do holdModel(a, "shovel", "Shovel", "RightHand", toolC0) end
local detC0 = CF(0, -0.15, -0.2) * ANG(rad(-20), 0, 0)
holdModel(me, "detector", "Detector", "RightHand", detC0); holdModel(me, "gold", "Detector", "RightHand", detC0, rgb(240, 180, 40))
do
	local pcs = shoePieces(); for _, pc in pcs do pc.size = pc.size * 0.7; local c = pc.cf or CF(); pc.cf = CF(c.Position * 0.7) * c.Rotation end
	holdPieces(me, "shoe", pcs, "LeftHand", CF(0, -0.45, -0.2) * ANG(rad(-90), 0, 0))
end
do
	local gl = Instance.new("PointLight"); gl.Color = rgb(255, 200, 90); gl.Range = 9; gl.Brightness = 1.6; gl.Parent = me.held.gold.low
end

---------------------------------------------------------------------------------------------------
-- set pieces
---------------------------------------------------------------------------------------------------
local crown, roman, shoe, unikat = buildModel("Crown", "Crown", 1.0), buildModel("Roman", "Coin", 1.0), build("Shoe", shoePieces()), buildModel("Unikat", "Trident", 1.7)
for _, e in unikat.parts do
	if e.p.Material ~= NEON then e.p.Color = rgb(250, 250, 255); e.p.Material = Enum.Material.SmoothPlastic; e.p.Reflectance = 0.25 else e.p.Color = rgb(255, 215, 90) end
end
do
	local hl = Instance.new("Highlight"); hl.FillColor = rgb(255, 255, 255); hl.FillTransparency = 0.75; hl.OutlineColor = rgb(255, 235, 150); hl.OutlineTransparency = 0; hl.Parent = unikat.model
	local pl = Instance.new("PointLight"); pl.Color = rgb(255, 245, 210); pl.Range = 24; pl.Brightness = 2.5; pl.Shadows = true; pl.Parent = unikat.parts[1].p
	local cl = Instance.new("PointLight"); cl.Color = rgb(255, 215, 110); cl.Range = 14; cl.Brightness = 2; cl.Parent = crown.parts[1].p
	local rl = Instance.new("PointLight"); rl.Color = rgb(200, 140, 255); rl.Range = 12; rl.Brightness = 2; rl.Parent = roman.parts[1].p
end
local beam = part({ Size = V3(400, 0.7, 0.7), Shape = Enum.PartType.Cylinder, Color = rgb(255, 238, 190), Material = NEON, Transparency = 0.3, CFrame = FAR, CastShadow = false })
local glow = part({ Size = V3(0.1, 4, 4), Shape = Enum.PartType.Cylinder, Color = rgb(255, 240, 200), Material = NEON, CFrame = FAR, CastShadow = false })
do local l = Instance.new("PointLight"); l.Color = rgb(255, 230, 170); l.Range = 30; l.Brightness = 0; l.Shadows = true; l.Parent = glow end
local rays = {}
for i = 1, 10 do rays[i] = part({ Size = V3(0.5, 0.5, 14), Color = rgb(255, 245, 220), Material = NEON, Transparency = 0.3, CFrame = FAR, CastShadow = false }) end
local rings = {}
for i = 1, 4 do rings[i] = part({ Size = V3(0.08, 2, 2), Shape = Enum.PartType.Cylinder, Color = rgb(255, 60, 60), Material = NEON, Transparency = 0.4, CFrame = FAR, CastShadow = false }) end
local lantern = part({ Size = V3(0.6, 0.9, 0.6), Color = rgb(255, 190, 100), Material = NEON, CFrame = FAR })
do local l = Instance.new("PointLight"); l.Color = rgb(255, 170, 90); l.Range = 22; l.Brightness = 2.2; l.Shadows = true; l.Parent = lantern end
local lanternHandle = part({ Size = V3(0.1, 0.5, 0.1), Color = rgb(30, 30, 30), CFrame = FAR })
local stink = {}
for i = 1, 7 do stink[i] = part({ Size = V3(0.5, 0.5, 0.5), Shape = Enum.PartType.Ball, Color = rgb(140, 200, 70), Transparency = 0.45, CFrame = FAR, CastShadow = false }) end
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
-- sweat drops for the montage
local sweat = {}
for i = 1, 3 do sweat[i] = part({ Size = V3(0.16, 0.24, 0.16), Shape = Enum.PartType.Ball, Color = rgb(170, 220, 255), Material = Enum.Material.Glass, Transparency = 0.2, CFrame = FAR, CastShadow = false }) end
-- coins on the shop counter
local counterCoins = {}

-- rain: thin streaks in a box around the camera, positions are a function of t
local rain = {}
local RAINN = 260
do
	local r = Random.new(9)
	for i = 1, RAINN do
		rain[i] = { p = part({ Size = V3(0.05, 1.5, 0.05), Color = rgb(190, 205, 230), Material = Enum.Material.Glass, Transparency = 0.45, CFrame = FAR, CastShadow = false }), x = r:NextNumber(-14, 14), z = r:NextNumber(-26, 2), ph = r:NextNumber() }
	end
end
local function drawRain(t, amount)
	local n = math.floor(RAINN * amount)
	local c = cam.CFrame
	for i, d in rain do
		if i <= n then
			local h = 22
			local y = 12 - ((t * 1.9 + d.ph) % 1) * h
			local pos = (c * CF(d.x, 0, d.z)).Position
			d.p.CFrame = CF(pos.X, c.Position.Y + y, pos.Z) * ANG(0, 0, rad(8))
		elseif d.p.CFrame.Y > -500 then d.p.CFrame = FAR end
	end
end

local holes = {}
local function hole(x, z, from, to, y)
	local m = build("Hole", holePieces(#holes + 1))
	table.insert(holes, { m = m, x = x, z = z, y = y, from = from or -1, to = to or 999 })
end

local function pedestalPieces(h, glass)
	local marble = rgb(235, 232, 225)
	local t = {
		{ size = V3(3, 0.4, 3), color = marble, mat = Enum.Material.Marble, cf = CF(0, 0.2, 0) },
		{ size = V3(2.2, h, 2.2), color = marble, mat = Enum.Material.Marble, cf = CF(0, 0.4 + h / 2, 0) },
		{ size = V3(2.8, 0.35, 2.8), color = marble, mat = Enum.Material.Marble, cf = CF(0, 0.4 + h + 0.17, 0) },
		{ size = V3(2.9, 0.12, 2.9), color = rgb(240, 180, 30), mat = Enum.Material.SmoothPlastic, cf = CF(0, 0.4 + h + 0.4, 0) },
	}
	if glass then table.insert(t, { size = V3(2.6, glass, 2.6), color = rgb(190, 230, 255), mat = Enum.Material.Glass, tr = 0.75, cf = CF(0, 0.4 + h + 0.45 + glass / 2, 0), shadow = false }) end
	return t
end
local bigPed, smallPed = build("Vitrine", pedestalPieces(2.6, 4.2)), build("ShoePed", pedestalPieces(1.3, 1.6))

-- coins (deterministic bursts)
local coinTmpl = props.Coin:FindFirstChildWhichIsA("MeshPart", true)
for _, d in props.Coin:GetDescendants() do if d:IsA("MeshPart") and d.Name:find("Gold") then coinTmpl = d end end
local coinSize = coinTmpl.Size * 0.34
local bursts = {}
local GRAV = 46
local function burst(t0, origin, n, speed, spread, kind, life, floorY)
	if kind ~= "dirt" then n = math.max(1, math.ceil(n * 0.55)) end
	local r = Random.new(#bursts * 31 + 5)
	local b = { t0 = t0, o = origin, life = life or 1.6, kind = kind or "coin", v = {}, parts = nil, fy = floorY or (origin.Y - 0.2) }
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
						local c = coinTmpl:Clone(); c.Size = coinSize; c.Anchored = true; c.CanCollide = false; c.CanQuery = false; c.CanTouch = false; c.CastShadow = false; c.CFrame = FAR; c.Parent = set; b.parts[i] = c
					else
						b.parts[i] = part({ Size = V3(0.4, 0.4, 0.4), Color = rgb(116, 90, 62), Material = Enum.Material.Ground, CFrame = FAR, CastShadow = false })
					end
				end
			end
			for i, e in b.v do
				local p = b.o + e.v * dt + V3(0, -GRAV / 2 * dt * dt, 0)
				if p.Y < b.fy + 0.3 and dt > 0.2 then p = V3(p.X, b.fy + 0.3, p.Z) end
				local fade = clamp01((b.life - dt) / 0.25)
				b.parts[i].Transparency = 1 - fade
				b.parts[i].CFrame = CF(p) * ANG(e.ph + e.spin * dt, e.ph * 2 + e.spin * 0.7 * dt, 0)
			end
		elseif b.parts then
			for _, p in b.parts do p:Destroy() end
			b.parts = nil
		end
	end
end

local function tag(lines, studsW, studsH)
	local holder = part({ Size = V3(0.2, 0.2, 0.2), Transparency = 1, CFrame = FAR, CastShadow = false })
	local bb = Instance.new("BillboardGui"); bb.Size = UDim2.fromScale(studsW, studsH); bb.LightInfluence = 0; bb.MaxDistance = 2000; bb.Brightness = 1.3; bb.AlwaysOnTop = true; bb.Parent = holder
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
local tagCrown = tag({ { text = "LEGENDARY", h = 0.34, color = GOLD }, { text = "+600 / HOUR", h = 0.66, color = GOLD } }, 6.5, 1.9)
local tagRoman = tag({ { text = "EPIC", h = 0.34, color = PURPLE }, { text = "+120 / HOUR", h = 0.66, color = PURPLE } }, 6.5, 1.9)
local tagShoe = tag({ { text = "COMMON", h = 0.34, color = GREY }, { text = "+1 / HOUR", h = 0.66, color = GREY } }, 5.0, 1.6)
local tagDay = tag({ { text = "DAY 1", h = 1, color = RED, stroke = 4, strokeColor = rgb(90, 0, 0) } }, 9, 2.4)
local tagUni = tag({ { text = "UNIKAT", h = 0.6, color = WHITE, stroke = 4 }, { text = "#1/1", h = 0.4, color = GOLD, stroke = 3 } }, 10.8, 4.3)
local tagMil = tag({ { text = "+1,000,000", h = 0.62, color = GOLD, stroke = 4 }, { text = "/ HOUR", h = 0.38, color = WHITE } }, 12.2, 4.0)
local tagRank = tag({ { text = "#1 RICHEST", h = 0.5, color = GOLD }, { text = "fennixol", h = 0.5, color = WHITE } }, 7.2, 2.4)
local tagPlaque = tag({ { text = "GRANDPA'S SHOE", h = 0.55, color = WHITE }, { text = "+1 / HOUR", h = 0.45, color = GREY } }, 4.7, 1.2)
local tagTitle = tag({ { text = "DIG A MUSEUM", h = 0.32, color = GOLD, stroke = 4 }, { text = "RELEASE:", h = 0.16, color = WHITE, stroke = 4 }, { text = "DECEMBER 20, 2026", h = 0.3, color = rgb(255, 70, 70), stroke = 6, strokeColor = rgb(0, 0, 0) }, { text = "PLAYTEST IN OUR DISCORD", h = 0.22, color = WHITE, stroke = 5 } }, 3.44, 1.5)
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

local oldGui = player.PlayerGui:FindFirstChild("FilmGui"); if oldGui then oldGui:Destroy() end
local gui = Instance.new("ScreenGui"); gui.Name = "FilmGui"; gui.IgnoreGuiInset = true; gui.DisplayOrder = 999; gui.ResetOnSpawn = false; gui.Parent = player:WaitForChild("PlayerGui")
local white = Instance.new("Frame"); white.Size = UDim2.fromScale(1, 1); white.BackgroundColor3 = Color3.new(1, 1, 1); white.BackgroundTransparency = 1; white.BorderSizePixel = 0; white.Parent = gui
local black = Instance.new("Frame"); black.Size = UDim2.fromScale(1, 1); black.BackgroundColor3 = Color3.new(0, 0, 0); black.BackgroundTransparency = 1; black.BorderSizePixel = 0; black.Parent = gui
local titleCard = Instance.new("Frame"); titleCard.AnchorPoint = Vector2.new(0.5, 0.5); titleCard.Position = UDim2.fromScale(0.5, 0.3); titleCard.Size = UDim2.fromScale(0.92, 0.2); titleCard.BackgroundTransparency = 1; titleCard.Visible = false; titleCard.Parent = gui
local titleScale = Instance.new("UIScale"); titleScale.Parent = titleCard
do
	local y = 0
	for _, ln in { { "DIG A MUSEUM", 0.32, GOLD, 4 }, { "RELEASE:", 0.16, WHITE, 4 }, { "DECEMBER 20, 2026", 0.3, rgb(255, 70, 70), 6 }, { "PLAYTEST IN OUR DISCORD", 0.22, WHITE, 5 } } do
		local l = Instance.new("TextLabel"); l.BackgroundTransparency = 1; l.Size = UDim2.fromScale(1, ln[2]); l.Position = UDim2.fromScale(0, y); y += ln[2]
		l.Font = Enum.Font.Arcade; l.TextScaled = true; l.Text = ln[1]; l.TextColor3 = ln[3]
		local st = Instance.new("UIStroke"); st.Thickness = ln[4]; st.Color = Color3.new(0, 0, 0); st.Parent = l
		l.Parent = titleCard
	end
end
local marker = Instance.new("Frame"); marker.Size = UDim2.fromScale(1, 1); marker.BackgroundColor3 = Color3.fromRGB(255, 0, 255); marker.BorderSizePixel = 0; marker.Visible = false; marker.ZIndex = 5; marker.Parent = gui

---------------------------------------------------------------------------------------------------
-- places (world coordinates of the village)
---------------------------------------------------------------------------------------------------
local function gp(x, z) return V3(x, groundY(x, z), z) end
local SQ = gp(3000, 0)
local GARDEN = gp(2982.5, -44)                 -- in front of the school
local RIVER = gp(3033.5, 12)                   -- east bank, the river is at x = 3046
local YARD = gp(2957, 4)                       -- in front of my shack (shack front faces +x)
local SHOPF = 103.1                            -- shop floor height
local SHOP = V3(3027.4, SHOPF, -50)            -- I stand here, the counter is at x = 3030.2
local CLEAR = gp(3000, -135)                   -- forest clearing
local MUSE = gp(3000, 36)                      -- plaza in front of the museum (museum front faces -z)
local UNI = V3(CLEAR.X + 1, CLEAR.Y, CLEAR.Z - 1)

-- holes
hole(GARDEN.X, GARDEN.Z, -1, 9.05)
hole(RIVER.X + 2.4, RIVER.Z, -1, 14.3)
hole(YARD.X + 2.4, YARD.Z, 14.2, 19.8)
hole(YARD.X + 2.4, YARD.Z, 23.1, 29.2)
do
	local r = Random.new(3)
	for i = 1, 22 do
		local a = r:NextNumber(-1.4, 1.4); local d = r:NextNumber(4, 13)
		hole(YARD.X + math.cos(a) * d, YARD.Z + math.sin(a) * d, (i <= 6) and 24.5 or 26.6, 29.2)
	end
end
hole(UNI.X, UNI.Z, 37.9, 45.5)
local SQHOLES = { { -9, -7 }, { 8, -9 }, { -10, 7 }, { 9, 8 }, { 0, -12 }, { 13, -1 }, { -13, 1 } }
for _, h in SQHOLES do hole(SQ.X + h[1], SQ.Z + h[2], -1, 4.2) end

-- coins
for i, h in SQHOLES do
	local t0 = -1.0 + (i * 0.37) % 1.1
	while t0 < 4.3 do burst(t0, V3(SQ.X + h[1], SQ.Y + 0.4, SQ.Z + h[2]), 7, 21, 5, "coin", 1.5, SQ.Y); t0 += 1.2 end
end
burst(2.9, V3(SQ.X + 8, SQ.Y + 4, SQ.Z - 9), 44, 17, 9, "coin", 1.9, SQ.Y)
local crownPos = GARDEN + V3(0, 5.6, 0)
burst(5.05, GARDEN + V3(0, 0.4, 0), 12, 14, 6, "dirt", 1.0)
do local t0 = 6.1; while t0 < 9.0 do burst(t0, crownPos, 9, 9, 5, "coin", 1.3, GARDEN.Y); t0 += 0.3 end end
local romanPos = RIVER + V3(2.4, 5.2, 0)
burst(10.25, RIVER + V3(2.4, 0.4, 0), 12, 14, 6, "dirt", 1.0)
do local t0 = 12.3; while t0 < 14.2 do burst(t0, romanPos, 4, 8, 4, "coin", 1.3, RIVER.Y); t0 += 0.6 end end
local shoePos = YARD + V3(2.4, 4.4, 0)
burst(T.shoe, YARD + V3(2.4, 0.4, 0), 12, 13, 6, "dirt", 1.0)
burst(18.1, shoePos, 1, 6, 1.5, "coin", 1.4, YARD.Y)
for i = 0, 18 do burst(23.3 + i * 0.17, YARD + V3(2.4, 0.4, 0), 4, 11, 5, "dirt", 0.8) end
for i = 0, 14 do burst(26.7 + i * 0.16, YARD + V3(2.4, 0.4, 0), 5, 12, 5, "dirt", 0.8) end
for i = 0, 6 do burst(37.9 + i * 0.14, UNI + V3(0, 0.4, 0), 8, 15, 7, "dirt", 0.9) end
local uniPos = UNI + V3(0, 6.4, 0)
do local t0 = 43.2; while t0 < 45.4 do burst(t0, uniPos, 30, 24, 15, "coin", 2.1, CLEAR.Y); t0 += 0.24 end end
burst(31.6, V3(3027.4, SHOPF + 3.4, -50), 20, 10, 5, "coin", 1.4, SHOPF)
do local t0 = S[10] - 0.1; while t0 < S[11] do burst(t0, MUSE + V3(0, 8, 6), 14, 18, 12, "coin", 1.9, MUSE.Y); t0 += 0.32 end end
do local t0 = S[12] + 0.2; while t0 < T.total do burst(t0, MUSE + V3(0, 10, 8), 10, 16, 14, "coin", 2.0, MUSE.Y); t0 += 0.45 end end

---------------------------------------------------------------------------------------------------
-- lighting moods
---------------------------------------------------------------------------------------------------
local atm = Lighting:FindFirstChildOfClass("Atmosphere") or Instance.new("Atmosphere", Lighting)
local bloom = Lighting:FindFirstChildOfClass("BloomEffect") or Instance.new("BloomEffect", Lighting)
local rays_ = Lighting:FindFirstChildOfClass("SunRaysEffect") or Instance.new("SunRaysEffect", Lighting)
local cc = Lighting:FindFirstChildOfClass("ColorCorrectionEffect") or Instance.new("ColorCorrectionEffect", Lighting)
local dof = Lighting:FindFirstChildOfClass("DepthOfFieldEffect") or Instance.new("DepthOfFieldEffect", Lighting)
local clouds = workspace.Terrain:FindFirstChildOfClass("Clouds") or Instance.new("Clouds", workspace.Terrain)
local MOODS = {
	morning = { clock = 7.9, bright = 1.6, amb = rgb(70, 66, 74), out = rgb(120, 112, 118), expo = -0.15, ad = 0.36, ah = 2.0, ac = rgb(214, 196, 170), adc = rgb(120, 104, 90), ag = 0.4, con = 0.1, sat = -0.2, tint = rgb(255, 232, 206), bl = 0.55, sr = 0.06, cl = 0.35, cd = 0.4, cc = rgb(255, 245, 235), night = 0 },
	soft = { clock = 10.5, bright = 1.5, amb = rgb(70, 70, 78), out = rgb(118, 118, 126), expo = -0.2, ad = 0.36, ah = 1.9, ac = rgb(200, 205, 215), adc = rgb(110, 115, 125), ag = 0.2, con = 0.08, sat = -0.2, tint = rgb(252, 238, 222), bl = 0.45, sr = 0.04, cl = 0.45, cd = 0.45, cc = rgb(250, 250, 250), night = 0 },
	cloudy = { clock = 13, bright = 1.1, amb = rgb(66, 70, 80), out = rgb(104, 108, 120), expo = -0.25, ad = 0.38, ah = 1.8, ac = rgb(176, 182, 194), adc = rgb(100, 104, 115), ag = 0, con = 0.08, sat = -0.18, tint = rgb(232, 238, 250), bl = 0.3, sr = 0, cl = 0.75, cd = 0.7, cc = rgb(200, 204, 212), night = 0 },
	sad = { clock = 13, bright = 0.7, amb = rgb(56, 60, 72), out = rgb(84, 90, 104), expo = -0.35, ad = 0.45, ah = 2.6, ac = rgb(150, 158, 172), adc = rgb(80, 86, 98), ag = 0, con = 0.12, sat = -0.55, tint = rgb(205, 218, 240), bl = 0.2, sr = 0, cl = 0.92, cd = 0.85, cc = rgb(150, 154, 164), night = 0.3 },
	night = { clock = 0.4, bright = 0.35, amb = rgb(26, 30, 48), out = rgb(44, 52, 84), expo = 0.25, ad = 0.42, ah = 1.6, ac = rgb(56, 64, 96), adc = rgb(30, 34, 54), ag = 0, con = 0.15, sat = -0.2, tint = rgb(176, 196, 255), bl = 0.9, sr = 0, cl = 0.85, cd = 0.8, cc = rgb(70, 76, 96), night = 1 },
	dawn = { clock = 6.1, bright = 1.4, amb = rgb(70, 56, 60), out = rgb(130, 100, 100), expo = -0.05, ad = 0.38, ah = 1.8, ac = rgb(240, 170, 130), adc = rgb(150, 90, 80), ag = 0.8, con = 0.14, sat = 0.1, tint = rgb(255, 214, 190), bl = 0.8, sr = 0.18, cl = 0.4, cd = 0.4, cc = rgb(255, 210, 190), night = 0.2 },
	shop = { clock = 16.8, bright = 1.0, amb = rgb(48, 38, 30), out = rgb(70, 60, 52), expo = 0.1, ad = 0.2, ah = 0.5, ac = rgb(200, 170, 140), adc = rgb(100, 80, 60), ag = 0, con = 0.12, sat = 0.04, tint = rgb(255, 226, 196), bl = 0.8, sr = 0, cl = 0.3, cd = 0.3, cc = rgb(255, 230, 210), night = 1 },
	forest = { clock = 17.7, bright = 1.1, amb = rgb(54, 48, 62), out = rgb(90, 80, 100), expo = -0.1, ad = 0.55, ah = 2.2, ac = rgb(180, 150, 160), adc = rgb(90, 70, 86), ag = 0.5, con = 0.14, sat = -0.05, tint = rgb(240, 214, 230), bl = 0.6, sr = 0.25, cl = 0.3, cd = 0.3, cc = rgb(255, 200, 190), night = 0.6 },
	dark = { clock = 19.4, bright = 0.9, amb = rgb(60, 58, 84), out = rgb(84, 80, 118), expo = 0.95, ad = 0.6, ah = 1.4, ac = rgb(50, 52, 84), adc = rgb(24, 24, 44), ag = 0, con = 0.18, sat = -0.15, tint = rgb(190, 196, 255), bl = 1.2, sr = 0, cl = 0.5, cd = 0.5, cc = rgb(60, 60, 80), night = 1 },
	reveal = { clock = 19.4, bright = 0.6, amb = rgb(60, 58, 70), out = rgb(90, 86, 110), expo = 0.25, ad = 0.45, ah = 1.0, ac = rgb(120, 110, 140), adc = rgb(60, 50, 80), ag = 0, con = 0.16, sat = 0.05, tint = rgb(255, 240, 220), bl = 1.4, sr = 0, cl = 0.3, cd = 0.3, cc = rgb(120, 110, 140), night = 1 },
	golden = { clock = 17.2, bright = 1.9, amb = rgb(76, 62, 56), out = rgb(130, 110, 100), expo = -0.1, ad = 0.3, ah = 1.2, ac = rgb(255, 200, 150), adc = rgb(160, 110, 80), ag = 0.6, con = 0.12, sat = 0.12, tint = rgb(255, 226, 196), bl = 0.7, sr = 0.15, cl = 0.3, cd = 0.35, cc = rgb(255, 225, 200), night = 0.15 },
	sunset = { clock = 17.85, bright = 1.6, amb = rgb(80, 56, 56), out = rgb(130, 96, 96), expo = 0, ad = 0.32, ah = 1.4, ac = rgb(255, 170, 130), adc = rgb(170, 90, 70), ag = 0.9, con = 0.14, sat = 0.15, tint = rgb(255, 214, 190), bl = 0.8, sr = 0.2, cl = 0.35, cd = 0.35, cc = rgb(255, 200, 180), night = 0.5 },
}
local lights = {}
for _, d in village:GetDescendants() do
	if d:IsA("BasePart") and (d.Name == "Window" or d.Name == "Lamp" or d.Name == "Lantern") then table.insert(lights, { p = d, l = d:FindFirstChildOfClass("PointLight"), mat = d.Material, kind = d.Name }) end
end
local lastNight = -1
local function mood(a, b, k)                    -- blend two moods
	local A_, B_ = MOODS[a], MOODS[b or a]
	k = b and k or 0
	local function L(key) return lerp(A_[key], B_[key], k) end
	local function C(key) return A_[key]:Lerp(B_[key], k) end
	Lighting.ClockTime = L("clock"); Lighting.Brightness = L("bright"); Lighting.Ambient = C("amb"); Lighting.OutdoorAmbient = C("out"); Lighting.ExposureCompensation = L("expo")
	Lighting.GeographicLatitude = 35
	atm.Density = L("ad"); atm.Haze = L("ah"); atm.Color = C("ac"); atm.Decay = C("adc"); atm.Glare = L("ag"); atm.Offset = 0.1
	cc.Enabled = true; cc.Contrast = L("con"); cc.Saturation = L("sat"); cc.TintColor = C("tint"); cc.Brightness = 0
	bloom.Enabled = true; bloom.Intensity = L("bl"); bloom.Size = 28; bloom.Threshold = 1.6
	rays_.Enabled = true; rays_.Intensity = L("sr"); rays_.Spread = 0.6
	clouds.Cover = L("cl"); clouds.Density = L("cd"); clouds.Color = C("cc")
	local n = L("night")
	if math.abs(n - lastNight) > 0.01 then
		lastNight = n
		for _, e in lights do
			local on = n > 0.45
			if e.kind == "Lantern" then if e.l then e.l.Brightness = 1.8 end
			else
				e.p.Material = on and NEON or e.mat
				e.p.Color = on and rgb(255, 190, 110) or rgb(255, 214, 150)
				if e.l then e.l.Brightness = on and 1.6 or 0 end
			end
		end
	end
end

---------------------------------------------------------------------------------------------------
-- camera: key frames per scene, eased, light handheld drift, depth of field on the subject
---------------------------------------------------------------------------------------------------
local function K(t, pos, look, fov) return { t = t, pos = pos, look = look, fov = fov or 50 } end
local function keyCam(t, keys)
	if t <= keys[1].t then return keys[1] end
	for i = 1, #keys - 1 do
		local a, b = keys[i], keys[i + 1]
		if t < b.t then
			local k = smoother(prog(t, a.t, b.t))
			return { pos = a.pos:Lerp(b.pos, k), look = a.look:Lerp(b.look, k), fov = lerp(a.fov, b.fov, k) }
		end
	end
	return keys[#keys]
end
local CAMK = 1.35
local function shoot(t, c, shake, focus)
	shake = shake or 0.05
	local pos = c.look + (c.pos - c.look) * CAMK + V3(math.noise(t * 0.7, 1.3) * shake, math.noise(t * 0.7, 2.7) * shake, math.noise(t * 0.7, 4.1) * shake)
	local look = c.look + V3(math.noise(t * 0.5, 7.7) * shake * 0.6, math.noise(t * 0.5, 9.1) * shake * 0.6, 0)
	cam.CameraType = Enum.CameraType.Scriptable
	cam.CFrame = CFrame.lookAt(pos, look)
	cam.FieldOfView = math.deg(2 * math.atan(math.tan(math.rad(c.fov) / 2) * (workspace:GetAttribute("FilmFovK") or 2.0)))
	dof.Enabled = true
	dof.FocusDistance = focus or (pos - look).Magnitude
	dof.InFocusRadius = math.max(4, dof.FocusDistance * 0.35)
	dof.FarIntensity = 0.35; dof.NearIntensity = 0.25
end

---------------------------------------------------------------------------------------------------
-- render one moment of the film
---------------------------------------------------------------------------------------------------
local posed = {}
local function put(a, pos, yaw, build, face, t, ph)
	posed[a] = true
	local p = newPose()
	build(p)
	a.root.CFrame = CF(pos.X, pos.Y + a.rootH + p.y, pos.Z) * ANG(0, rad(yaw), 0)
	applyPose(a, p)
	if face then
		local f = table.clone(face)
		local bl = blink(t, ph or 0)
		if bl > 0 then table.insert(f, { "blinkL", 0 }) end
		setFace(a, f)
		if a.face and bl > 0 then a.face.LeftEyeClosed = math.max(a.face.LeftEyeClosed, bl); a.face.RightEyeClosed = math.max(a.face.RightEyeClosed, bl) end
	end
end
FACES.blinkL = {}
local function yawTo(from, to) return math.deg(math.atan2(-(to.X - from.X), -(to.Z - from.Z))) end

local titleK = 0
local function render(t)
	posed = {}
	titleK = 0
	CAMK = (t >= S[7] and t < 33.6) and 1.0 or 1.0
	local fade = 0
	local rainAmt = 0
	local shoeHeld = false
	local tool = "shovel"
	stinkOff()
	for _, s in sweat do s.CFrame = FAR end
	lantern.CFrame = FAR; lanternHandle.CFrame = FAR
	for _, r in rings do r.CFrame = FAR end
	glow.CFrame = FAR; for _, r in rays do r.CFrame = FAR end
	beam.CFrame = FAR
	place(crown, nil); place(roman, nil); place(shoe, nil); place(unikat, nil); place(bigPed, nil); place(smallPed, nil)
	for _, tg in { tagCrown, tagRoman, tagShoe, tagDay, tagUni, tagMil, tagRank, tagPlaque, tagTitle } do showTag(tg, nil, 0) end
	for _, b in { bub1, bub2, bub3 } do showTag(b, nil, 0) end
	local spin = ANG(0, t * 2.2, 0)
	for _, a in all do if a ~= me then showHeld(a, "shovel", true) end end

	if t < S[2] then
		-------- A: the village square, morning. Everybody digs and coins pop out.
		mood("morning")
		for i, h in SQHOLES do
			local a = extras[i]
			local hp = V3(SQ.X + h[1], SQ.Y, SQ.Z + h[2])
			local stand = hp + (SQ - hp).Unit * 2.6
			stand = V3(stand.X, groundY(stand.X, stand.Z), stand.Z)
			put(a, stand, yawTo(stand, hp), function(p) if i == 2 and t > 2.9 then A.cheer(p, t, i) else A.dig(p, t, i * 0.23) end end, { { (i == 2 and t > 2.9) and "joy" or "determined", 1 } }, t, i)
		end
		local k = smooth(prog(t, 0, S[2]))
		shoot(t, keyCam(t, { K(0, V3(3022, 132, -44), SQ + V3(0, 2, 0), 52), K(2.6, V3(3014, 112, -26), SQ + V3(2, 2, -2), 48), K(S[2], V3(3011, 106.5, -18.5), V3(3008, 104.5, -9), 42) }), 0.05)
	elseif t < S[3] then
		-------- B: the school garden. My teacher digs up a crown.
		mood("morning", "soft", prog(t, S[2], S[3]))
		local stand = GARDEN + V3(-2.7, 0, -0.6)
		local found = t >= 5.05
		local face = found and ((t < 5.5) and { { "shock", 1 } } or { { "joy", 1 } }) or { { "determined", 1 } }
		put(teacher, stand, yawTo(stand, GARDEN), function(p) if not found then A.dig(p, t, 0.1) elseif t < 5.5 then A.shock(p, t, 0, smooth(prog(t, 5.05, 5.3))) else A.cheer(p, t, 0) end end, face, t, 2)
		for i = 8, 9 do
			local st = GARDEN + V3(-6 + (i - 8) * 3, 0, 7 + (i - 8))
			st = V3(st.X, groundY(st.X, st.Z), st.Z)
			put(extras[i], st, yawTo(st, GARDEN), function(p) if found then A.shock(p, t, i, smooth(prog(t, 5.2, 5.6))) else A.idle(p, t, i) end end, { { found and "shock" or "neutral", 1 } }, t, i)
		end
		showHeld(teacher, "shovel", not found)
		place(crown, (t >= 5.0) and CF(crownPos.X, GARDEN.Y + lerp(-1, 5.6, outBack(prog(t, 5.0, 5.7))) + math.sin(t * 2.4) * 0.12, crownPos.Z) * spin * ANG(rad(12), 0, 0) or nil, 1.25)
		showTag(tagCrown, crownPos + V3(0, 2.6, 0), pop(t, 6.15))
		shoot(t, keyCam(t, { K(S[2], GARDEN + V3(9, 2.2, -7), GARDEN + V3(0.6, 2.4, -1), 46), K(5.0, GARDEN + V3(7.6, 2.0, -5.8), GARDEN + V3(0.6, 2.8, -1), 44), K(5.9, GARDEN + V3(6.2, 2.0, -8.4), GARDEN + V3(-1.2, 4.4, 0), 50), K(S[3], GARDEN + V3(5.0, 2.4, -7.6), GARDEN + V3(-1.2, 4.6, 0), 46) }), 0.05)
	elseif t < S[4] then
		-------- C: the river. My best friend finds a Roman coin.
		mood("soft")
		local stand = RIVER
		local found = t >= 10.25
		local face = found and ((t < 10.8) and { { "shock", 1 } } or { { "joy", 1 } }) or { { "determined", 1 } }
		put(friend, stand, yawTo(stand, RIVER + V3(2.4, 0, 0)), function(p) if not found then A.dig(p, t, 0.4) elseif t < 10.8 then A.shock(p, t, 0, smooth(prog(t, 10.25, 10.5))) else A.cheer(p, t, 1) end end, face, t, 3)
		showHeld(friend, "shovel", not found)
		local st = RIVER + V3(-5, 0, 6); st = V3(st.X, groundY(st.X, st.Z), st.Z)
		put(extras[7], st, yawTo(st, RIVER), function(p) A.idle(p, t, 7) end, { { found and "shock" or "neutral", 1 } }, t, 7)
		place(roman, (t >= 10.2) and CF(romanPos.X, RIVER.Y + lerp(-1, 5.2, outBack(prog(t, 10.2, 10.9))) + math.sin(t * 2.4) * 0.12, romanPos.Z) * ANG(0, t * 2.6, 0) or nil, 1.25)
		showTag(tagRoman, romanPos + V3(0, 2.6, 0), pop(t, 12.3))
		shoot(t, keyCam(t, { K(S[3], RIVER + V3(6, 1.2, 12), RIVER + V3(0.5, 2.6, 0), 44), K(10.2, RIVER + V3(5.6, 1.6, 8.6), RIVER + V3(1.2, 2.8, 0), 42), K(11.2, RIVER + V3(9.5, 2.0, 9.5), RIVER + V3(1.4, 4.0, 0), 50), K(S[4], RIVER + V3(8.6, 2.6, 8.4), RIVER + V3(1.4, 4.2, 0), 46) }), 0.05)
	elseif t < S[5] then
		-------- D: my yard. Hope, then Grandpa's old shoe.
		mood("soft", "cloudy", prog(t, 16.4, 19.0))
		local hp = YARD + V3(2.4, 0, 0)
		local found = t >= T.shoe
		local face
		if not found then face = { { "hopeful", 1 } }
		elseif t < 17.2 then face = { { "shock", 1 - prog(t, 16.9, 17.2) }, { "hopeful", prog(t, 16.9, 17.2) } }
		elseif t < 18.0 then face = { { "disgust", 1 } }
		else face = { { "sad", smooth(prog(t, 18.0, 18.5)) }, { "disgust", 1 - smooth(prog(t, 18.0, 18.5)) } } end
		put(me, YARD, yawTo(YARD, hp), function(p)
			if not found then A.dig(p, t, 0.5)
			elseif t < 18.0 then A.idle(p, t, 0); A.shock(p, t, 0, 0.5 * (1 - prog(t, 16.4, 17.2)))
			else A.sad(p, t, 0); A.holdUp(p, t, 0); p.J.LeftShoulder = V3(34, 0, 8); p.J.LeftElbow = V3(46, 0, 0) end
		end, face, t, 1)
		place(shoe, (found and t < 18.0) and CF(shoePos.X, YARD.Y + lerp(-1, 4.4, outBack(prog(t, T.shoe, T.shoe + 0.55))) + math.sin(t * 2) * 0.1, shoePos.Z) * ANG(rad(-15), t * 1.1, 0) or nil, 1.0)
		if found and t > T.shoe + 0.4 and t < 18.0 then stinkAt(t, shoePos, 0.8) end
		if t >= 18.0 then shoeHeld = true; stinkAt(t, me.held.shoe.low.Position, 0.6) end
		showTag(tagShoe, shoePos + V3(0, 2.3, 0), pop(t, 17.9))
		if t < 16.4 then
			shoot(t, keyCam(t, { K(S[4], YARD + V3(4, 3, 8), YARD + V3(1.2, 2.4, 0), 46), K(16.4, YARD + V3(3.2, 2.6, 6.4), YARD + V3(1.2, 2.6, 0), 42) }), 0.04)
		elseif t < 18.0 then
			shoot(t, keyCam(t, { K(16.4, YARD + V3(3.4, 2.8, 7.6), YARD + V3(1.3, 3.6, 0), 46), K(18.0, YARD + V3(3.0, 3.2, 6.6), YARD + V3(1.2, 3.9, 0), 42) }), 0.04)
		else
			shoot(t, keyCam(t, { K(18.0, YARD + V3(4.6, 3.8, 4.0), YARD + V3(0, 4.0, 0), 40), K(S[5], YARD + V3(3.8, 3.6, 3.2), YARD + V3(0, 4.0, 0), 36) }), 0.03)
		end
	elseif t < S[6] then
		-------- E: the square. Everybody laughs at me. The day turns grey, it starts to rain.
		mood("cloudy", "sad", smooth(prog(t, S[5], 21.6)))
		rainAmt = 0.45 * prog(t, 21.2, 22.6)
		local c = SQ + V3(4, 0, -8)
		c = V3(c.X, groundY(c.X, c.Z), c.Z)
		local camPos = c + V3(3, 0, -9)
		put(me, c, yawTo(c, camPos) + 10, function(p) A.sad(p, t, 0); A.holdUp(p, t, 0); p.J.LeftShoulder = V3(30, 0, 8); p.J.LeftElbow = V3(40, 0, 0) end, { { "sad", 1 } }, t, 1)
		shoeHeld = true
		local ring = { { teacher, -2.8, 2.6 }, { friend, 2.8, 2.6 }, { extras[1], -4.4, -0.6 }, { extras[2], 4.4, -0.4 }, { extras[3], -1.5, 4.4 }, { extras[4], 1.5, 4.6 }, { extras[5], -5, 3.4 }, { extras[6], 5.2, 3.0 } }
		for i, r in ring do
			local pos = c + V3(r[2], 0, r[3]); pos = V3(pos.X, groundY(pos.X, pos.Z), pos.Z)
			put(r[1], pos, yawTo(pos, c), function(p) A.laugh(p, t, i * 0.7, i % 3 == 1) end, { { "laugh", 1 } }, t, i)
		end
		local function bub(b, who, at) local k = (t < 22.2) and pop(t, at) or 0; showTag(b, k > 0 and (who.model.Head.Position + V3(0, 2.1, 0)) or nil, k) end
		bub(bub1, teacher, 19.95); bub(bub2, friend, 20.35); bub(bub3, extras[3], 20.75)
		local mh = c + V3(0, 4.2, 0)
		shoot(t, keyCam(t, { K(S[5], c + V3(2.5, 6.5, -10), c + V3(0, 3, 1), 50), K(21.2, c + V3(1.8, 4.4, -7.5), c + V3(0, 3.6, 0.5), 46), K(S[6], c + V3(1.0, 3.9, -4.8), mh + V3(0, -0.4, 0), 40) }), 0.03, nil)
	elseif t < 26.6 then
		-------- F: night, rain, lantern. I keep digging.
		mood("night")
		rainAmt = 1
		local hp = YARD + V3(2.4, 0, 0)
		put(me, YARD, yawTo(YARD, hp), function(p) A.dig(p, t, 0, 1.4) end, { { "determined", 1 } }, t, 1)
		lantern.CFrame = CF(YARD + V3(1.2, 0.5, -2.2)); lanternHandle.CFrame = CF(YARD + V3(1.2, 1.1, -2.2))
		tagDay.labels[1].Text = "DAY 1"
		showTag(tagDay, YARD + V3(-1, 8.6, -4), pop(t, S[6] + 0.1) * (1 + 0.03 * math.sin(t * 9)))
		shoot(t, keyCam(t, { K(S[6], YARD + V3(7.5, 4.2, 6.5), YARD + V3(1.2, 2.6, 0), 46), K(26.6, YARD + V3(5.8, 3.4, 5.2), YARD + V3(1.2, 2.8, 0), 42) }), 0.05)
	elseif t < S[7] then
		-------- G: sunrise time-lapse. Holes everywhere, sweat.
		local k = prog(t, 26.6, S[7])
		mood("dawn", "morning", k)
		Lighting.ClockTime = lerp(5.6, 8.4, k)
		local hp = YARD + V3(2.4, 0, 0)
		put(me, YARD, yawTo(YARD, hp), function(p) A.dig(p, t, 0, 2.3) end, { { "determined", 1 } }, t, 1)
		for i, s in sweat do
			local ph = (t * 1.3 + i / 3) % 1
			local hd = me.model.Head.Position
			s.CFrame = CF(hd + V3(0.3 * math.cos(i * 2), 0.4 - ph * 1.8, 0.3 * math.sin(i * 2))); s.Transparency = 0.2 + ph * 0.8
		end
		tagDay.labels[1].Text = (t < 27.9) and "DAY 7" or "DAY 30"
		showTag(tagDay, YARD + V3(-1, 9.5, -4), pop(t, (t < 27.9) and 26.65 or 27.9) * (1 + 0.03 * math.sin(t * 9)))
		shoot(t, keyCam(t, { K(26.6, YARD + V3(5, 17, 3), YARD + V3(1.5, 0, 0), 50), K(S[7], YARD + V3(7, 25, 7), YARD + V3(1.5, 0, 0), 54) }), 0.02)
	elseif t < 33.6 then
		-------- H: the tool shop. All coins into better tools.
		mood("shop")
		local counter = V3(3030.2, SHOPF, -50)
		local gold = t >= 31.6
		local give = (t >= 29.6 and t < 30.6) and math.sin(prog(t, 29.6, 30.6) * math.pi) or 0
		put(me, SHOP, yawTo(SHOP, counter), function(p)
			if gold then A.cheer(p, t, 0) elseif t >= 30.6 then A.idle(p, t, 0); A.detect(p, t, 0, 1.2) else A.idle(p, t, 0); A.coinGive(p, t, 0, give) end
		end, { { gold and "joy" or ((t >= 30.6) and "happy" or "hopeful"), 1 } }, t, 1)
		tool = gold and "gold" or ((t >= 30.6) and "detector" or "none")
		local keeper = V3(3032.4, SHOPF, -50)
		put(extras[10], keeper, yawTo(keeper, SHOP), function(p) A.idle(p, t, 3); if t > 30.4 and t < 31.4 then A.point(p, t, 0) end end, { { "happy", 1 } }, t, 4)
		showHeld(extras[10], "shovel", false)
		for i = 1, 10 do
			local c = counterCoins[i]
			if not c then c = coinTmpl:Clone(); c.Size = coinSize; c.Anchored = true; c.CanCollide = false; c.CanQuery = false; c.CastShadow = false; c.Parent = set; counterCoins[i] = c end
			local on = t >= 29.9 + i * 0.05 and t < 31.5
			c.CFrame = on and (CF(3029.6 + (i % 3) * 0.3, SHOPF + 2.92 + math.floor(i / 3) * 0.12, -50.5 + (i % 4) * 0.3) * ANG(0, i, rad(90))) or FAR
		end
		if t < 30.8 then
			shoot(t, keyCam(t, { K(S[7], V3(3032.4, SHOPF + 4.6, -55.2), V3(3028.2, SHOPF + 3.1, -49.8), 50), K(30.8, V3(3032.2, SHOPF + 4.4, -54.6), V3(3028.0, SHOPF + 3.1, -49.8), 46) }), 0.03)
		else
			shoot(t, keyCam(t, { K(30.8, V3(3030.4, SHOPF + 3.9, -52.8), SHOP + V3(0, 3.3, 0), 54), K(33.6, V3(3030.2, SHOPF + 3.7, -52.2), SHOP + V3(0, 3.5, 0), 48) }), 0.03)
		end
	elseif t < 36.3 then
		-------- I: into the forest at dusk with the golden detector.
		mood("forest")
		tool = "gold"
		local k = prog(t, 33.6, 36.3)
		local pos = V3(3000.2, 0, lerp(-104, -126, k)); pos = V3(pos.X, groundY(pos.X, pos.Z), pos.Z)
		put(me, pos, 0, function(p) A.walk(p, t, 0, 1.3, false); A.detect(p, t, 0, 2.4) end, { { (t > 34.4) and "hopeful" or "determined", 1 } }, t, 1)
		shoot(t, keyCam(t, { K(33.6, pos + V3(-3.5, 2.2, -7.5), pos + V3(0, 2.6, 0), 46), K(36.3, pos + V3(-2.6, 1.6, -6.4), pos + V3(0, 2.4, 0), 44) }), 0.06)
	elseif t < S[9] then
		-------- J: the clearing. The detector screams. Flash.
		mood("dark", "reveal", prog(t, T.flash - 0.4, T.flash))
		tool = (t < 37.9) and "gold" or "shovel"
		local pos = UNI + V3(-1.1, 0, 2.3)
		local k = prog(t, 36.3, T.flash)
		put(me, pos, yawTo(pos, UNI), function(p)
			if t < 37.9 then A.idle(p, t, 0); A.detect(p, t, 0, 5) else A.dig(p, t, 0, 2.8) end
			if t > 38.3 then A.shock(p, t, 0, prog(t, 38.3, 38.7)) end
		end, { { (t > 38.3) and "shock" or "determined", 1 } }, t, 1)
		local s = lerp(1.5, 7, k)
		glow.Size = V3(0.1, s, s); glow.Transparency = lerp(0.6, 0, k); glow.CFrame = CF(UNI + V3(0, 0.12, 0)) * ANG(0, 0, rad(90))
		glow:FindFirstChildOfClass("PointLight").Brightness = lerp(0.5, 4, k)
		for i, r in rays do
			local kk = prog(t, 37.9 + i * 0.06, T.flash)
			local len = 2 + 26 * kk
			r.Size = V3(0.35 + kk * 0.5, 0.35 + kk * 0.5, len)
			r.CFrame = (kk <= 0) and FAR or (CF(UNI) * ANG(0, i * 0.628 + t * 0.6, 0) * ANG(rad(50 + (i % 3) * 14), 0, 0) * CF(0, 0, -len / 2))
		end
		local shake = 0.05 + 0.25 * k
		if t < 37.9 then
			shoot(t, keyCam(t, { K(36.3, UNI + V3(3.4, 2.8, 4.6), pos + V3(0, 2.4, 0), 48), K(37.9, UNI + V3(2.6, 2.4, 3.6), pos + V3(0.4, 2.0, -0.6), 44) }), shake)
		else
			shoot(t, keyCam(t, { K(37.9, UNI + V3(6, 2.4, 7.5), pos + V3(0, 2.4, 0), 50), K(S[9], UNI + V3(4.6, 2.2, 6), pos + V3(0, 3.0, 0), 44) }), shake)
		end
	elseif t < S[10] then
		-------- K/L: the Unikat. Then the whole village comes running.
		mood("reveal")
		local pos = UNI + V3(-1.6, 0, 3.4)
		local stage2 = t >= 42.9
		put(me, pos, yawTo(pos, UNI), function(p) if t < 41.4 then A.shock(p, t, 0, 1) else A.cheer(p, t, 0) end end, { { (t < 41.4) and "shock" or "joy", 1 } }, t, 1)
		place(unikat, CF(uniPos + V3(0, math.sin(t * 1.8) * 0.25, 0)) * ANG(0, t * 1.4, rad(8)), 1.25)
		beam.CFrame = CF(uniPos.X, uniPos.Y + 203.5, uniPos.Z) * ANG(0, 0, rad(90))
		glow.Size = V3(0.1, 9, 9); glow.Transparency = 0.6; glow.CFrame = CF(UNI + V3(0, 0.12, 0)) * ANG(0, 0, rad(90))
		glow:FindFirstChildOfClass("PointLight").Brightness = 3
		showTag(tagUni, uniPos + V3(0, 6.2, 0), (not stage2) and pop(t, 40.1) or 0)
		showTag(tagMil, uniPos + V3(0, 5.6, 0), stage2 and pop(t, 43.36) * (1 + 0.03 * math.sin(t * 10)) or 0)
		if stage2 then
			local crowd = { teacher, friend, extras[1], extras[2], extras[3], extras[4], extras[5], extras[6] }
			for i, a in crowd do
				local ang = rad(-60 + (i - 1) * 17)
				local d = lerp(18, 11.5, smooth(prog(t, 42.9, 44.2))) + (i % 2) * 1.6
				local p0 = UNI + V3(math.sin(ang) * d, 0, math.cos(ang) * d); p0 = V3(p0.X, groundY(p0.X, p0.Z), p0.Z)
				local arriving = t < 44.2
				put(a, p0, yawTo(p0, UNI), function(p) if arriving then A.walk(p, t, i * 0.3, 2.2) else A.shock(p, t, i, 1) end end, { { "shock", 1 } }, t, i)
				showHeld(a, "shovel", false)
			end
			shoot(t, keyCam(t, { K(42.9, UNI + V3(3, 3.6, -9), UNI + V3(0, 3.4, 4), 52), K(S[10], UNI + V3(2, 6, -11), uniPos + V3(0, -1, 3), 56) }), 0.04)
		else
			local a0 = lerp(30, 80, smooth(prog(t, S[9], 42.9)))
			local c = UNI + V3(math.sin(rad(a0)) * 9.5, lerp(1.2, 2.6, prog(t, S[9], 42.9)), math.cos(rad(a0)) * 9.5)
			shoot(t, { pos = c, look = uniPos + V3(-0.8, -1.4, 1.6), fov = lerp(56, 48, prog(t, S[9], 42.9)) }, 0.04)
		end
	elseif t < S[11] then
		-------- M: the museum, golden hour. The kid with the shoe is now the richest.
		mood("golden")
		tool = "none"
		local p0 = MUSE + V3(-3.2, 0, 1)
		put(me, p0, 0, function(p) A.idle(p, t, 0); A.wave(p, t, 0) end, { { "joy", 1 } }, t, 1)
		place(bigPed, CF(MUSE + V3(1.2, 0, 2.6))); place(smallPed, CF(MUSE + V3(5.6, 0, 2.6)))
		place(unikat, CF(MUSE + V3(1.2, 4.9 + math.sin(t * 1.8) * 0.12, 2.6)) * ANG(0, t * 1.4, rad(8)), 0.62)
		place(shoe, CF(MUSE + V3(5.6, 2.75, 2.6)) * ANG(0, rad(200) + t * 0.5, 0), 0.9)
		stinkAt(t, MUSE + V3(5.6, 2.7, 2.6), 0.6)
		showTag(tagRank, MUSE + V3(-3.2, 6.9, 1), pop(t, S[10] + 0.3))
		showTag(tagPlaque, MUSE + V3(5.6, 4.6, 2.6), pop(t, 47.4))
		local crowd = { { extras[1], -12.5, -5.5 }, { extras[2], -3.0, -11 }, { extras[3], 4.2, -4.2 }, { extras[4], 7.4, -3.2 }, { extras[5], -7.5, -11.5 }, { extras[6], 6.2, -7.0 }, { extras[7], 9.2, -6.0 } }
		for i, r in crowd do
			local pos = MUSE + V3(r[2], 0, r[3]); pos = V3(pos.X, groundY(pos.X, pos.Z), pos.Z)
			put(r[1], pos, yawTo(pos, p0), function(p) A.cheer(p, t, i * 0.6) end, { { "joy", 1 } }, t, i)
			showHeld(r[1], "shovel", false)
		end
		local tp = MUSE + V3(-6, 0, -5); tp = V3(tp.X, groundY(tp.X, tp.Z), tp.Z)
		local fp = MUSE + V3(-7.6, 0, -3.6); fp = V3(fp.X, groundY(fp.X, fp.Z), fp.Z)
		put(teacher, tp, yawTo(tp, p0) - 15, function(p) A.crossed(p, t, 0) end, { { "jealous", 1 } }, t, 2)
		put(friend, fp, yawTo(fp, p0) + 10, function(p) A.crossed(p, t, 1) end, { { "jealous", 1 } }, t, 3)
		showHeld(teacher, "shovel", false); showHeld(friend, "shovel", false)
		if t < 47.4 then
			shoot(t, keyCam(t, { K(S[10], MUSE + V3(1.5, 6.5, -13), MUSE + V3(-1, 4.2, 1), 52), K(47.4, MUSE + V3(0.6, 5.2, -8.8), MUSE + V3(-1.2, 5.0, 1.5), 46) }), 0.04)
		else
			shoot(t, keyCam(t, { K(47.4, MUSE + V3(-4.0, 4.3, 0.2), MUSE + V3(-6.8, 4.0, -4.3), 44), K(S[11], MUSE + V3(-4.6, 4.2, -0.6), MUSE + V3(-6.8, 4.1, -4.3), 38) }), 0.03)
		end
	elseif t < S[12] then
		-------- N: close-up, a question to the viewer, a wink.
		mood("golden", "sunset", prog(t, S[11], S[12]))
		tool = "none"
		local p0 = MUSE + V3(-3.2, 0, 1)
		put(me, p0, 0, function(p) A.idle(p, t, 0); A.point(p, t, 0) end, { { (t > 49.9) and "smirk" or "happy", 1 } }, t, 1)
		place(bigPed, CF(MUSE + V3(1.2, 0, 2.6))); place(smallPed, CF(MUSE + V3(5.6, 0, 2.6)))
		place(unikat, CF(MUSE + V3(1.2, 4.9 + math.sin(t * 1.8) * 0.12, 2.6)) * ANG(0, t * 1.4, rad(8)), 0.62)
		place(shoe, CF(MUSE + V3(5.6, 2.75, 2.6)) * ANG(0, rad(200) + t * 0.5, 0), 0.9)
		shoot(t, keyCam(t, { K(S[11], p0 + V3(0.6, 4.4, -6.4), p0 + V3(0, 4.5, 0), 34), K(S[12], p0 + V3(0.3, 4.5, -4.4), p0 + V3(0, 4.6, 0), 30) }), 0.025)
	else
		-------- O: end card. Crane up over the museum at sunset, title.
		mood("sunset")
		tool = "none"
		local p0 = MUSE + V3(-3.2, 0, 1)
		put(me, p0, 0, function(p) A.idle(p, t, 0); A.wave(p, t, 0) end, { { "joy", 1 } }, t, 1)
		place(bigPed, CF(MUSE + V3(1.2, 0, 2.6))); place(smallPed, CF(MUSE + V3(5.6, 0, 2.6)))
		place(unikat, CF(MUSE + V3(1.2, 4.9 + math.sin(t * 1.8) * 0.12, 2.6)) * ANG(0, t * 1.4, rad(8)), 0.62)
		place(shoe, CF(MUSE + V3(5.6, 2.75, 2.6)) * ANG(0, rad(200) + t * 0.5, 0), 0.9)
		local crowd = { teacher, friend, extras[1], extras[2], extras[3], extras[4], extras[5], extras[6], extras[7] }
		for i, a in crowd do
			local pos = MUSE + V3(-13 + i * 2.6, 0, -3.5 - (i % 2) * 1.8 - math.abs(i - 5) * 0.4); pos = V3(pos.X, groundY(pos.X, pos.Z), pos.Z)
			put(a, pos, yawTo(pos, MUSE + V3(0, 0, 4)), function(p) A.cheer(p, t, i * 0.5) end, { { "joy", 1 } }, t, i)
			showHeld(a, "shovel", false)
		end
		local k = smooth(prog(t, S[12], T.total - 0.3))
		shoot(t, { pos = MUSE + V3(lerp(-2, 6, k), lerp(9.5, 26, k), lerp(-13, -44, k)), look = MUSE + V3(0, lerp(5, 9, k), 6), fov = lerp(52, 58, k) }, 0.02)
		titleK = pop(t, S[12] + 0.35)
		fade = prog(t, T.total - 0.25, T.total)
	end

	-- tools in hand
	showHeld(me, "shovel", tool == "shovel" and not shoeHeld)
	showHeld(me, "detector", tool == "detector"); showHeld(me, "gold", tool == "gold")
	showHeld(me, "shoe", shoeHeld)
	if tool == "gold" and t >= 34.0 and t < 37.9 then
		local gh = me.held.gold.low
		local n = 0
		for _, bt in T.beeps do
			local dt = t - bt
			if dt >= 0 and dt < 0.45 and n < #rings then
				n += 1
				local s = 0.9 + dt * 5
				rings[n].Size = V3(0.08, s, s); rings[n].Transparency = lerp(0.35, 1, dt / 0.45)
				rings[n].CFrame = CF(gh.Position.X, groundY(gh.Position.X, gh.Position.Z) + 0.15, gh.Position.Z) * ANG(0, 0, rad(90))
			end
		end
	end
	for _, h in holes do place(h.m, (t >= h.from and t < h.to) and CF(h.x, h.y or groundY(h.x, h.z), h.z) or nil) end
	for _, a in all do if not posed[a] then if a.shown ~= false then a.root.CFrame = FAR; a.shown = false end else a.shown = true end end
	drawRain(t, rainAmt)
	drawBursts(t)

	local wa = 0
	if t >= T.flash - 0.3 and t < T.flash then wa = prog(t, T.flash - 0.3, T.flash)
	elseif t >= T.flash and t < T.flash + 0.55 then wa = 1
	elseif t >= T.flash + 0.55 and t < T.flash + 1.2 then wa = 1 - prog(t, T.flash + 0.55, T.flash + 1.2) end
	white.BackgroundTransparency = 1 - wa
	black.BackgroundTransparency = 1 - fade
	titleCard.Visible = titleK > 0; titleScale.Scale = math.max(0.01, titleK)
end

local function hideOwn()
	local ch = player.Character
	if ch then for _, d in ch:GetDescendants() do if d:IsA("BasePart") or d:IsA("Decal") then d.LocalTransparencyModifier = 1; d.Transparency = 1 end end end
	for _, s in player.PlayerGui:GetChildren() do if s:IsA("ScreenGui") and s ~= gui then s.Enabled = false end end
	pcall(function() game:GetService("StarterGui"):SetCoreGuiEnabled(Enum.CoreGuiType.All, false) end)
end
hideOwn()
task.spawn(function() while set.Parent do hideOwn(); task.wait(0.5) end end)

local frames = 0
local function currentT()
	local start = workspace:GetAttribute("FilmStart")
	if start then
		local a, b, sp = workspace:GetAttribute("FilmA"), workspace:GetAttribute("FilmB"), workspace:GetAttribute("FilmSpeed")
		local now = os.clock()
		if now < start then marker.Visible = true; return a end
		local t = a + (now - start) * sp
		marker.Visible = t >= b
		return math.min(t, b - 0.001)
	end
	marker.Visible = false
	return workspace:GetAttribute("FilmHold") or 0
end
-- joints are written in PreSimulation (after the Animator), the rest right before the frame is drawn
local curT = 0
local conn = RS.PreSimulation:Connect(function()
	if not set.Parent then return end
	curT = currentT()
	local ok, err = pcall(render, curT)
	if not ok then workspace:SetAttribute("FilmError", tostring(err)) end
end)
RS:BindToRenderStep("FilmDirector", Enum.RenderPriority.Camera.Value + 20, function()
	if not set.Parent then RS:UnbindFromRenderStep("FilmDirector"); conn:Disconnect(); return end
	local t = currentT()
	if t ~= curT then curT = t; local ok, err = pcall(render, t); if not ok then workspace:SetAttribute("FilmError", tostring(err)) end end
	frames += 1
	workspace:SetAttribute("FilmFrames", frames)
end)
return "director v2 ready, ground " .. G

end
