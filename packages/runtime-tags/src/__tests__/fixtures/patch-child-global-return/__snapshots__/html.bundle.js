// tags/child.marko
const $setup$2 = [[]];
_shells({ b: "b," });
var child_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = $global().brand;
	_fill_global_subscribe("b0", $scope0_id);
	return $return;
});

// tags/wrapper.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<em> </em>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&D l`)("");
const $setup$1 = [
	[],
	[],
	["a>", $setup$2]
];
_shells({ c: [$setup$1, `;${((_w0) => `0${_w0}&D l`)("")};${((_w0) => `${_w0}<em> </em>`)("")}`] });
var wrapper_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $unfilled = _unfilled_if();
	const $childScope = _peek_scope_id($scope0_id, "a", 0, $unfilled);
	let name = child_default({});
	$unfilled && _var($scope0_id, "b", $childScope, "c0");
	_patch_child_end();
	_html(`<em>${_text_mark($scope0_id, "c", name, 1, 4, 0)}</em>`);
	_scope($scope0_id, { a: _existing_scope($childScope) });
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}&%b b`)($walks)};${((_w0) => `${_w0}<!><button class=toggle>toggle</button>`)($template)}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrapper_default({});
	_patch_child_end();
	let open = true;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_patch_child(1);
			wrapper_default({});
			_patch_child_end();
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", open);
	_scope($scope0_id, {
		d: open,
		a: _existing_scope($childScope)
	});
}, 1);
