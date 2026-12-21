// tags/ret.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = [[]];
_shells({ "__tests__/tags/ret.marko": "^__tests__/tags/ret.marko," });
var ret_default = _template("__tests__/tags/ret.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = String(input.x) + "!";
	return $return;
});

// tags/w.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `${_w0}<p>r:<!></p>`)("");
const $walks$1 = /*@__PURE__*/ ((_w0) => `0${_w0}&Db%l`)("");
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({ "__tests__/tags/w.marko": [$setup$1, `;${((_w0) => `0${_w0}&Db%l`)("")};${((_w0) => `${_w0}<p>r:<!></p>`)("")}`] });
var w_default = _template("__tests__/tags/w.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_x = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0, $ui__input_x && 1);
	let r = ret_default({ x: input.x });
	$ui__input_x && _var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/tags/w.marko/var/r#0");
	_patch_child_end();
	_html(`<p>r:${_text_mark($scope0_id, "#text/2", r, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</p>`);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/w.marko", 0);
});

// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; D l%;<button> </button><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let s = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", s)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_for_until(1 + s % 3, 0, 1, (n) => {
		const $scope1_id = _scope_id();
		_set_scope_reason(2);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		w_default({ x: s + n });
		_patch_child_end();
		_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "3:2");
	}, 0, $scope0_id, "#text/2", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/s#1", s);
	_scope($scope0_id, { s }, "__tests__/template.marko", 0, { s: "1:6" });
}, 1);
