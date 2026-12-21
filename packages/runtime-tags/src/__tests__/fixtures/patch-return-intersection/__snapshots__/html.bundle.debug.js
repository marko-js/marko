// tags/object.marko
const $template$5 = "";
const $walks$5 = "";
const $setup$5 = [[]];
_shells({ "__tests__/tags/object.marko": "^__tests__/tags/object.marko," });
var object_default = _template("__tests__/tags/object.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_p__OR__input_q = _unfilled_if($scope0_reason, 0), $fg__input_p = _filled_guard($scope0_reason, 1), $fg__input_q = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $return = {
		total: input.p + input.q,
		first: input.p,
		second: input.q
	};
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/object.marko/setup/input_p+input_q#0", (($fg__input_p ? " input_p" : "") + ($fg__input_q ? " input_q" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_p: _write_if($scope0_reason, 2) && $ui__input_p__OR__input_q && input.p,
		input_q: _write_if($scope0_reason, 1) && $ui__input_p__OR__input_q && input.q
	}, "__tests__/tags/object.marko", 0, {
		input_p: ["input.p"],
		input_q: ["input.q"]
	}) || ($fg__input_p && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_p", input.p, !_server_guard($scope0_reason, 1)), $fg__input_q && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_q", input.q, !_server_guard($scope0_reason, 2)));
	return $return;
});

// tags/x.marko
const $template$4 = "";
const $walks$4 = "";
const $setup$4 = [[]];
_shells({ "__tests__/tags/x.marko": "^__tests__/tags/x.marko," });
var x_default = _template("__tests__/tags/x.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_p__OR__input_q = _unfilled_if($scope0_reason, 0), $fg__input_p = _filled_guard($scope0_reason, 1), $fg__input_q = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $return = input.p + input.q;
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/x.marko/setup/input_p+input_q#0", (($fg__input_p ? " input_p" : "") + ($fg__input_q ? " input_q" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_p: _write_if($scope0_reason, 2) && $ui__input_p__OR__input_q && input.p,
		input_q: _write_if($scope0_reason, 1) && $ui__input_p__OR__input_q && input.q
	}, "__tests__/tags/x.marko", 0, {
		input_p: ["input.p"],
		input_q: ["input.q"]
	}) || ($fg__input_p && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_p", input.p, !_server_guard($scope0_reason, 1)), $fg__input_q && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_q", input.q, !_server_guard($scope0_reason, 2)));
	return $return;
});

// tags/y.marko
const $template$3 = "";
const $walks$3 = "";
const $setup$3 = [[]];
_shells({ "__tests__/tags/y.marko": "^__tests__/tags/y.marko," });
var y_default = _template("__tests__/tags/y.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_p__OR__input_q = _unfilled_if($scope0_reason, 0), $fg__input_p = _filled_guard($scope0_reason, 1), $fg__input_q = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $return = input.p + input.q;
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/y.marko/setup/input_p+input_q#0", (($fg__input_p ? " input_p" : "") + ($fg__input_q ? " input_q" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_p: _write_if($scope0_reason, 2) && $ui__input_p__OR__input_q && input.p,
		input_q: _write_if($scope0_reason, 1) && $ui__input_p__OR__input_q && input.q
	}, "__tests__/tags/y.marko", 0, {
		input_p: ["input.p"],
		input_q: ["input.q"]
	}) || ($fg__input_p && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_p", input.p, !_server_guard($scope0_reason, 1)), $fg__input_q && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_q", input.q, !_server_guard($scope0_reason, 2)));
	return $return;
});

