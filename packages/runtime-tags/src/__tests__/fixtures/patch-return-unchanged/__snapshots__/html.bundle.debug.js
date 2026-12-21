// tags/blue.marko
const $template$5 = "";
const $walks$5 = "";
const $setup$5 = [[]];
_shells({ "__tests__/tags/blue.marko": "^__tests__/tags/blue.marko," });
var blue_default = _template("__tests__/tags/blue.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = "blue";
	return $return;
});

// tags/green.marko
const $template$4 = "";
const $walks$4 = "";
const $setup$4 = [[]];
_shells({ "__tests__/tags/green.marko": "^__tests__/tags/green.marko," });
var green_default = _template("__tests__/tags/green.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = "green";
	return $return;
});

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

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b1c";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "^__tests__/tags/wrap.marko;b1;<!><!><!>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $inputaXY_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.a ? x_default : y_default, {
		p: "k",
		q: "!"
	}, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, 1);
	_var($scope0_id, "#scopeOffset/1", $inputaXY_scope, "__tests__/tags/wrap.marko/var/v#0");
	const $return = v;
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0);
	return $return;
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>+</button><!><p> </p><!><!><strong> </strong>${_w0}<small> </small><!><b> </b>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b1bD l1b%0&bD l0${_w0}&D l1bD l`)("b1c");
const $setup = [
	[],
	["__tests__/template.marko/effect#5"],
	["#childScope/10>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b1bD l1b%0&bD l0${_w0}&D l1bD l`)("b1c")};${((_w0) => `<button>+</button><!><p> </p><!><!><strong> </strong>${_w0}<small> </small><!><b> </b>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let a = 1;
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/0")}`);
	const $aXY_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "#text/1", a ? x_default : y_default, {
		p: "k",
		q: "!"
	}, 0, 0, 0, 1, void 0, void 0, void 0, void 0, 0, 1);
	_var($scope0_id, "#scopeOffset/2", $aXY_scope, "__tests__/template.marko/var/v#0");
	_html(`<p>${_text_mark($scope0_id, "#text/3", v + a)}</p>`);
	const $aXY_scope2 = _peek_scope_id();
	let w = _dynamic_tag($scope0_id, "#text/4", a ? x_default : y_default, {
		p: a > 0,
		q: "!"
	}, 8, 0, 0, 1, void 0, void 0, void 0, void 0, 0, 1);
	_var($scope0_id, "#scopeOffset/5", $aXY_scope2, "__tests__/template.marko/var/w#1");
	_if(() => {
		if (a > 1) {
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "#text/0", w)}</em>`);
			_scope($scope1_id, {}, "__tests__/template.marko", "10:2");
			return 0;
		}
	}, $scope0_id, "#text/6", 1, 1, 0, 0, 1);
	const Row = { content: _content("__tests__/template.marko/content#6", ({ text }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		const $return = text + "?";
		return $return;
	}, $scope0_id) };
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/7", 2, 1);
	let r = Row.content({ text: v });
	_var($scope0_id, "#scopeOffset/8", $childScope, "__tests__/template.marko/var/r#2");
	_patch_child_end();
	_html(`<strong>${_text_mark($scope0_id, "#text/9", r + a)}</strong>`);
	_set_scope_reason(2);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/10", 3, 1);
	let n = wrap_default({ a });
	_var($scope0_id, "#scopeOffset/11", $childScope2, "__tests__/template.marko/var/n#3");
	_patch_child_end();
	_html(`<small>${_text_mark($scope0_id, "#text/12", n + a)}</small>`);
	const $aBlueGreen_scope = _peek_scope_id();
	let color = _dynamic_tag($scope0_id, "#text/13", a ? blue_default : green_default, {}, 32, 0, 0, 1, void 0, void 0, void 0, void 0, 0, 1);
	_var($scope0_id, "#scopeOffset/14", $aBlueGreen_scope, "__tests__/template.marko/var/color#4");
	_html(`<b>${_text_mark($scope0_id, "#text/15", color + a)}</b>`);
	_script($scope0_id, "__tests__/template.marko/effect#5");
	_patch_let($scope0_id, "__tests__/template.marko/fill/a#7", a);
	_scope($scope0_id, {
		a,
		v,
		w,
		r,
		n,
		color,
		"#childScope/7": _existing_scope($childScope),
		"#childScope/10": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		a: "5:6",
		v: "7:15",
		w: "9:15",
		r: "12:6",
		n: "14:7",
		color: "16:22"
	});
}, 1);
