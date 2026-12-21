// template.marko
const $template = "<pre></pre><button>+</button>";
const $walks = " b b";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1; b ;<pre></pre><button>+</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_x = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let s = {
		n: 1,
		get: _resume_scoped(() => s.n + input.x, "__tests__/template.marko/fn/$s#0", $scope0_id)
	};
	_html(`<pre></pre>${_el_mark($scope0_id, "#pre/0")}<button>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_script($scope0_id, "__tests__/template.marko/effect/s#2");
	$fg__input_x && _patch_let($scope0_id, "__tests__/template.marko/fill/s#3", s);
	_scope($scope0_id, {
		input_x: input.x,
		s,
		s_n: s?.n,
		s_get: s?.get
	}, "__tests__/template.marko", 0, {
		input_x: ["input.x"],
		s: "1:6",
		s_n: ["s.n", "1:6"],
		s_get: ["s.get", "1:6"]
	}) || $fg__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 0));
}, 1);