// tags/use.marko
const $template$2 = "<!><!><p> </p><em> </em><!><b> </b><i> </i><strong> </strong>";
const $walks$2 = "b1bD lD l1bD lD 0&lD l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/use.marko": "__tests__/tags/use.marko;b1bD lD l1bD lD 0&lD ;<!><!><p> </p><em> </em><!><b> </b><i> </i><strong> </strong>" });
var use_default = _template("__tests__/tags/use.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_a = _write_guard($scope0_reason, 0), $cr__input_a = _client_renders($scope0_reason, 0), $ui__input_a = _unfilled_if($scope0_reason, 0), $fg__input_a = _filled_guard($scope0_reason, 0), $cg__input_a = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $inputaXY_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "#text/0", $cr__input_a ? 0 : input.a ? x_default : y_default, {
		p: input.a,
		q: "!"
	}, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, 1);
	_var($scope0_id, "#scopeOffset/1", $inputaXY_scope, "__tests__/tags/use.marko/var/v#0");
	const w = v + "?";
	_html(`<p>${_text_mark($scope0_id, "#text/2", v + input.a, $wg__input_a, $scope0_reason, 0)}</p><em>${_text_mark($scope0_id, "#text/3", w + input.a, $wg__input_a, $scope0_reason, 0)}</em>`);
	const $inputaObjObj_scope = _peek_scope_id();
	let { total, first, second } = _dynamic_tag($scope0_id, "#text/4", $cr__input_a ? 0 : input.a ? object_default : object_default, {
		p: input.a,
		q: "!"
	}, 9, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, 1);
	_var($scope0_id, "#scopeOffset/5", $inputaObjObj_scope, "__tests__/tags/use.marko/var/$pattern#1");
	_html(`<b>${_text_mark($scope0_id, "#text/6", total + input.a, $wg__input_a, $scope0_reason, 0)}</b><i>${_text_mark($scope0_id, "#text/7", first + second, $wg__input_a, $scope0_reason, 0)}</i>`);
	const Row = { content: _content("__tests__/tags/use.marko/content#3", ({ text }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const $return = text + "?";
		return $return;
	}, $scope0_id) };
	const $childScope = _peek_scope_id($scope0_id, "#childScope/8", 2, $ui__input_a && 1);
	let r = Row.content({ text: v });
	$ui__input_a && _var($scope0_id, "#scopeOffset/9", $childScope, "__tests__/tags/use.marko/var/r#2");
	_patch_child_end();
	_html(`<strong>${_text_mark($scope0_id, "#text/10", r + input.a, $wg__input_a, $scope0_reason, 0)}</strong>`);
	$fg__input_a && $ui__input_a && _patch_write($scope0_id, "PatchWrite:v", v, 1);
	$fg__input_a && $ui__input_a && _patch_write($scope0_id, "PatchWrite:w", w, 1);
	$fg__input_a && $ui__input_a && _patch_write($scope0_id, "PatchWrite:total", total, 1);
	$fg__input_a && $ui__input_a && _patch_write($scope0_id, "PatchWrite:first", first, 1);
	$fg__input_a && $ui__input_a && _patch_write($scope0_id, "PatchWrite:second", second, 1);
	$fg__input_a && $ui__input_a && _patch_write($scope0_id, "PatchWrite:r", r, 1);
	$cg__input_a && _patch_render($scope0_id, "__tests__/tags/use.marko/setup/input_a+v#4");
	$cg__input_a && _patch_render($scope0_id, "__tests__/tags/use.marko/setup/input_a+w#5");
	$cg__input_a && _patch_render($scope0_id, "__tests__/tags/use.marko/setup/input_a+total#6");
	$cg__input_a && _patch_render($scope0_id, "__tests__/tags/use.marko/setup/first+second#7");
	$cg__input_a && _patch_render($scope0_id, "__tests__/tags/use.marko/setup/input_a+r#8");
	_scope($scope0_id, {
		v: $ui__input_a && v,
		w: $ui__input_a && w,
		total: $ui__input_a && total,
		first: $ui__input_a && first,
		second: $ui__input_a && second,
		r: $ui__input_a && r,
		"#childScope/8": _existing_scope($childScope)
	}, "__tests__/tags/use.marko", 0, {
		v: "4:21",
		w: "6:8",
		total: "8:27",
		first: "8:34",
		second: "8:41",
		r: "12:6"
	});
});

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b1c";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "^__tests__/tags/wrap.marko;b1;<!><!><!>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_a = _unfilled_if($scope0_reason, 0), $fg__input_a = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $inputaXY_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.a ? x_default : y_default, {
		p: input.a,
		q: "!"
	}, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, 1);
	_var($scope0_id, "#scopeOffset/1", $inputaXY_scope, "__tests__/tags/wrap.marko/var/v#0");
	const m = v + input.a;
	const $return = m;
	_patch_render($scope0_id, "__tests__/tags/wrap.marko/setup/input_a+v#1", (($fg__input_a ? " input_a" : "") + ($fg__input_a ? " v" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, { v: $ui__input_a && v }, "__tests__/tags/wrap.marko", 0, { v: "3:21" }) || $fg__input_a && $ui__input_a && _patch_write($scope0_id, "PatchMarkedWrite:v", v, !_server_guard($scope0_reason, 0));
	return $return;
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<button>+</button>${_w0}${_w1}<p> </p>`)($template$2, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => ` b/${_w0}&0${_w1}&D l`)($walks$2, "b1c");
const $setup = [
	[],
	["__tests__/template.marko/effect#1"],
	["#childScope/1>", $setup$2],
	["#childScope/2>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => ` b/${_w0}&0${_w1}&D l`)($walks$2, "b1c")};${((_w0, _w1) => `<button>+</button>${_w0}${_w1}<p> </p>`)($template$2, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let a = 1;
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	use_default({ a });
	_patch_child_end();
	_set_scope_reason(2);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/2", 1, 1);
	let r = wrap_default({ a });
	_var($scope0_id, "#scopeOffset/3", $childScope2, "__tests__/template.marko/var/r#0");
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "#text/4", r + a)}</p>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_patch_let($scope0_id, "__tests__/template.marko/fill/a#2", a);
	_scope($scope0_id, {
		a,
		r,
		"#childScope/1": _existing_scope($childScope),
		"#childScope/2": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		a: "1:6",
		r: "4:7"
	});
}, 1);
