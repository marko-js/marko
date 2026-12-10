// tags/seed.marko
const $template$1 = "<button> </button><button> </button>";
const $walks$1 = " D l D l";
const $setup$1 = [[], ["c0"]];
_shells({ c: "c !c0; D l D ;<button> </button><button> </button>" });
var seed_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_p = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let s = 0;
	let t = input.p + s;
	_html(`<button>${_text_mark($scope0_id, "b", s)}</button>${_el_mark($scope0_id, "a")}<button>${_text_mark($scope0_id, "d", t)}</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "c0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "c1", $fg__input_p && "g");
	_patch_let($scope0_id, "c2", s);
	_scope($scope0_id, {
		g: input.p,
		h: s
	}) || $fg__input_p && _patch_write($scope0_id, "xg", input.p, !_server_guard($scope0_reason, 0));
});

// tags/pair.marko
const $template = "<button> </button>";
const $walks = " D l";
const $setup = [[], ["b0"]];
_shells({ b: "b !b0; D ;<button> </button>" });
var pair_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_a = _filled_guard($scope0_reason, 1), $fg__input_b = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let s = 0;
	let t = input.a + input.b + s;
	_html(`<button>${_text_mark($scope0_id, "b", t)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "b1", (($fg__input_a ? " e" : "") + ($fg__input_b ? " f" : "")).slice(1));
	_patch_let($scope0_id, "b2", s);
	_scope($scope0_id, {
		e: input.a,
		f: input.b,
		g: s,
		i: t
	}) || ($fg__input_a && _patch_write($scope0_id, "xe", input.a, !_server_guard($scope0_reason, 1)), $fg__input_b && _patch_write($scope0_id, "xf", input.b, !_server_guard($scope0_reason, 2)));
});

// template.marko
_shells({
	a: "a !a3;b%b ;<!><!><button class=m>m</button>",
	a2: [[
		["a5"],
		[],
		["a>", $setup$1],
		["b>", $setup$1],
		["c>", $setup$1],
		["d>", $setup$1],
		["e>", $setup]
	], `;${/*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4) => `/${_w0}&/${_w1}&/${_w2}&/${_w3}&/${_w4}&`)($walks$1, $walks$1, $walks$1, $walks$1, $walks)};${/*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4) => `${_w0}${_w1}${_w2}${_w3}${_w4}`)($template$1, $template$1, $template$1, $template$1, $template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_x = _updates_from($scope0_reason, 1), $cg__input_x = _client_guard($scope0_reason, 1), $fg__input_x = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let m = 0;
	_for_of(input.more, (it) => {
		const $scope1_id = _scope_id();
		_set_scope_reason(2);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		seed_default({ p: m });
		_patch_child_end();
		_set_scope_reason(0);
		const $childScope2 = _peek_scope_id($scope1_id, "b", 1);
		seed_default({ p: 1 });
		_patch_child_end();
		_set_scope_reason(6);
		const $childScope3 = _peek_scope_id($scope1_id, "c", 2);
		seed_default({ p: m + input.x });
		_patch_child_end();
		_set_scope_reason($uf__input_x << 1);
		const $childScope4 = _peek_scope_id($scope1_id, "d", 3);
		seed_default({ p: input.x });
		_patch_child_end();
		_set_scope_reason(14 | $uf__input_x << 5);
		const $childScope5 = _peek_scope_id($scope1_id, "e", 4);
		pair_default({
			a: m,
			b: input.x
		});
		_patch_child_end();
		$cg__input_x && _patch_render($scope1_id, "a0");
		!$cg__input_x && _patch_render($scope1_id, "a1", _filled_guard($scope0_reason, 1) && "^f");
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope),
			b: _existing_scope($childScope2),
			c: _existing_scope($childScope3),
			d: _existing_scope($childScope4),
			e: _existing_scope($childScope5)
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a2", $scope0_reason, 0);
	_html(`<button class=m>m</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a3");
	$fg__input_x && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a0", "f");
	_patch_let($scope0_id, "a4", m);
	_scope($scope0_id, {
		f: input.x,
		g: m
	}) || $fg__input_x && _patch_write($scope0_id, "xf", input.x, !_server_guard($scope0_reason, 1));
}, 1);
