// tags/x.marko
const $template$3 = "";
const $walks$3 = "";
const $setup$3 = [[]];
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
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = [[]];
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

// tags/editor.marko
const $template$1 = "<!><!><output> </output>";
const $walks$1 = "b1bD l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/editor.marko": "^__tests__/tags/editor.marko !;b1bD ;<!><!><output> </output>" });
_stateful_return("__tests__/tags/editor.marko");
var editor_default = _template("__tests__/tags/editor.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let a = 1;
	const $aXY_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "#text/0", a ? x_default : y_default, {
		p: a,
		q: "!"
	}, 0, 0, 0, 1, void 0, void 0, void 0, void 0, 0, 1);
	_var($scope0_id, "#scopeOffset/1", $aXY_scope, "__tests__/tags/editor.marko/var/v#1");
	const $return = a;
	_html(`<output>${_text_mark($scope0_id, "#text/2", a)}</output>`);
	const $valueChange2 = _patch_bind($scope0_id, "PatchWrite:#TagVariableChange", v === a + "!" && _resume_scoped((n) => {
		a = n;
	}, "__tests__/tags/editor.marko/fn/$valueChange#0", $scope0_id) || void 0, 0, 0);
	_patch_let($scope0_id, "__tests__/tags/editor.marko/fill/a#2", a);
	_scope($scope0_id, {
		a,
		v,
		"#TagVariableChange": $valueChange2
	}, "__tests__/tags/editor.marko", 0, {
		a: "3:6",
		v: "4:15"
	});
	return $return;
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>+</button><!><p> </p>${_w0}<button class=set>set</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b1b D l0${_w0}& b`)($walks$1);
const attrs = (v, a) => ({ title: v + a });
const $setup = [
	[],
	["__tests__/template.marko/effect#2"],
	["#childScope/5>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b1b D l0${_w0}& b`)($walks$1)};${((_w0) => `<button>+</button><!><p> </p>${_w0}<button class=set>set</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let a = 1;
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/0")}`);
	const $aXY_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "#text/1", a ? x_default : y_default, {
		p: a,
		q: "!"
	}, 0, 0, 0, 1, void 0, void 0, void 0, void 0, 0, 1);
	_var($scope0_id, "#scopeOffset/2", $aXY_scope, "__tests__/template.marko/var/v#0");
	_html(`<p${_attrs(attrs(v, a), "#p/3", $scope0_id, "p")}>${_text_mark($scope0_id, "#text/4", input.show, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>${_el_mark($scope0_id, "#p/3")}`);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/5", 1, 1);
	let n = editor_default({});
	_var($scope0_id, "#scopeOffset/6", $childScope, "__tests__/template.marko/var/n#1");
	_patch_child_end();
	_html(`<button class=set>set</button>${_el_mark($scope0_id, "#button/7")}`);
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_script($scope0_id, "__tests__/template.marko/effect/a+v#3");
	_patch_let($scope0_id, "__tests__/template.marko/fill/a#4", a);
	_scope($scope0_id, {
		a,
		v,
		n,
		"#childScope/5": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		a: "4:6",
		v: "6:15",
		n: "8:9",
		"EventAttributes:#p/3": ["...attrs(v, a)", "7:7"]
	});
}, 1);
