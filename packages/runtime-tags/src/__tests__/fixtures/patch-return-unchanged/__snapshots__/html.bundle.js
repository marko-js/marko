// tags/blue.marko
_shells({ b: "b," });
var blue_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	return "blue";
});

// tags/green.marko
_shells({ c: "c," });
var green_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	return "green";
});

// tags/x.marko
_shells({ e: "e," });
var x_default = _template("e", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_p__OR__input_q = _unfilled_if($scope0_reason, 0), $fg__input_p = _filled_guard($scope0_reason, 1), $fg__input_q = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $return = input.p + input.q;
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "e0", (($fg__input_p ? " c" : "") + ($fg__input_q ? " d" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		c: _write_if($scope0_reason, 2) && $ui__input_p__OR__input_q && input.p,
		d: _write_if($scope0_reason, 1) && $ui__input_p__OR__input_q && input.q
	}) || ($fg__input_p && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xc", input.p, !_server_guard($scope0_reason, 1)), $fg__input_q && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.q, !_server_guard($scope0_reason, 2)));
	return $return;
});

// tags/y.marko
_shells({ f: "f," });
var y_default = _template("f", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_p__OR__input_q = _unfilled_if($scope0_reason, 0), $fg__input_p = _filled_guard($scope0_reason, 1), $fg__input_q = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $return = input.p + input.q;
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "f0", (($fg__input_p ? " c" : "") + ($fg__input_q ? " d" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		c: _write_if($scope0_reason, 2) && $ui__input_p__OR__input_q && input.p,
		d: _write_if($scope0_reason, 1) && $ui__input_p__OR__input_q && input.q
	}) || ($fg__input_p && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xc", input.p, !_server_guard($scope0_reason, 1)), $fg__input_q && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.q, !_server_guard($scope0_reason, 2)));
	return $return;
});

// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({ d: "d;b1;<!><!><!>" });
var wrap_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $inputaXY_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.a ? x_default : y_default, {
		p: "k",
		q: "!"
	}, 1, 0, 0, 1, $scope0_reason, 0);
	_var($scope0_id, "b", $inputaXY_scope, "d0");
	const $return = v;
	_scope($scope0_id, {});
	return $return;
});

// template.marko
const $setup = [
	[],
	["a5"],
	["k>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b1bD l1b%0&bD l0${_w0}&D l1bD l`)("b1c")};${((_w0) => `<button>+</button><!><p> </p><!><!><strong> </strong>${_w0}<small> </small><!><b> </b>`)($template)}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let a = 1;
	_html(`<button>+</button>${_el_mark($scope0_id, "a")}`);
	const $aXY_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "b", x_default, {
		p: "k",
		q: "!"
	});
	_var($scope0_id, "c", $aXY_scope, "a0");
	_html(`<p>${_text_mark($scope0_id, "d", v + a)}</p>`);
	const $aXY_scope2 = _peek_scope_id();
	let w = _dynamic_tag($scope0_id, "e", x_default, {
		p: true,
		q: "!"
	}, 8);
	_var($scope0_id, "f", $aXY_scope2, "a1");
	_if(() => {}, $scope0_id, "g", 1, 1, 0, 0, 1);
	const Row = { content: _content("a6", ({ text }) => {
		_scope_id();
		_scope_reason();
		return text + "?";
	}, $scope0_id) };
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "h", 2, 1);
	let r = Row.content({ text: v });
	_var($scope0_id, "i", $childScope, "a2");
	_patch_child_end();
	_html(`<strong>${_text_mark($scope0_id, "j", r + a)}</strong>`);
	_set_scope_reason(2);
	const $childScope2 = _peek_scope_id($scope0_id, "k", 3, 1);
	let n = wrap_default({ a });
	_var($scope0_id, "l", $childScope2, "a3");
	_patch_child_end();
	_html(`<small>${_text_mark($scope0_id, "m", n + a)}</small>`);
	const $aBlueGreen_scope = _peek_scope_id();
	let color = _dynamic_tag($scope0_id, "n", blue_default, {}, 32);
	_var($scope0_id, "o", $aBlueGreen_scope, "a4");
	_html(`<b>${_text_mark($scope0_id, "p", color + a)}</b>`);
	_script($scope0_id, "a5");
	_patch_let($scope0_id, "a7", a);
	_scope($scope0_id, {
		q: a,
		r: v,
		t: w,
		u: r,
		w: n,
		y: color,
		h: _existing_scope($childScope),
		k: _existing_scope($childScope2)
	});
}, 1);
