// tags/seed.marko
const $template$2 = "<button> </button><button> </button>";
const $walks$2 = " D l D l";
const $setup$2 = [[], ["__tests__/tags/seed.marko/effect#0"]];
_shells({ "__tests__/tags/seed.marko": "__tests__/tags/seed.marko !__tests__/tags/seed.marko/effect#0; D l D ;<button> </button><button> </button>" });
var seed_default = _template("__tests__/tags/seed.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_p = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let s = 0;
	let t = input.p + s;
	_html(`<button>${_text_mark($scope0_id, "#text/1", s)}</button>${_el_mark($scope0_id, "#button/0")}<button>${_text_mark($scope0_id, "#text/3", t)}</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/tags/seed.marko/effect#0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/seed.marko/setup/input_p+s#2", $fg__input_p && "input_p");
	_patch_let($scope0_id, "__tests__/tags/seed.marko/fill/s#1", s);
	_scope($scope0_id, {
		input_p: input.p,
		s
	}, "__tests__/tags/seed.marko", 0, {
		input_p: ["input.p"],
		s: "1:6"
	}) || $fg__input_p && _patch_write($scope0_id, "PatchMarkedWrite:input_p", input.p, !_server_guard($scope0_reason, 0));
});

// tags/pair.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
const $setup$1 = [[], ["__tests__/tags/pair.marko/effect#0"]];
_shells({ "__tests__/tags/pair.marko": "__tests__/tags/pair.marko !__tests__/tags/pair.marko/effect#0; D ;<button> </button>" });
var pair_default = _template("__tests__/tags/pair.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_a = _filled_guard($scope0_reason, 1), $fg__input_b = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let s = 0;
	let t = input.a + input.b + s;
	_html(`<button>${_text_mark($scope0_id, "#text/1", t)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/pair.marko/effect#0");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/pair.marko/setup/input_a+input_b+s#2", (($fg__input_a ? " input_a" : "") + ($fg__input_b ? " input_b" : "")).slice(1));
	_patch_let($scope0_id, "__tests__/tags/pair.marko/fill/s#1", s);
	_scope($scope0_id, {
		input_a: input.a,
		input_b: input.b,
		s,
		t
	}, "__tests__/tags/pair.marko", 0, {
		input_a: ["input.a"],
		input_b: ["input.b"],
		s: "1:6",
		t: "2:6"
	}) || ($fg__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 1)), $fg__input_b && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = "<!><!><button class=m>m</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button class=m>m</button>",
	"__tests__/template.marko/shell#2": [[
		["__tests__/template.marko/setup/m#4"],
		[],
		["#childScope/0>", $setup$2],
		["#childScope/1>", $setup$2],
		["#childScope/2>", $setup$2],
		["#childScope/3>", $setup$2],
		["#childScope/4>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4) => `/${_w0}&/${_w1}&/${_w2}&/${_w3}&/${_w4}&`)($walks$2, $walks$2, $walks$2, $walks$2, $walks$1)};${/*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4) => `${_w0}${_w1}${_w2}${_w3}${_w4}`)($template$2, $template$2, $template$2, $template$2, $template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_x = _updates_from($scope0_reason, 1), $cg__input_x = _client_guard($scope0_reason, 1), $fg__input_x = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let m = 0;
	_for_of(input.more, (it) => {
		const $scope1_id = _scope_id();
		_set_scope_reason(2);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		seed_default({ p: m });
		_patch_child_end();
		_set_scope_reason(0);
		const $childScope2 = _peek_scope_id($scope1_id, "#childScope/1", 1);
		seed_default({ p: 1 });
		_patch_child_end();
		_set_scope_reason(6);
		const $childScope3 = _peek_scope_id($scope1_id, "#childScope/2", 2);
		seed_default({ p: m + input.x });
		_patch_child_end();
		_set_scope_reason($uf__input_x << 1);
		const $childScope4 = _peek_scope_id($scope1_id, "#childScope/3", 3);
		seed_default({ p: input.x });
		_patch_child_end();
		_set_scope_reason(14 | $uf__input_x << 5);
		const $childScope5 = _peek_scope_id($scope1_id, "#childScope/4", 4);
		pair_default({
			a: m,
			b: input.x
		});
		_patch_child_end();
		$cg__input_x && _patch_render($scope1_id, "__tests__/template.marko/setup/input_x#3");
		!$cg__input_x && _patch_render($scope1_id, "__tests__/template.marko/setup/input_x+m#5", _filled_guard($scope0_reason, 1) && "^input_x");
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope),
			"#childScope/1": _existing_scope($childScope2),
			"#childScope/2": _existing_scope($childScope3),
			"#childScope/3": _existing_scope($childScope4),
			"#childScope/4": _existing_scope($childScope5)
		}, "__tests__/template.marko", "2:2");
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#2", $scope0_reason, 0);
	_html(`<button class=m>m</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_x && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_x#3", "input_x");
	_patch_let($scope0_id, "__tests__/template.marko/fill/m#1", m);
	_scope($scope0_id, {
		input_x: input.x,
		m
	}, "__tests__/template.marko", 0, {
		input_x: ["input.x"],
		m: "1:6"
	}) || $fg__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 1));
}, 1);
