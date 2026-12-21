// tags/x.marko
_shells({ c: "c," });
var x_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_p__OR__input_q = _unfilled_if($scope0_reason, 0), $fg__input_p = _filled_guard($scope0_reason, 1), $fg__input_q = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $return = input.p + input.q;
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "c0", (($fg__input_p ? " c" : "") + ($fg__input_q ? " d" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		c: _write_if($scope0_reason, 2) && $ui__input_p__OR__input_q && input.p,
		d: _write_if($scope0_reason, 1) && $ui__input_p__OR__input_q && input.q
	}) || ($fg__input_p && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xc", input.p, !_server_guard($scope0_reason, 1)), $fg__input_q && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.q, !_server_guard($scope0_reason, 2)));
	return $return;
});

// tags/y.marko
_shells({ d: "d," });
var y_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_p__OR__input_q = _unfilled_if($scope0_reason, 0), $fg__input_p = _filled_guard($scope0_reason, 1), $fg__input_q = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $return = input.p + input.q;
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "d0", (($fg__input_p ? " c" : "") + ($fg__input_q ? " d" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		c: _write_if($scope0_reason, 2) && $ui__input_p__OR__input_q && input.p,
		d: _write_if($scope0_reason, 1) && $ui__input_p__OR__input_q && input.q
	}) || ($fg__input_p && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xc", input.p, !_server_guard($scope0_reason, 1)), $fg__input_q && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.q, !_server_guard($scope0_reason, 2)));
	return $return;
});

// tags/editor.marko
const $template = "<!><!><output> </output>";
const $walks = "b1bD l";
const $setup$1 = [[]];
_shells({ b: "b !;b1bD ;<!><!><output> </output>" });
_stateful_return("b");
var editor_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let a = 1;
	const $aXY_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "a", a ? x_default : y_default, {
		p: a,
		q: "!"
	});
	_var($scope0_id, "b", $aXY_scope, "b1");
	const $return = a;
	_html(`<output>${_text_mark($scope0_id, "c", a)}</output>`);
	const $valueChange2 = _patch_bind($scope0_id, "wU", v === a + "!" && _resume_scoped((n) => {
		a = n;
	}, "b0", $scope0_id) || void 0, 0, 0);
	_patch_let($scope0_id, "b2", a);
	_scope($scope0_id, {
		d: a,
		e: v,
		U: $valueChange2
	});
	return $return;
});

// template.marko
const attrs = (v, a) => ({ title: v + a });
const $setup = [
	[],
	["a2"],
	["f>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b1b D l0${_w0}& b`)($walks)};${((_w0) => `<button>+</button><!><p> </p>${_w0}<button class=set>set</button>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let a = 1;
	_html(`<button>+</button>${_el_mark($scope0_id, "a")}`);
	const $aXY_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "b", x_default, {
		p: a,
		q: "!"
	});
	_var($scope0_id, "c", $aXY_scope, "a0");
	_html(`<p${_attrs(attrs(v, a), "d", $scope0_id, "p")}>${_text_mark($scope0_id, "e", input.show, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>${_el_mark($scope0_id, "d")}`);
	const $childScope = _peek_scope_id($scope0_id, "f", 1, 1);
	let n = editor_default({});
	_var($scope0_id, "g", $childScope, "a1");
	_patch_child_end();
	_html(`<button class=set>set</button>${_el_mark($scope0_id, "h")}`);
	_script($scope0_id, "a2");
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a4", a);
	_scope($scope0_id, {
		l: a,
		m: v,
		o: n,
		f: _existing_scope($childScope)
	});
}, 1);
