// template.marko
const $template = "<button>toggle</button>";
const $walks = " b";
const $setup = [[], ["__tests__/template.marko/effect#2"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#2; ;<button>toggle</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_title = _server_guard($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !$sg__input_title);
	let upper = false;
	let n = 0;
	const up = _bind_resume(() => "U" + input.title, "__tests__/template.marko/fn/$up#0", $scope0_id);
	const low = _bind_resume(() => "l" + input.title, "__tests__/template.marko/fn/$low#1", $scope0_id);
	const pick = upper ? up : low;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_script($scope0_id, "__tests__/template.marko/effect/n+pick#3");
	_patch_render($scope0_id, "__tests__/template.marko/setup/upper+up+low#6", (($fg__input_title ? " up" : "") + ($fg__input_title ? " low" : "")).slice(1));
	_patch_let($scope0_id, "__tests__/template.marko/fill/upper#4", upper);
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#5", n);
	_scope($scope0_id, {
		input_title: input.title,
		upper,
		n,
		up,
		low,
		pick
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		upper: "1:6",
		n: "2:6",
		up: "3:8",
		low: "4:8",
		pick: "5:8"
	}) || ($fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:up", up, !$sg__input_title), $fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:low", low, !$sg__input_title));
}, 1);
