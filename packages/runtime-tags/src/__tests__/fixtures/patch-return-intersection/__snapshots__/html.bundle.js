// tags/object.marko
_shells({ b: "b," });
var object_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_p__OR__input_q = _unfilled_if($scope0_reason, 0), $fg__input_p = _filled_guard($scope0_reason, 1), $fg__input_q = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $return = {
		total: input.p + input.q,
		first: input.p,
		second: input.q
	};
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "b0", (($fg__input_p ? " c" : "") + ($fg__input_q ? " d" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		c: _write_if($scope0_reason, 2) && $ui__input_p__OR__input_q && input.p,
		d: _write_if($scope0_reason, 1) && $ui__input_p__OR__input_q && input.q
	}) || ($fg__input_p && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xc", input.p, !_server_guard($scope0_reason, 1)), $fg__input_q && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.q, !_server_guard($scope0_reason, 2)));
	return $return;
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

// tags/use.marko
const $template$1 = "<!><!><p> </p><em> </em><!><b> </b><i> </i><strong> </strong>";
const $walks = "b1bD lD l1bD lD 0&lD l";
const $setup$2 = [[]];
_shells({ c: "c;b1bD lD l1bD lD 0&lD ;<!><!><p> </p><em> </em><!><b> </b><i> </i><strong> </strong>" });
var use_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_a = _write_guard($scope0_reason, 0), $cr__input_a = _client_renders($scope0_reason, 0), $ui__input_a = _unfilled_if($scope0_reason, 0), $fg__input_a = _filled_guard($scope0_reason, 0), $cg__input_a = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $inputaXY_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "a", $cr__input_a ? 0 : input.a ? x_default : y_default, {
		p: input.a,
		q: "!"
	}, 1, 0, 0, 1, $scope0_reason, 0);
	_var($scope0_id, "b", $inputaXY_scope, "c0");
	const w = v + "?";
	_html(`<p>${_text_mark($scope0_id, "c", v + input.a, $wg__input_a, $scope0_reason, 0)}</p><em>${_text_mark($scope0_id, "d", w + input.a, $wg__input_a, $scope0_reason, 0)}</em>`);
	const $inputaObjObj_scope = _peek_scope_id();
	let { total, first, second } = _dynamic_tag($scope0_id, "e", $cr__input_a ? 0 : input.a ? object_default : object_default, {
		p: input.a,
		q: "!"
	}, 9, 0, 0, 1, $scope0_reason, 0);
	_var($scope0_id, "f", $inputaObjObj_scope, "c1");
	_html(`<b>${_text_mark($scope0_id, "g", total + input.a, $wg__input_a, $scope0_reason, 0)}</b><i>${_text_mark($scope0_id, "h", first + second, $wg__input_a, $scope0_reason, 0)}</i>`);
	const Row = { content: _content("c3", ({ text }) => {
		_scope_id();
		_scope_reason();
		return text + "?";
	}, $scope0_id) };
	const $childScope = _peek_scope_id($scope0_id, "i", 2, $ui__input_a && 1);
	let r = Row.content({ text: v });
	$ui__input_a && _var($scope0_id, "j", $childScope, "c2");
	_patch_child_end();
	_html(`<strong>${_text_mark($scope0_id, "k", r + input.a, $wg__input_a, $scope0_reason, 0)}</strong>`);
	$fg__input_a && $ui__input_a && _patch_write($scope0_id, "wo", v, 1);
	$fg__input_a && $ui__input_a && _patch_write($scope0_id, "wq", w, 1);
	$fg__input_a && $ui__input_a && _patch_write($scope0_id, "wt", total, 1);
	$fg__input_a && $ui__input_a && _patch_write($scope0_id, "wv", first, 1);
	$fg__input_a && $ui__input_a && _patch_write($scope0_id, "ww", second, 1);
	$fg__input_a && $ui__input_a && _patch_write($scope0_id, "wy", r, 1);
	$cg__input_a && _patch_render($scope0_id, "c4");
	$cg__input_a && _patch_render($scope0_id, "c5");
	$cg__input_a && _patch_render($scope0_id, "c6");
	$cg__input_a && _patch_render($scope0_id, "c7");
	$cg__input_a && _patch_render($scope0_id, "c8");
	_scope($scope0_id, {
		o: $ui__input_a && v,
		q: $ui__input_a && w,
		t: $ui__input_a && total,
		v: $ui__input_a && first,
		w: $ui__input_a && second,
		y: $ui__input_a && r,
		i: _existing_scope($childScope)
	});
});

// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({ d: "d;b1;<!><!><!>" });
var wrap_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_a = _unfilled_if($scope0_reason, 0), $fg__input_a = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $inputaXY_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.a ? x_default : y_default, {
		p: input.a,
		q: "!"
	}, 1, 0, 0, 1, $scope0_reason, 0);
	_var($scope0_id, "b", $inputaXY_scope, "d0");
	const $return = v + input.a;
	_patch_render($scope0_id, "d1", (($fg__input_a ? " e" : "") + ($fg__input_a ? " f" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, { f: $ui__input_a && v }) || $fg__input_a && $ui__input_a && _patch_write($scope0_id, "xf", v, !_server_guard($scope0_reason, 0));
	return $return;
});

// template.marko
const $setup = [
	[],
	["a1"],
	["b>", $setup$2],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => ` b/${_w0}&0${_w1}&D l`)($walks, "b1c")};${((_w0, _w1) => `<button>+</button>${_w0}${_w1}<p> </p>`)($template$1, $template)}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let a = 1;
	_html(`<button>+</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	use_default({ a });
	_patch_child_end();
	_set_scope_reason(2);
	const $childScope2 = _peek_scope_id($scope0_id, "c", 1, 1);
	let r = wrap_default({ a });
	_var($scope0_id, "d", $childScope2, "a0");
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "e", r + a)}</p>`);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", a);
	_scope($scope0_id, {
		f: a,
		g: r,
		b: _existing_scope($childScope),
		c: _existing_scope($childScope2)
	});
}, 1);
