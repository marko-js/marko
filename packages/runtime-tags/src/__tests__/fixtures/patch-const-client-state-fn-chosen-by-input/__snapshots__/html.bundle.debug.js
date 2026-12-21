// template.marko
const $template = "<pre></pre><button>inc</button>";
const $walks = " b b";
const $setup = [[], ["__tests__/template.marko/effect#2"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#2; b ;<pre></pre><button>inc</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_mode = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let n = 0;
	const fn = input.mode === "a" ? _resume_scoped(() => "a" + n, "__tests__/template.marko/fn/$fn#0", $scope0_id) : _resume_scoped(() => "b" + n, "__tests__/template.marko/fn/$fn2#1", $scope0_id);
	_html(`<pre></pre>${_el_mark($scope0_id, "#pre/0")}<button>inc</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_script($scope0_id, "__tests__/template.marko/effect/fn#3");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_mode+n#5", $fg__input_mode && "input_mode");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#4", n);
	_scope($scope0_id, {
		input_mode: input.mode,
		n,
		fn
	}, "__tests__/template.marko", 0, {
		input_mode: ["input.mode"],
		n: "1:6",
		fn: "2:8"
	}) || $fg__input_mode && _patch_write($scope0_id, "PatchMarkedWrite:input_mode", input.mode, !_server_guard($scope0_reason, 0));
}, 1);
