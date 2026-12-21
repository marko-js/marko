// tags/child.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = [[]];
_shells({ "__tests__/tags/child.marko": "^__tests__/tags/child.marko," });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const $return = $global$1.brand;
	_fill_global_subscribe("__tests__/tags/child.marko/global/$global_brand#0", $scope0_id);
	return $return;
});

// tags/wrapper.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `${_w0}<em> </em>`)("");
const $walks$1 = /*@__PURE__*/ ((_w0) => `0${_w0}&D l`)("");
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({ "__tests__/tags/wrapper.marko": [$setup$1, `;${((_w0) => `0${_w0}&D l`)("")};${((_w0) => `${_w0}<em> </em>`)("")}`] });
var wrapper_default = _template("__tests__/tags/wrapper.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $unfilled = _unfilled_if();
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0, $unfilled);
	let name = child_default({});
	$unfilled && _var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/tags/wrapper.marko/var/name#0");
	_patch_child_end();
	_html(`<em>${_text_mark($scope0_id, "#text/2", name, 1, 4, 0)}</em>`);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/wrapper.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!><button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&%b b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&%b b`)($walks$1)};${((_w0) => `${_w0}<!><button class=toggle>toggle</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrapper_default({});
	_patch_child_end();
	let open = true;
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_patch_child(1, "#childScope/0");
			wrapper_default({});
			_patch_child_end();
			_scope($scope1_id, {}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#1", open);
	_scope($scope0_id, {
		open,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { open: "2:6" });
}, 1);
